"use client";

import { useTransition } from "react";
import { Check, Eye, EyeOff, Loader2, Trash2 } from "lucide-react";

import {
  deleteReviewAction,
  toggleReviewApprovalAction,
} from "@/app/admin/(dashboard)/reviews/actions";
import { useT } from "@/lib/i18n/client";
import type { CustomerReview } from "@/lib/types";

export function ReviewRowActions({ review }: { review: CustomerReview }) {
  const t = useT();
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      await toggleReviewApprovalAction(review.id, review.isApproved);
    });
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this customer review?")) {
      startTransition(async () => {
        await deleteReviewAction(review.id);
      });
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <button
        type="button"
        onClick={handleToggle}
        disabled={isPending}
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold border transition ${
          review.isApproved
            ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
            : "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
        }`}
        title={review.isApproved ? t("adminReviews.unapprove") : t("adminReviews.approve")}
      >
        {isPending ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : review.isApproved ? (
          <Eye className="h-3.5 w-3.5 text-emerald-600" />
        ) : (
          <EyeOff className="h-3.5 w-3.5 text-amber-600" />
        )}
        <span>{review.isApproved ? t("adminReviews.approved") : t("adminReviews.pending")}</span>
      </button>

      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className="rounded-lg p-1.5 text-ink-soft hover:bg-red-50 hover:text-red-700 transition"
        title={t("adminReviews.delete")}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
