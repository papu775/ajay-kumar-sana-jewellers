"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import type { Json } from "@/lib/database.types";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { createAboutSettingsSchema } from "@/lib/validations";

function parseJsonField<T>(raw: FormDataEntryValue | null, fallback: T): T {
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function updateAboutSettingsAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();

  if (!user) {
    return {
      success: false,
      message: t("adminActions.sessionExpired"),
    };
  }

  const rawValues = parseJsonField(formData.get("values_json"), []);
  const rawJourney = parseJsonField(formData.get("journey_json"), []);

  const parsed = createAboutSettingsSchema(t).safeParse({
    eyebrow_bn: String(formData.get("eyebrow_bn") ?? ""),
    eyebrow_en: String(formData.get("eyebrow_en") ?? ""),
    title_bn: String(formData.get("title_bn") ?? ""),
    title_en: String(formData.get("title_en") ?? ""),
    description_bn: String(formData.get("description_bn") ?? ""),
    description_en: String(formData.get("description_en") ?? ""),

    image_url: String(formData.get("image_url") ?? ""),
    image_alt_bn: String(formData.get("image_alt_bn") ?? ""),
    image_alt_en: String(formData.get("image_alt_en") ?? ""),
    years_badge_bn: String(formData.get("years_badge_bn") ?? ""),
    years_badge_en: String(formData.get("years_badge_en") ?? ""),
    years_label_bn: String(formData.get("years_label_bn") ?? ""),
    years_label_en: String(formData.get("years_label_en") ?? ""),
    story_heading_bn: String(formData.get("story_heading_bn") ?? ""),
    story_heading_en: String(formData.get("story_heading_en") ?? ""),
    story_p1_bn: String(formData.get("story_p1_bn") ?? ""),
    story_p1_en: String(formData.get("story_p1_en") ?? ""),
    story_p2_bn: String(formData.get("story_p2_bn") ?? ""),
    story_p2_en: String(formData.get("story_p2_en") ?? ""),
    story_p3_bn: String(formData.get("story_p3_bn") ?? ""),
    story_p3_en: String(formData.get("story_p3_en") ?? ""),

    stat1_value_bn: String(formData.get("stat1_value_bn") ?? ""),
    stat1_value_en: String(formData.get("stat1_value_en") ?? ""),
    stat1_label_bn: String(formData.get("stat1_label_bn") ?? ""),
    stat1_label_en: String(formData.get("stat1_label_en") ?? ""),
    stat2_value_bn: String(formData.get("stat2_value_bn") ?? ""),
    stat2_value_en: String(formData.get("stat2_value_en") ?? ""),
    stat2_label_bn: String(formData.get("stat2_label_bn") ?? ""),
    stat2_label_en: String(formData.get("stat2_label_en") ?? ""),

    values_title_bn: String(formData.get("values_title_bn") ?? ""),
    values_title_en: String(formData.get("values_title_en") ?? ""),
    values_subtitle_bn: String(formData.get("values_subtitle_bn") ?? ""),
    values_subtitle_en: String(formData.get("values_subtitle_en") ?? ""),
    values: rawValues,

    journey_title_bn: String(formData.get("journey_title_bn") ?? ""),
    journey_title_en: String(formData.get("journey_title_en") ?? ""),
    journey_subtitle_bn: String(formData.get("journey_subtitle_bn") ?? ""),
    journey_subtitle_en: String(formData.get("journey_subtitle_en") ?? ""),
    journey: rawJourney,

    cta_title_bn: String(formData.get("cta_title_bn") ?? ""),
    cta_title_en: String(formData.get("cta_title_en") ?? ""),
    cta_description_bn: String(formData.get("cta_description_bn") ?? ""),
    cta_description_en: String(formData.get("cta_description_en") ?? ""),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  const d = parsed.data;

  const payload = {
    id: 1,
    eyebrow_bn: d.eyebrow_bn,
    eyebrow_en: d.eyebrow_en || null,
    title_bn: d.title_bn,
    title_en: d.title_en || null,
    description_bn: d.description_bn,
    description_en: d.description_en || null,

    image_url: d.image_url,
    image_alt_bn: d.image_alt_bn || null,
    image_alt_en: d.image_alt_en || null,
    years_badge_bn: d.years_badge_bn,
    years_badge_en: d.years_badge_en,
    years_label_bn: d.years_label_bn,
    years_label_en: d.years_label_en,
    story_heading_bn: d.story_heading_bn,
    story_heading_en: d.story_heading_en || d.story_heading_bn,
    story_p1_bn: d.story_p1_bn,
    story_p1_en: d.story_p1_en || null,
    story_p2_bn: d.story_p2_bn,
    story_p2_en: d.story_p2_en || null,
    story_p3_bn: d.story_p3_bn,
    story_p3_en: d.story_p3_en || null,

    stat1_value_bn: d.stat1_value_bn || null,
    stat1_value_en: d.stat1_value_en || null,
    stat1_label_bn: d.stat1_label_bn || null,
    stat1_label_en: d.stat1_label_en || null,
    stat2_value_bn: d.stat2_value_bn || null,
    stat2_value_en: d.stat2_value_en || null,
    stat2_label_bn: d.stat2_label_bn || null,
    stat2_label_en: d.stat2_label_en || null,

    values_title_bn: d.values_title_bn || null,
    values_title_en: d.values_title_en || null,
    values_subtitle_bn: d.values_subtitle_bn || null,
    values_subtitle_en: d.values_subtitle_en || null,
    values: d.values as unknown as NonNullable<Json>,

    journey_title_bn: d.journey_title_bn || null,
    journey_title_en: d.journey_title_en || null,
    journey_subtitle_bn: d.journey_subtitle_bn || null,
    journey_subtitle_en: d.journey_subtitle_en || null,
    journey: d.journey as unknown as NonNullable<Json>,

    cta_title_bn: d.cta_title_bn || null,
    cta_title_en: d.cta_title_en || null,
    cta_description_bn: d.cta_description_bn || null,
    cta_description_en: d.cta_description_en || null,

    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase
    .from("about_settings")
    .upsert(payload)
    .eq("id", 1);

  if (error) {
    console.error("updateAboutSettingsAction:", error.message);
    return {
      success: false,
      message: t("adminActions.aboutSaveFailed"),
    };
  }

  updateTag("about-settings");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/about");

  return {
    success: true,
    message: t("adminActions.aboutSaved"),
  };
}
