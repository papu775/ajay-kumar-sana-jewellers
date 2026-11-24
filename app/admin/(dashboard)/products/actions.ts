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
    code: String(formData.get("code") ?? ""),
    category_id: String(formData.get("category_id") ?? ""),
    description: String(formData.get("description") ?? ""),
    weight_or_spec: String(formData.get("weight_or_spec") ?? ""),
    price_note: String(formData.get("price_note") ?? ""),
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
    code: parsed.data.code,
    category_id: parsed.data.category_id,
    description: parsed.data.description || null,
    weight_or_spec: parsed.data.weight_or_spec || null,
    price_note: parsed.data.price_note || null,
    image_url: parsed.data.image_url,
    is_available: parsed.data.is_available,
    is_featured: parsed.data.is_featured,
  };

  const { error } = isEdit
    ? await supabase.from("products").update(payload).eq("id", id)
    : await supabase.from("products").insert(payload);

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

  if (
    isEdit &&
    previousImageUrl &&
    previousImageUrl !== payload.image_url
  ) {
    await cleanupStorageImage(previousImageUrl);
  }

  updateTag("products");
  updateTag("categories");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");

  redirect("/admin/products?saved=1");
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
