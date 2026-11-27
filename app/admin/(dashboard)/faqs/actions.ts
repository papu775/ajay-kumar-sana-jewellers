"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { isValidUuid } from "@/lib/utils";
import { createFaqSchema } from "@/lib/validations";

function revalidateFaqPaths() {
  updateTag("faqs");
  revalidatePath("/faq");
  revalidatePath("/admin/faqs");
}

function readFields(formData: FormData) {
  return {
    question_bn: String(formData.get("question_bn") ?? ""),
    question_en: String(formData.get("question_en") ?? ""),
    answer_bn: String(formData.get("answer_bn") ?? ""),
    answer_en: String(formData.get("answer_en") ?? ""),
    is_active: formData.get("is_active") === "true",
  };
}

export async function createFaqAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const parsed = createFaqSchema(t).safeParse(readFields(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  const { data: last } = await supabase
    .from("faqs")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data, error } = await supabase
    .from("faqs")
    .insert({
      question_bn: parsed.data.question_bn,
      question_en: parsed.data.question_en || null,
      answer_bn: parsed.data.answer_bn,
      answer_en: parsed.data.answer_en || null,
      is_active: parsed.data.is_active,
      display_order: (last?.display_order ?? -1) + 1,
    })
    .select("id")
    .single();

  if (error) {
    console.error("createFaqAction:", error.message);
    return { success: false, message: t("adminActions.faqAddFailed") };
  }

  revalidateFaqPaths();

  return {
    success: true,
    message: t("adminActions.faqAdded"),
    id: data.id,
  };
}

export async function updateFaqAction(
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
    return { success: false, message: t("adminActions.invalidFaqId") };
  }

  const parsed = createFaqSchema(t).safeParse(readFields(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("faqs")
    .update({
      question_bn: parsed.data.question_bn,
      question_en: parsed.data.question_en || null,
      answer_bn: parsed.data.answer_bn,
      answer_en: parsed.data.answer_en || null,
      is_active: parsed.data.is_active,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("updateFaqAction:", error.message);
    return { success: false, message: t("adminActions.faqSaveFailed") };
  }

  if (!data) {
    return { success: false, message: t("adminActions.faqNotFound") };
  }

  revalidateFaqPaths();

  return { success: true, message: t("adminActions.faqSaved"), id: data.id };
}

export async function toggleFaqAction(
  id: string,
  nextValue: boolean,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidFaqId") };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("faqs")
    .update({
      is_active: nextValue,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("toggleFaqAction:", error.message);
    return { success: false, message: t("adminActions.faqToggleFailed") };
  }

  if (!data) {
    return { success: false, message: t("adminActions.faqNotFound") };
  }

  revalidateFaqPaths();

  return {
    success: true,
    message: nextValue
      ? t("adminActions.faqPublished")
      : t("adminActions.faqUnpublished"),
  };
}

export async function moveFaqAction(
  id: string,
  direction: "up" | "down",
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidFaqId") };
  }

  const supabase = await createClient();
  const { data: faqs, error } = await supabase
    .from("faqs")
    .select("id,display_order")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !faqs) {
    console.error("moveFaqAction:", error?.message);
    return { success: false, message: t("adminActions.faqListFailed") };
  }

  const index = faqs.findIndex((faq) => faq.id === id);
  const targetIndex = direction === "up" ? index - 1 : index + 1;

  if (index === -1 || targetIndex < 0 || targetIndex >= faqs.length) {
    return { success: false, message: t("adminActions.moveBoundary") };
  }

  const normalized = faqs.map((faq, position) => ({
    id: faq.id,
    display_order: position,
  }));

  const current = normalized[index];
  const target = normalized[targetIndex];

  const { error: firstError } = await supabase
    .from("faqs")
    .update({ display_order: target.display_order })
    .eq("id", current.id);

  if (firstError) {
    console.error("moveFaqAction first:", firstError.message);
    return { success: false, message: t("adminActions.faqMoveFailed") };
  }

  const { error: secondError } = await supabase
    .from("faqs")
    .update({ display_order: current.display_order })
    .eq("id", target.id);

  if (secondError) {
    console.error("moveFaqAction second:", secondError.message);
    return { success: false, message: t("adminActions.faqMoveFailed") };
  }

  const needsNormalization = faqs.some(
    (faq, position) => (faq.display_order ?? 0) !== position,
  );

  if (needsNormalization) {
    await Promise.all(
      normalized
        .filter((row) => row.id !== current.id && row.id !== target.id)
        .map((row) =>
          supabase
            .from("faqs")
            .update({ display_order: row.display_order })
            .eq("id", row.id),
        ),
    );
  }

  revalidateFaqPaths();

  return { success: true, message: t("adminActions.faqOrderUpdated") };
}

export async function deleteFaqAction(id: string): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  if (!isValidUuid(id)) {
    return { success: false, message: t("adminActions.invalidFaqId") };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("faqs").delete().eq("id", id);

  if (error) {
    console.error("deleteFaqAction:", error.message);
    return { success: false, message: t("adminActions.faqDeleteFailed") };
  }

  revalidateFaqPaths();

  return { success: true, message: t("adminActions.faqDeleted") };
}
