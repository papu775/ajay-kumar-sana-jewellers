"use client";

import confetti from "canvas-confetti";
import { Heart } from "lucide-react";

import { useT } from "@/lib/i18n/client";
import type { ShortlistItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useShortlistStore } from "@/store/useShortlistStore";

type AddToShortlistButtonProps = {
  item: ShortlistItem;
  variant?: "icon" | "full";
  className?: string;
};

export function AddToShortlistButton({
  item,
  variant = "icon",
  className,
}: AddToShortlistButtonProps) {
  const t = useT();
  const items = useShortlistStore((state) => state.items);
  const hasHydrated = useShortlistStore((state) => state.hasHydrated);
  const toggleItem = useShortlistStore((state) => state.toggleItem);
  const isSaved =
    hasHydrated && items.some((existing) => existing.id === item.id);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isSaved) {
      // Fire subtle gold sparkle confetti
      try {
        confetti({
          particleCount: 28,
          spread: 55,
          origin: {
            x: e.clientX / window.innerWidth,
            y: e.clientY / window.innerHeight,
          },
          colors: ["#eeca63", "#d9b13c", "#bd922a", "#f8e18e", "#6d0b17"],
          ticks: 200,
          gravity: 1.2,
          scalar: 0.8,
        });
      } catch {
        // graceful fallback if canvas is unavailable
      }
    }
    toggleItem(item);
  };

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isSaved}
        className={cn(
          "btn",
          isSaved
            ? "border border-maroon-800 bg-maroon-800 text-cream-50 hover:bg-maroon-900"
            : "border border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500/50 hover:bg-cream-100",
          className,
        )}
      >
        <Heart
          className={cn("h-4 w-4", isSaved && "fill-gold-300 text-gold-300")}
          aria-hidden="true"
        />
        {isSaved ? t("shortlist.saved") : t("shortlist.addFull")}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? t("shortlist.removeSavedAria", { name: item.title })
          : t("shortlist.addAria", { name: item.title })
      }
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full border bg-cream-50/95 shadow-sm backdrop-blur transition hover:scale-105 active:scale-95",
        isSaved
          ? "border-maroon-700 bg-maroon-700 text-gold-300"
          : "border-gold-500/30 text-maroon-900 hover:border-gold-500 hover:text-maroon-700",
        className,
      )}
    >
      <Heart
        className={cn("h-[18px] w-[18px]", isSaved && "fill-gold-300")}
        aria-hidden="true"
      />
    </button>
  );
}
