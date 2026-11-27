"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";

export async function toggleReviewApprovalAction(
  reviewId: string,
  currentStatus: boolean,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("customer_reviews")
    .update({ is_approved: !currentStatus })
    .eq("id", reviewId);

  if (error) {
    console.error("toggleReviewApprovalAction error:", error.message);
    return { success: false, message: "Could not update review status." };
  }

  updateTag("customer-reviews");
  revalidatePath("/");
  revalidatePath("/admin/reviews");

  return { success: true, message: t("adminReviews.saved") };
}

export async function deleteReviewAction(reviewId: string): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("customer_reviews")
    .delete()
    .eq("id", reviewId);

  if (error) {
    console.error("deleteReviewAction error:", error.message);
    return { success: false, message: "Could not delete review." };
  }

  updateTag("customer-reviews");
  revalidatePath("/");
  revalidatePath("/admin/reviews");

  return { success: true, message: "Review deleted." };
}

export async function toggleShowReviewsAction(show: boolean): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return { success: false, message: t("adminActions.sessionExpired") };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("store_settings")
    .update({
      show_reviews: show,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) {
    console.error("toggleShowReviewsAction error:", error.message);
    return { success: false, message: t("adminActions.settingsSaveFailed") };
  }

  updateTag("store-settings");
  revalidatePath("/");
  revalidatePath("/admin/reviews");
  revalidatePath("/admin/settings");

  return { success: true, message: t("adminReviews.saved") };
}
