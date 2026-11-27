"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getTranslator } from "@/lib/i18n/server";
import { createPublicClient } from "@/lib/supabase/public";
import type { ActionResult } from "@/lib/types";

export async function submitReviewAction(
  _prevState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const { t } = await getTranslator();

  const name = String(formData.get("name") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const purchase = String(formData.get("purchase") || "").trim();
  const rating = parseInt(String(formData.get("rating") || "5"), 10);
  const comment = String(formData.get("comment") || "").trim();

  if (!name) {
    return { success: false, message: "অনুগ্রহ করে আপনার নাম লিখুন।" };
  }
  if (!comment) {
    return { success: false, message: "অনুগ্রহ করে আপনার মূল্যবান মতামত লিখুন।" };
  }
  if (isNaN(rating) || rating < 1 || rating > 5) {
    return { success: false, message: "অনুগ্রহ করে ১ থেকে ৫ স্টার রেটিং নির্বাচন করুন।" };
  }

  const supabase = createPublicClient();
  const { error } = await supabase.from("customer_reviews").insert({
    name,
    location: location || null,
    purchase: purchase || null,
    rating,
    comment,
    is_approved: true, // Auto-approved or admin managed
  });

  if (error) {
    console.error("submitReviewAction error:", error.message);
    return {
      success: false,
      message: "রিভিউ জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
    };
  }

  updateTag("customer-reviews");
  revalidatePath("/");

  return {
    success: true,
    message: t("reviewForm.success"),
  };
}
