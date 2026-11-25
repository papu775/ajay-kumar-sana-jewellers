"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import { getStoragePathFromPublicUrl } from "@/lib/image";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { isValidUuid } from "@/lib/utils";
import { createHeroSlideSchema } from "@/lib/validations";

function revalidateHeroPaths() {
  updateTag("hero-slides");
  revalidatePath("/");
  revalidatePath("/admin/settings");
}

async function cleanupStorageImage(url: string | null | undefined) {
  const path = getStoragePathFromPublicUrl(url, "product-images");
  if (!path) return;

  const supabase = await createClient();
  const { error } = await supabase.storage
    .from("product-images")
    .remove([path]);

  if (error) {
    console.error("cleanupHeroImage:", error.message);
  }
}

function readSlideFields(formData: FormData) {
  return {
    image_url: String(formData.get("image_url") ?? ""),
    href: String(formData.get("href") ?? ""),
    eyebrow_bn: String(formData.get("eyebrow_bn") ?? ""),
    eyebrow_en: String(formData.get("eyebrow_en") ?? ""),
    title1_bn: String(formData.get("title1_bn") ?? ""),
    title1_en: String(formData.get("title1_en") ?? ""),
    title2_bn: String(formData.get("title2_bn") ?? ""),
    title2_en: String(formData.get("title2_en") ?? ""),
    tagline_bn: String(formData.get("tagline_bn") ?? ""),
    tagline_en: String(formData.get("tagline_en") ?? ""),
    description_bn: String(formData.get("description_bn") ?? ""),
    description_en: String(formData.get("description_en") ?? ""),
    badge_bn: String(formData.get("badge_bn") ?? ""),
    badge_en: String(formData.get("badge_en") ?? ""),
    cta_label_bn: String(formData.get("cta_label_bn") ?? ""),
    cta_label_en: String(formData.get("cta_label_en") ?? ""),
  };
}

