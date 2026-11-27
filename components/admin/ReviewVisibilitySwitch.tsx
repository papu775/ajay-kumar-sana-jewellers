"use client";

import { useState, useTransition } from "react";

import { toggleShowReviewsAction } from "@/app/admin/(dashboard)/reviews/actions";
import { AdminSwitch } from "@/components/admin/AdminSwitch";
import { useT } from "@/lib/i18n/client";

export function ReviewVisibilitySwitch({ initialShow }: { initialShow: boolean }) {
  const t = useT();
  const [isPending, startTransition] = useTransition();
  const [showReviews, setShowReviews] = useState(initialShow);

  const handleToggle = (checked: boolean) => {
    setShowReviews(checked);
    startTransition(async () => {
      await toggleShowReviewsAction(checked);
    });
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold text-maroon-900">
        {t("adminReviews.showToggle")}
      </span>
      <AdminSwitch
        checked={showReviews}
        onChange={handleToggle}
        disabled={isPending}
        label={t("adminReviews.showToggle")}
      />
    </div>
  );
}
