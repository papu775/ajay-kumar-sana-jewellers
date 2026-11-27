"use client";

import { useActionState, useEffect, useState } from "react";
import {
  CheckCircle2,
  Heart,
  Loader2,
  Send,
  Star,
  X,
} from "lucide-react";

import { submitReviewAction } from "@/app/(site)/actions/review";
import { useT } from "@/lib/i18n/client";
import type { ActionResult } from "@/lib/types";

const initialState: ActionResult = { success: false };

export function ReviewSubmissionModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const t = useT();
  const [state, formAction, isPending] = useActionState(
    submitReviewAction,
    initialState,
  );
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => {
        onClose();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [state.success, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-maroon-950/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        className="relative z-10 w-full max-w-md min-w-0 overflow-hidden rounded-3xl border border-gold-500/40 bg-cream-50 shadow-2xl animate-fade-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gold-500/30 bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 px-5 py-4 text-cream-50">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/30">
              <Star className="h-5 w-5 fill-gold-400 text-gold-400" />
            </span>
            <div>
              <h2
                id="review-modal-title"
                className="font-display text-base font-bold text-gold-300"
              >
                {t("reviewForm.title")}
              </h2>
              <p className="text-[10px] text-cream-200/70">
                {t("reviewForm.subtitle")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gold-300/80 hover:bg-gold-500/10 hover:text-gold-200 transition"
            aria-label={t("common.close")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        {state.success ? (
          <div className="p-8 text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display text-lg font-bold text-maroon-900">
              {state.message}
            </h3>
            <p className="text-xs text-ink-soft">
              আপনার মতামত আমাদের অনুপ্রেরণা ও গর্ব।
            </p>
          </div>
        ) : (
          <form action={formAction} className="p-5 space-y-4">
            {state.message && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-700">
                {state.message}
              </div>
            )}

            {/* Star Rating Selector */}
            <div>
              <label className="block text-xs font-bold text-maroon-900 mb-1">
                {t("reviewForm.rating")}
              </label>
              <div className="flex items-center gap-1.5 py-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = (hoverRating || rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 transition hover:scale-110 focus:outline-none"
                    >
                      <Star
                        className={`h-7 w-7 transition-colors ${
                          filled
                            ? "fill-gold-500 text-gold-500"
                            : "text-maroon-900/25"
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2 font-display text-sm font-bold text-gold-700">
                  {rating} / 5
                </span>
              </div>
              <input type="hidden" name="rating" value={rating} />
            </div>

            {/* Name Input */}
            <div>
              <label className="label-lux">{t("reviewForm.name")} *</label>
              <input
                type="text"
                name="name"
                required
                placeholder="যেমন: অনন্যা সেনগুপ্ত"
                className="input-lux"
              />
            </div>

            {/* Location & Purchase */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
              <div>
                <label className="label-lux mb-1.5 block">{t("reviewForm.location")}</label>
                <input
                  type="text"
                  name="location"
                  placeholder="যেমন: রাজবলহাট, হুগলি"
                  className="input-lux"
                />
              </div>
              <div>
                <label className="label-lux mb-1.5 block">{t("reviewForm.purchase")}</label>
                <input
                  type="text"
                  name="purchase"
                  placeholder="যেমন: ব্রাইডাল নেকলেস, সোনার বালা"
                  className="input-lux"
                />
              </div>
            </div>

            {/* Review Comment */}
            <div>
              <label className="label-lux">{t("reviewForm.comment")} *</label>
              <textarea
                name="comment"
                required
                rows={3}
                placeholder="দোকানের গয়নার ডিজাইন, হলমার্কের বিশ্বাসযোগ্যতা বা ব্যবহার নিয়ে আপনার অনুভূতি লিখুন..."
                className="textarea-lux text-xs"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending}
              className="btn-gold w-full flex items-center justify-center gap-2 py-2.5 shadow-md"
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span>
                {isPending ? t("reviewForm.submitting") : t("reviewForm.submit")}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