export async function createHeroSlideAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const parsed = createHeroSlideSchema(t).safeParse(readSlideFields(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  const { data: last, error: orderError } = await supabase
    .from("hero_slides")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (orderError) {
    console.error("createHeroSlideAction order:", orderError.message);
  }

  const nextOrder = (last?.display_order ?? -1) + 1;

  const { error } = await supabase.from("hero_slides").insert({
    image_url: parsed.data.image_url,
    href: parsed.data.href,
    eyebrow_bn: parsed.data.eyebrow_bn || null,
    eyebrow_en: parsed.data.eyebrow_en || null,
    title1_bn: parsed.data.title1_bn,
    title1_en: parsed.data.title1_en || null,
    title2_bn: parsed.data.title2_bn || null,
    title2_en: parsed.data.title2_en || null,
    tagline_bn: parsed.data.tagline_bn || null,
    tagline_en: parsed.data.tagline_en || null,
    description_bn: parsed.data.description_bn || null,
    description_en: parsed.data.description_en || null,
    badge_bn: parsed.data.badge_bn || null,
    badge_en: parsed.data.badge_en || null,
    cta_label_bn: parsed.data.cta_label_bn || null,
    cta_label_en: parsed.data.cta_label_en || null,
    display_order: nextOrder,
    is_active: true,
  });

  if (error) {
    console.error("createHeroSlideAction:", error.message);
    await cleanupStorageImage(parsed.data.image_url);
    return {
      success: false,
      message: t("adminActions.heroSlideAddFailed"),
    };
  }

  revalidateHeroPaths();

  return { success: true, message: t("adminActions.heroSlideAdded") };
}

export async function updateHeroSlideAction(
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
    return { success: false, message: t("adminActions.invalidHeroSlideId") };
  }

  const parsed = createHeroSlideSchema(t).safeParse(readSlideFields(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  const { data: existing, error: fetchError } = await supabase
    .from("hero_slides")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    console.error("updateHeroSlideAction fetch:", fetchError.message);
    return {
      success: false,
      message: t("adminActions.heroSlideFetchFailed"),
    };
  }

  if (!existing) {
    return { success: false, message: t("adminActions.heroSlideNotFound") };
  }

  const { error } = await supabase
    .from("hero_slides")
    .update({
      image_url: parsed.data.image_url,
      href: parsed.data.href,
      eyebrow_bn: parsed.data.eyebrow_bn || null,
      eyebrow_en: parsed.data.eyebrow_en || null,
      title1_bn: parsed.data.title1_bn,
      title1_en: parsed.data.title1_en || null,
      title2_bn: parsed.data.title2_bn || null,
      title2_en: parsed.data.title2_en || null,
      tagline_bn: parsed.data.tagline_bn || null,
      tagline_en: parsed.data.tagline_en || null,
      description_bn: parsed.data.description_bn || null,
      description_en: parsed.data.description_en || null,
      badge_bn: parsed.data.badge_bn || null,
      badge_en: parsed.data.badge_en || null,
      cta_label_bn: parsed.data.cta_label_bn || null,
      cta_label_en: parsed.data.cta_label_en || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    console.error("updateHeroSlideAction:", error.message);
    return {
      success: false,
      message: t("adminActions.heroSlideSaveFailed"),
    };
  }

  if (existing.image_url && existing.image_url !== parsed.data.image_url) {
    await cleanupStorageImage(existing.image_url);
  }

  revalidateHeroPaths();

  return { success: true, message: t("adminActions.heroSlideSaved") };
}

export async function toggleHeroSlideAction(
  id: string,
  nextValue: boolean,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidHeroSlideId") };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("hero_slides")
    .update({ is_active: nextValue, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    console.error("toggleHeroSlideAction:", error.message);
    return {
      success: false,
      message: t("adminActions.heroSlideToggleFailed"),
    };
  }

  revalidateHeroPaths();

  return {
    success: true,
    message: nextValue
      ? t("adminActions.heroSlideVisible")
      : t("adminActions.heroSlideHidden"),
  };
}

export async function moveHeroSlideAction(
  id: string,
  direction: "up" | "down",
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidHeroSlideId") };
  }

  const supabase = await createClient();
  const { data: slides, error } = await supabase
    .from("hero_slides")
    .select("id,display_order")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !slides) {
    console.error("moveHeroSlideAction:", error?.message);
    return { success: false, message: t("adminActions.heroSlideListFailed") };
  }

  const index = slides.findIndex((slide) => slide.id === id);
  const targetIndex = direction === "up" ? index - 1 : index + 1;

  if (index === -1 || targetIndex < 0 || targetIndex >= slides.length) {
    return { success: false, message: t("adminActions.moveBoundary") };
  }

  // Normalize first so duplicate/null orders cannot block the swap.
  const normalized = slides.map((slide, position) => ({
    id: slide.id,
    display_order: position,
  }));

  const current = normalized[index];
  const target = normalized[targetIndex];

  const { error: firstError } = await supabase
    .from("hero_slides")
    .update({ display_order: target.display_order })
    .eq("id", current.id);

  if (firstError) {
    console.error("moveHeroSlideAction first:", firstError.message);
    return { success: false, message: t("adminActions.heroSlideMoveFailed") };
  }

  const { error: secondError } = await supabase
    .from("hero_slides")
    .update({ display_order: current.display_order })
    .eq("id", target.id);

  if (secondError) {
    console.error("moveHeroSlideAction second:", secondError.message);
    return { success: false, message: t("adminActions.heroSlideMoveFailed") };
  }

  const needsNormalization = slides.some(
    (slide, position) => (slide.display_order ?? 0) !== position,
  );

  if (needsNormalization) {
    await Promise.all(
      normalized
        .filter((row) => row.id !== current.id && row.id !== target.id)
        .map((row) =>
          supabase
            .from("hero_slides")
            .update({ display_order: row.display_order })
            .eq("id", row.id),
        ),
    );
  }

  revalidateHeroPaths();

  return { success: true, message: t("adminActions.heroSlideOrderUpdated") };
}

export async function deleteHeroSlideAction(id: string): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidHeroSlideId") };
  }

  const supabase = await createClient();
  const { data: slide, error: fetchError } = await supabase
    .from("hero_slides")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    console.error("deleteHeroSlideAction fetch:", fetchError.message);
    return {
      success: false,
      message: t("adminActions.heroSlideFetchFailed"),
    };
  }

  const { error } = await supabase
    .from("hero_slides")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("deleteHeroSlideAction:", error.message);
    return {
      success: false,
      message: t("adminActions.heroSlideDeleteFailed"),
    };
  }

  if (slide?.image_url) {
    await cleanupStorageImage(slide.image_url);
  }

  revalidateHeroPaths();

  return { success: true, message: t("adminActions.heroSlideDeleted") };
}
