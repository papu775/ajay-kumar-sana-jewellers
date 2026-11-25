"use client";

import { Heart } from "lucide-react";

import { useLocale, useT } from "@/lib/i18n/client";
import { formatNumber } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";
import { useShortlistStore } from "@/store/useShortlistStore";

type ShortlistButtonProps = {
  className?: string;
  variant?: "icon" | "labelled";
  label?: string;
};

export function ShortlistButton({
  className,
  variant = "icon",
  label,
}: ShortlistButtonProps) {
  const t = useT();
  const locale = useLocale().locale;
  const items = useShortlistStore((state) => state.items);
  const hasHydrated = useShortlistStore((state) => state.hasHydrated);
  const openDrawer = useShortlistStore((state) => state.openDrawer);
  const count = hasHydrated ? items.length : 0;
  const resolvedLabel = label ?? t("shortlist.favorite");

  return (
    <button
      type="button"
      onClick={openDrawer}
      className={cn(
        "group relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-maroon-900 transition active:scale-95",
        variant === "icon" &&
          "h-11 w-11 rounded-full border border-maroon-900/15 bg-white/70 hover:border-gold-500/50 hover:bg-cream-100",
        variant === "labelled" &&
          "min-h-11 rounded-full border border-maroon-900/10 bg-white/70 px-3.5 py-2 text-xs font-semibold hover:border-gold-500/40 hover:bg-cream-100",
        className,
      )}
      aria-label={t("shortlist.countAria", {
        label: resolvedLabel,
        count: formatNumber(count, locale),
      })}
    >
      <span className="relative shrink-0">
        <Heart
          className={cn(
            "h-5 w-5 transition group-hover:scale-110",
            count > 0 && "fill-maroon-700 text-maroon-700",
          )}
          aria-hidden="true"
        />
        {count > 0 ? (
          <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-maroon-800 px-1 text-[10px] font-bold text-gold-300 ring-2 ring-cream-50">
            {count > 9 ? formatNumber("9+", locale) : formatNumber(count, locale)}
          </span>
        ) : null}
      </span>
      {variant === "labelled" ? <span className="whitespace-nowrap">{resolvedLabel}</span> : null}
    </button>
  );
}
