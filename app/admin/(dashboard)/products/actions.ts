"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { getAdminUser } from "@/lib/auth";
import { getStoragePathFromPublicUrl } from "@/lib/image";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { isValidUuid } from "@/lib/utils";
import { createProductSchema } from "@/lib/validations";

async function cleanupStorageImage(url: string | null | undefined) {
  const path = getStoragePathFromPublicUrl(url, "product-images");
  if (!path) return;

  const supabase = await createClient();
  const { error } = await supabase.storage
    .from("product-images")
    .remove([path]);

  if (error) {
    console.error("cleanupStorageImage:", error.message);
  }
}

export async function saveProductAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const id = String(formData.get("id") ?? "").trim();
  const isEdit = Boolean(id);

  if (isEdit && !isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidProductId") };
  }

  const parsed = createProductSchema(t).safeParse({
    title: String(formData.get("title") ?? ""),
    title_en: String(formData.get("title_en") ?? ""),
    code: String(formData.get("code") ?? ""),
    category_id: String(formData.get("category_id") ?? ""),
    description: String(formData.get("description") ?? ""),
    description_en: String(formData.get("description_en") ?? ""),
    weight_or_spec: String(formData.get("weight_or_spec") ?? ""),
    weight_or_spec_en: String(formData.get("weight_or_spec_en") ?? ""),
    price_note: String(formData.get("price_note") ?? ""),
    price_note_en: String(formData.get("price_note_en") ?? ""),
    image_url: String(formData.get("image_url") ?? ""),
    is_available: formData.get("is_available") === "on",
    is_featured: formData.get("is_featured") === "on",
  });

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  let previousImageUrl: string | null = null;

  if (isEdit) {
    const { data: existing, error: fetchError } = await supabase
      .from("products")
      .select("id,image_url")
      .eq("id", id)
      .maybeSingle();

    if (fetchError) {
      console.error("saveProductAction fetch:", fetchError.message);
      return { success: false, message: t("adminActions.productFetchFailed") };
    }

    if (!existing) {
      return { success: false, message: t("adminActions.productNotFound") };
    }

    previousImageUrl = existing.image_url;
  }

  const payload = {
    title: parsed.data.title,
    title_en: parsed.data.title_en || null,
    code: parsed.data.code,
    category_id: parsed.data.category_id,
    description: parsed.data.description || null,
    description_en: parsed.data.description_en || null,
    weight_or_spec: parsed.data.weight_or_spec || null,
    weight_or_spec_en: parsed.data.weight_or_spec_en || null,
    price_note: parsed.data.price_note || null,
    price_note_en: parsed.data.price_note_en || null,
    image_url: parsed.data.image_url,
    is_available: parsed.data.is_available,
    is_featured: parsed.data.is_featured,
  };

  let savedId = id;

  if (isEdit) {
    const { error } = await supabase
      .from("products")
      .update(payload)
      .eq("id", id);

    if (error) {
      console.error("saveProductAction:", error.code, error.message);

      if (payload.image_url !== previousImageUrl) {
        await cleanupStorageImage(payload.image_url);
      }

      if (error.code === "23505") {
        return {
          success: false,
          message: t("adminActions.duplicateCode"),
          fieldErrors: { code: [t("adminActions.duplicateCodeField")] },
        };
      }

      return {
        success: false,
        message: t("adminActions.productSaveFailed"),
      };
    }
  } else {
    const { data: inserted, error } = await supabase
      .from("products")
      .insert(payload)
      .select("id")
      .single();

    if (error) {
      console.error("saveProductAction:", error.code, error.message);
      await cleanupStorageImage(payload.image_url);

      if (error.code === "23505") {
        return {
          success: false,
          message: t("adminActions.duplicateCode"),
          fieldErrors: { code: [t("adminActions.duplicateCodeField")] },
        };
      }

      return {
        success: false,
        message: t("adminActions.productSaveFailed"),
      };
    }

    savedId = inserted.id;
  }

  if (
    isEdit &&
    previousImageUrl &&
    previousImageUrl !== payload.image_url
  ) {
    await cleanupStorageImage(previousImageUrl);
  }

  const galleryUrls = readGalleryUrls(formData);
  const gallerySynced = await syncProductImages({
    productId: savedId,
    urls: galleryUrls,
  });

  if (!gallerySynced) {
    return {
      success: false,
      message: t("adminActions.productImagesSaveFailed"),
    };
  }

  updateTag("products");
  updateTag("categories");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${savedId}`);
  revalidatePath("/admin/products");

  redirect("/admin/products?saved=1");
}

/** Reads the ordered gallery URLs submitted by the product form. */
function readGalleryUrls(formData: FormData): string[] {
  const raw = String(formData.get("gallery_urls") ?? "");
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((value): value is string => typeof value === "string")
      .map((value) => value.trim())
      .filter(Boolean);
  } catch {
    return [];
  }
}

/**
 * Reconciles `product_images` with the submitted list: keeps existing rows in
 * the new order, inserts new URLs and removes (and cleans up) dropped ones.
 */
async function syncProductImages({
  productId,
  urls,
}: {
  productId: string;
  urls: string[];
}): Promise<boolean> {
  const supabase = await createClient();
  const { data: existing, error } = await supabase
    .from("product_images")
    .select("id,image_url")
    .eq("product_id", productId)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("syncProductImages fetch:", error.message);
    return false;
  }

  const rows = existing ?? [];
  const byUrl = new Map(rows.map((row) => [row.image_url, row]));
  const keep = new Set(urls);

  const removed = rows.filter((row) => !keep.has(row.image_url));
  if (removed.length > 0) {
    const { error: deleteError } = await supabase
      .from("product_images")
      .delete()
      .in(
        "id",
        removed.map((row) => row.id),
      );

    if (deleteError) {
      console.error("syncProductImages delete:", deleteError.message);
      return false;
    }

    await Promise.all(
      removed.map((row) => cleanupStorageImage(row.image_url)),
    );
  }

  for (let index = 0; index < urls.length; index += 1) {
    const url = urls[index];
    const existingRow = byUrl.get(url);

    if (existingRow) {
      const { error: updateError } = await supabase
        .from("product_images")
        .update({ display_order: index })
        .eq("id", existingRow.id);

      if (updateError) {
        console.error("syncProductImages update:", updateError.message);
        return false;
      }
    } else {
      const { error: insertError } = await supabase
        .from("product_images")
        .insert({
          product_id: productId,
          image_url: url,
          display_order: index,
        });

      if (insertError) {
        console.error("syncProductImages insert:", insertError.message);
        return false;
      }
    }
  }

  return true;
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidProductId") };
  }

  const supabase = await createClient();
  const { data: product, error: fetchError } = await supabase
    .from("products")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    console.error("deleteProductAction fetch:", fetchError.message);
    return { success: false, message: t("adminActions.productFetchFailed") };
  }

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    console.error("deleteProductAction:", error.message);
    return {
      success: false,
      message: t("adminActions.productDeleteFailed"),
    };
  }

  if (product?.image_url) {
    await cleanupStorageImage(product.image_url);
  }

  updateTag("products");
  updateTag("categories");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");

  return { success: true, message: t("adminActions.productDeleted") };
}

export async function toggleProductAvailabilityAction(
  id: string,
  nextValue: boolean,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidProductId") };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ is_available: nextValue })
    .eq("id", id);

  if (error) {
    console.error("toggleProductAvailabilityAction:", error.message);
    return {
      success: false,
      message: t("adminActions.stockFailed"),
    };
  }

  updateTag("products");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");

  return {
    success: true,
    message: nextValue
      ? t("adminActions.stockNowAvailable")
      : t("adminActions.stockNowOut"),
  };
}
