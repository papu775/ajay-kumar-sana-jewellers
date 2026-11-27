"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { isValidUuid } from "@/lib/utils";
import { createCmsPageSchema } from "@/lib/validations";

function revalidateCmsPaths(slug?: string, previousSlug?: string) {
  updateTag("cms-pages");

  if (slug) revalidatePath(`/${slug}`);
  if (previousSlug && previousSlug !== slug) {
    revalidatePath(`/${previousSlug}`);
  }

  revalidatePath("/");
  revalidatePath("/admin/pages");
}

function readFields(formData: FormData) {
  return {
    slug: String(formData.get("slug") ?? "")
      .trim()
      .toLowerCase(),
    title_bn: String(formData.get("title_bn") ?? ""),
    title_en: String(formData.get("title_en") ?? ""),
    content_bn: String(formData.get("content_bn") ?? ""),
    content_en: String(formData.get("content_en") ?? ""),
    meta_description_bn: String(formData.get("meta_description_bn") ?? ""),
    meta_description_en: String(formData.get("meta_description_en") ?? ""),
    is_published: formData.get("is_published") === "true",
    show_in_footer: formData.get("show_in_footer") === "true",
  };
}

export async function createCmsPageAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const parsed = createCmsPageSchema(t).safeParse(readFields(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  const { data: last } = await supabase
    .from("cms_pages")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data, error } = await supabase
    .from("cms_pages")
    .insert({
      slug: parsed.data.slug,
      title_bn: parsed.data.title_bn,
      title_en: parsed.data.title_en || null,
      content_bn: parsed.data.content_bn,
      content_en: parsed.data.content_en || null,
      meta_description_bn: parsed.data.meta_description_bn || null,
      meta_description_en: parsed.data.meta_description_en || null,
      is_published: parsed.data.is_published,
      show_in_footer: parsed.data.show_in_footer,
      display_order: (last?.display_order ?? -1) + 1,
    })
    .select("id")
    .single();

  if (error) {
    console.error("createCmsPageAction:", error.message);

    if (error.code === "23505") {
      return {
        success: false,
        message: t("adminActions.cmsDuplicateSlug"),
        fieldErrors: {
          slug: [t("adminActions.cmsDuplicateSlugField")],
        },
      };
    }

    return { success: false, message: t("adminActions.cmsPageAddFailed") };
  }

  revalidateCmsPaths(parsed.data.slug);

  return {
    success: true,
    message: t("adminActions.cmsPageAdded"),
    id: data.id,
  };
}

export async function updateCmsPageAction(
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
    return { success: false, message: t("adminActions.invalidCmsPageId") };
  }

  const parsed = createCmsPageSchema(t).safeParse(readFields(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  const { data: existing, error: fetchError } = await supabase
    .from("cms_pages")
    .select("slug")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    console.error("updateCmsPageAction fetch:", fetchError.message);
    return { success: false, message: t("adminActions.cmsPageFetchFailed") };
  }

  if (!existing) {
    return { success: false, message: t("adminActions.cmsPageNotFound") };
  }

  const { error } = await supabase
    .from("cms_pages")
    .update({
      slug: parsed.data.slug,
      title_bn: parsed.data.title_bn,
      title_en: parsed.data.title_en || null,
      content_bn: parsed.data.content_bn,
      content_en: parsed.data.content_en || null,
      meta_description_bn: parsed.data.meta_description_bn || null,
      meta_description_en: parsed.data.meta_description_en || null,
      is_published: parsed.data.is_published,
      show_in_footer: parsed.data.show_in_footer,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    console.error("updateCmsPageAction:", error.message);

    if (error.code === "23505") {
      return {
        success: false,
        message: t("adminActions.cmsDuplicateSlug"),
        fieldErrors: {
          slug: [t("adminActions.cmsDuplicateSlugField")],
        },
      };
    }

    return { success: false, message: t("adminActions.cmsPageSaveFailed") };
  }

  revalidateCmsPaths(parsed.data.slug, existing.slug);

  return { success: true, message: t("adminActions.cmsPageSaved") };
}

export async function toggleCmsPageAction(
  id: string,
  nextValue: boolean,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidCmsPageId") };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cms_pages")
    .update({
      is_published: nextValue,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("slug")
    .maybeSingle();

  if (error) {
    console.error("toggleCmsPageAction:", error.message);
    return { success: false, message: t("adminActions.cmsPageToggleFailed") };
  }

  if (!data) {
    return { success: false, message: t("adminActions.cmsPageNotFound") };
  }

  revalidateCmsPaths(data.slug);

  return {
    success: true,
    message: nextValue
      ? t("adminActions.cmsPagePublished")
      : t("adminActions.cmsPageUnpublished"),
  };
}

export async function moveCmsPageAction(
  id: string,
  direction: "up" | "down",
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidCmsPageId") };
  }

  const supabase = await createClient();
  const { data: pages, error } = await supabase
    .from("cms_pages")
    .select("id,display_order")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !pages) {
    console.error("moveCmsPageAction:", error?.message);
    return { success: false, message: t("adminActions.cmsPageListFailed") };
  }

  const index = pages.findIndex((page) => page.id === id);
  const targetIndex = direction === "up" ? index - 1 : index + 1;

  if (index === -1 || targetIndex < 0 || targetIndex >= pages.length) {
    return { success: false, message: t("adminActions.moveBoundary") };
  }

  const normalized = pages.map((page, position) => ({
    id: page.id,
    display_order: position,
  }));

  const current = normalized[index];
  const target = normalized[targetIndex];

  const { error: firstError } = await supabase
    .from("cms_pages")
    .update({ display_order: target.display_order })
    .eq("id", current.id);

  if (firstError) {
    console.error("moveCmsPageAction first:", firstError.message);
    return { success: false, message: t("adminActions.cmsPageMoveFailed") };
  }

  const { error: secondError } = await supabase
    .from("cms_pages")
    .update({ display_order: current.display_order })
    .eq("id", target.id);

  if (secondError) {
    console.error("moveCmsPageAction second:", secondError.message);
    return { success: false, message: t("adminActions.cmsPageMoveFailed") };
  }

  const needsNormalization = pages.some(
    (page, position) => (page.display_order ?? 0) !== position,
  );

  if (needsNormalization) {
    await Promise.all(
      normalized
        .filter((row) => row.id !== current.id && row.id !== target.id)
        .map((row) =>
          supabase
            .from("cms_pages")
            .update({ display_order: row.display_order })
            .eq("id", row.id),
        ),
    );
  }

  revalidateCmsPaths();

  return { success: true, message: t("adminActions.cmsPageOrderUpdated") };
}

export async function deleteCmsPageAction(id: string): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidCmsPageId") };
  }

  const supabase = await createClient();
  const { data: page, error: fetchError } = await supabase
    .from("cms_pages")
    .select("slug")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    console.error("deleteCmsPageAction fetch:", fetchError.message);
    return { success: false, message: t("adminActions.cmsPageFetchFailed") };
  }

  if (!page) {
    return { success: false, message: t("adminActions.cmsPageNotFound") };
  }

  const { error } = await supabase.from("cms_pages").delete().eq("id", id);

  if (error) {
    console.error("deleteCmsPageAction:", error.message);
    return { success: false, message: t("adminActions.cmsPageDeleteFailed") };
  }

  revalidateCmsPaths(page.slug);

  return { success: true, message: t("adminActions.cmsPageDeleted") };
}
