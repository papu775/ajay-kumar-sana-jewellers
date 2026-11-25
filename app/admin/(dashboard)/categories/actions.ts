"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { isValidUuid } from "@/lib/utils";
import { createCategorySchema } from "@/lib/validations";

function revalidateCategoryPaths() {
  updateTag("categories");
  updateTag("products");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");
  revalidatePath("/admin/categories");
}

export async function createCategoryAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const parsed = createCategorySchema(t).safeParse({
    name: String(formData.get("name") ?? ""),
    name_en: String(formData.get("name_en") ?? ""),
    slug: String(formData.get("slug") ?? ""),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.categoryDataInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  // Place new categories at the end; order is adjusted later with the arrows.
  const { data: last } = await supabase
    .from("categories")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("categories").insert({
    name: parsed.data.name,
    name_en: parsed.data.name_en,
    slug: parsed.data.slug,
    display_order: (last?.display_order ?? -1) + 1,
    is_active: true,
  });

  if (error) {
    console.error("createCategoryAction:", error.code, error.message);

    if (error.code === "23505") {
      return {
        success: false,
        message: t("adminActions.duplicateSlug"),
        fieldErrors: { slug: [t("adminActions.duplicateSlugField")] },
      };
    }

    return {
      success: false,
      message: t("adminActions.categoryAddFailed"),
    };
  }

  revalidateCategoryPaths();

  return { success: true, message: t("adminActions.categoryAdded") };
}

export async function toggleCategoryAction(
  id: string,
  nextValue: boolean,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidCategoryId") };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("categories")
    .update({ is_active: nextValue })
    .eq("id", id);

  if (error) {
    console.error("toggleCategoryAction:", error.message);
    return {
      success: false,
      message: t("adminActions.categoryToggleFailed"),
    };
  }

  revalidateCategoryPaths();

  return {
    success: true,
    message: nextValue
      ? t("adminActions.categoryVisible")
      : t("adminActions.categoryHidden"),
  };
}

export async function moveCategoryAction(
  id: string,
  direction: "up" | "down",
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidCategoryId") };
  }

  const supabase = await createClient();
  const { data: categories, error } = await supabase
    .from("categories")
    .select("id,display_order")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error || !categories) {
    console.error("moveCategoryAction:", error?.message);
    return {
      success: false,
      message: t("adminActions.categoryListFailed"),
    };
  }

  const index = categories.findIndex((category) => category.id === id);
  const targetIndex = direction === "up" ? index - 1 : index + 1;

  if (index === -1 || targetIndex < 0 || targetIndex >= categories.length) {
    return { success: false, message: t("adminActions.moveBoundary") };
  }

  // Normalize all orders first so duplicate/null values cannot block the swap.
  const normalized = categories.map((category, position) => ({
    id: category.id,
    display_order: position,
  }));

  const current = normalized[index];
  const target = normalized[targetIndex];

  const { error: firstError } = await supabase
    .from("categories")
    .update({ display_order: target.display_order })
    .eq("id", current.id);

  if (firstError) {
    console.error("moveCategoryAction first:", firstError.message);
    return {
      success: false,
      message: t("adminActions.categoryMoveFailed"),
    };
  }

  const { error: secondError } = await supabase
    .from("categories")
    .update({ display_order: current.display_order })
    .eq("id", target.id);

  if (secondError) {
    console.error("moveCategoryAction second:", secondError.message);
    return {
      success: false,
      message: t("adminActions.categoryMoveFailed"),
    };
  }

  // Persist normalized positions if the list originally had duplicates.
  const needsNormalization = categories.some(
    (category, position) => (category.display_order ?? 0) !== position,
  );

  if (needsNormalization) {
    await Promise.all(
      normalized
        .filter((row) => row.id !== current.id && row.id !== target.id)
        .map((row) =>
          supabase
            .from("categories")
            .update({ display_order: row.display_order })
            .eq("id", row.id),
        ),
    );
  }

  revalidateCategoryPaths();

  return { success: true, message: t("adminActions.categoryOrderUpdated") };
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidCategoryId") };
  }

  const supabase = await createClient();

  const { count, error: countError } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("category_id", id);

  if (countError) {
    console.error("deleteCategoryAction count:", countError.message);
    return {
      success: false,
      message: t("adminActions.categoryUsageFailed"),
    };
  }

  if ((count ?? 0) > 0) {
    return {
      success: false,
      message: t("adminActions.categoryHasProducts"),
    };
  }

  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    console.error("deleteCategoryAction:", error.message);
    return {
      success: false,
      message: t("adminActions.categoryDeleteFailed"),
    };
  }

  revalidateCategoryPaths();

  return { success: true, message: t("adminActions.categoryDeleted") };
}
