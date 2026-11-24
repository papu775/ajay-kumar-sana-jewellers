"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, X } from "lucide-react";

import { toggleProductAvailabilityAction } from "@/app/admin/(dashboard)/products/actions";
import { useT } from "@/lib/i18n/client";

export function AvailabilityToggle({
  productId,
  initialValue,
}: {
  productId: string;
  initialValue: boolean;
}) {
  const router = useRouter();
  const t = useT();
  const [available, setAvailable] = useState(initialValue);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onToggle() {
    const next = !available;
    setError(null);
    setAvailable(next);

    startTransition(async () => {
      const result = await toggleProductAvailabilityAction(productId, next);

      if (!result.success) {
        setAvailable(!next);
        setError(result.message ?? t("availabilityToggle.failed"));
        return;
      }

      router.refresh();
    });
  }

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        disabled={isPending}
        aria-pressed={available}
        className={
          available
            ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-100 disabled:opacity-60"
            : "inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream-100 px-2.5 py-1 text-[11px] font-semibold text-ink-soft transition hover:bg-cream-200 disabled:opacity-60"
        }
        title={
          available
            ? t("availabilityToggle.markOut")
            : t("availabilityToggle.markIn")
        }
      >
        {isPending ? (
          <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
        ) : available ? (
          <Check className="h-3 w-3" aria-hidden="true" />
        ) : (
          <X className="h-3 w-3" aria-hidden="true" />
        )}
        {available ? t("common.inStock") : t("common.outOfStock")}
      </button>
      {error ? (
        <p className="mt-1 max-w-40 text-[10px] text-red-700">{error}</p>
      ) : null}
    </div>
  );
}
