"use client";

import { CalendarCheck } from "lucide-react";

import { useLocale, useT } from "@/lib/i18n/client";
import { formatNumber } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";
import { useShortlistStore } from "@/store/useShortlistStore";

export function BookingListButton({ className }: { className?: string }) {
  const t = useT();
  const locale = useLocale().locale;
  const items = useShortlistStore((state) => state.items);
  const hasHydrated = useShortlistStore((state) => state.hasHydrated);
  const openDrawer = useShortlistStore((state) => state.openDrawer);
  const count = hasHydrated ? items.length : 0;

  return (
    <button
      type="button"
      onClick={openDrawer}
      className={cn(
        "group relative inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-maroon-900/10 bg-white/70 px-3.5 py-2 text-xs font-semibold text-maroon-900 transition hover:border-gold-500/40 hover:bg-cream-100 active:scale-95",
        className,
      )}
      aria-label={t("shortlist.bookingListAria", {
        count: formatNumber(count, locale),
      })}
    >
      <CalendarCheck
        className="h-4 w-4 text-maroon-800 transition group-hover:scale-110 shrink-0"
        aria-hidden="true"
      />
      <span className="whitespace-nowrap">{t("shortlist.bookingList")}</span>
      <span className="flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-maroon-800 px-1 text-[10px] font-bold text-gold-300">
        {count > 9 ? formatNumber("9+", locale) : formatNumber(count, locale)}
      </span>
    </button>
  );
}
