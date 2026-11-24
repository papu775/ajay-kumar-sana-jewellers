"use client";

import { CalendarCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { useShortlistStore } from "@/store/useShortlistStore";

export function BookingListButton({ className }: { className?: string }) {
  const items = useShortlistStore((state) => state.items);
  const hasHydrated = useShortlistStore((state) => state.hasHydrated);
  const openDrawer = useShortlistStore((state) => state.openDrawer);
  const count = hasHydrated ? items.length : 0;

  return (
    <button
      type="button"
      onClick={openDrawer}
      className={cn(
        "group relative inline-flex items-center gap-2 rounded-full border border-maroon-900/10 bg-white/70 px-3 py-2 text-xs font-semibold text-maroon-900 transition hover:border-gold-500/40 hover:bg-cream-100",
        className,
      )}
      aria-label={`বুকিং লিস্ট (${count}টি গয়না)`}
    >
      <CalendarCheck
        className="h-4 w-4 text-maroon-800 transition group-hover:scale-110"
        aria-hidden="true"
      />
      <span>বুকিং লিস্ট</span>
      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-maroon-800 px-1 text-[10px] font-bold text-gold-300">
        {count > 9 ? "৯+" : count}
      </span>
    </button>
  );
}
