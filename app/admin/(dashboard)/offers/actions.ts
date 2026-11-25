"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import { getStoragePathFromPublicUrl } from "@/lib/image";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { isValidUuid } from "@/lib/utils";
import { createOfferSchema } from "@/lib/validations";

function revalidateOfferPaths() {
  updateTag("offers");
  revalidatePath("/");
  revalidatePath("/admin/offers");
}

async function cleanupStorageImage(url: string | null | undefined) {
  const path = getStoragePathFromPublicUrl(url, "product-images");
  if (!path) return;

  const supabase = await createClient();
  const { error } = await supabase.storage
    .from("product-images")
    .remove([path]);

  if (error) {
    console.error("cleanupOfferImage:", error.message);
  }
}

function readFields(formData: FormData) {
  return {
    title_bn: String(formData.get("title_bn") ?? ""),
    title_en: String(formData.get("title_en") ?? ""),
    description_bn: String(formData.get("description_bn") ?? ""),
    description_en: String(formData.get("description_en") ?? ""),
    image_url: String(formData.get("image_url") ?? ""),
    href: String(formData.get("href") ?? ""),
  };
}

export async function createOfferAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const parsed = createOfferSchema(t).safeParse(readFields(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  const { data: last } = await supabase
    .from("offers")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("offers").insert({
    title_bn: parsed.data.title_bn,
    title_en: parsed.data.title_en || null,
    description_bn: parsed.data.description_bn || null,
    description_en: parsed.data.description_en || null,
    image_url: parsed.data.image_url || null,
    href: parsed.data.href || null,
    display_order: (last?.display_order ?? -1) + 1,
    is_active: true,
  });

  if (error) {
    console.error("createOfferAction:", error.message);
    await cleanupStorageImage(parsed.data.image_url);
    return { success: false, message: t("adminActions.offerAddFailed") };
  }

  revalidateOfferPaths();

  return { success: true, message: t("adminActions.offerAdded") };
}

export async function updateOfferAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const id = String(formData.get("id") ?? "").trim();

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidOfferId") };
  }

  const parsed = createOfferSchema(t).safeParse(readFields(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  const { data: existing, error: fetchError } = await supabase
    .from("offers")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    console.error("updateOfferAction fetch:", fetchError.message);
    return { success: false, message: t("adminActions.offerFetchFailed") };
  }

  if (!existing) {
    return { success: false, message: t("adminActions.offerNotFound") };
  }

  const { error } = await supabase
    .from("offers")
    .update({
      title_bn: parsed.data.title_bn,
      title_en: parsed.data.title_en || null,
      description_bn: parsed.data.description_bn || null,
      description_en: parsed.data.description_en || null,
      image_url: parsed.data.image_url || null,
      href: parsed.data.href || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    console.error("updateOfferAction:", error.message);
    return { success: false, message: t("adminActions.offerSaveFailed") };
  }

  if (existing.image_url && existing.image_url !== parsed.data.image_url) {
    await cleanupStorageImage(existing.image_url);
  }

  revalidateOfferPaths();

  return { success: true, message: t("adminActions.offerSaved") };
}

export async function toggleOfferAction(
  id: string,
  nextValue: boolean,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidOfferId") };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("offers")
    .update({ is_active: nextValue, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    console.error("toggleOfferAction:", error.message);
    return { success: false, message: t("adminActions.offerToggleFailed") };
  }

  revalidateOfferPaths();

  return {
    success: true,
    message: nextValue
      ? t("adminActions.offerActivated")
      : t("adminActions.offerDeactivated"),
  };
}

export async function moveOfferAction(
  id: string,
  direction: "up" | "down",
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidOfferId") };
  }

  const supabase = await createClient();
  const { data: offers, error } = await supabase
    .from("offers")
    .select("id,display_order")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !offers) {
    console.error("moveOfferAction:", error?.message);
    return { success: false, message: t("adminActions.offerListFailed") };
  }

  const index = offers.findIndex((offer) => offer.id === id);
  const targetIndex = direction === "up" ? index - 1 : index + 1;

  if (index === -1 || targetIndex < 0 || targetIndex >= offers.length) {
    return { success: false, message: t("adminActions.moveBoundary") };
  }

  const normalized = offers.map((offer, position) => ({
    id: offer.id,
    display_order: position,
  }));

  const current = normalized[index];
  const target = normalized[targetIndex];

  const { error: firstError } = await supabase
    .from("offers")
    .update({ display_order: target.display_order })
    .eq("id", current.id);

  if (firstError) {
    console.error("moveOfferAction first:", firstError.message);
    return { success: false, message: t("adminActions.offerMoveFailed") };
  }

  const { error: secondError } = await supabase
    .from("offers")
    .update({ display_order: current.display_order })
    .eq("id", target.id);

  if (secondError) {
    console.error("moveOfferAction second:", secondError.message);
    return { success: false, message: t("adminActions.offerMoveFailed") };
  }

  const needsNormalization = offers.some(
    (offer, position) => (offer.display_order ?? 0) !== position,
  );

  if (needsNormalization) {
    await Promise.all(
      normalized
        .filter((row) => row.id !== current.id && row.id !== target.id)
        .map((row) =>
          supabase
            .from("offers")
            .update({ display_order: row.display_order })
            .eq("id", row.id),
        ),
    );
  }

  revalidateOfferPaths();

  return { success: true, message: t("adminActions.offerOrderUpdated") };
}

export async function deleteOfferAction(id: string): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidOfferId") };
  }

  const supabase = await createClient();
  const { data: offer, error: fetchError } = await supabase
    .from("offers")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    console.error("deleteOfferAction fetch:", fetchError.message);
    return { success: false, message: t("adminActions.offerFetchFailed") };
  }

  const { error } = await supabase.from("offers").delete().eq("id", id);

  if (error) {
    console.error("deleteOfferAction:", error.message);
    return { success: false, message: t("adminActions.offerDeleteFailed") };
  }

  if (offer?.image_url) {
    await cleanupStorageImage(offer.image_url);
  }

  revalidateOfferPaths();

  return { success: true, message: t("adminActions.offerDeleted") };
}
