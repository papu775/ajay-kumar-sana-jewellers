"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Languages } from "lucide-react";

import { useLocale, useT } from "@/lib/i18n/client";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";

const LOCALE_OPTIONS: Array<{ value: Locale; short: string }> = [
  { value: "bn", short: "বাংলা" },
  { value: "en", short: "English" },
];

function persistLocalePreference(next: Locale) {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;

  try {
    window.localStorage.setItem(LOCALE_COOKIE, next);
  } catch {
    // Private browsing or disabled storage: the cookie still persists it.
  }
}

export function LanguageSwitcher({
  variant = "light",
  className,
  showLabel = true,
}: {
  variant?: "light" | "dark";
  className?: string;
  showLabel?: boolean;
}) {
  const { locale } = useLocale();
  const t = useT();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function choose(next: Locale) {
    if (next === locale) return;

    persistLocalePreference(next);
    startTransition(() => router.refresh());
  }

  return (
    <div
      role="group"
      aria-label={t("language.switchTo")}
      className={cn(
        "inline-flex max-w-full shrink-0 items-center gap-1 whitespace-nowrap rounded-full border p-0.5",
        variant === "dark"
          ? "border-gold-500/35 bg-maroon-950/40"
          : "border-maroon-900/15 bg-white/80",
        className,
      )}
    >
      {showLabel ? (
        <Languages
          className={cn(
            "ml-1.5 h-3.5 w-3.5 shrink-0",
            variant === "dark" ? "text-gold-400" : "text-maroon-800/70",
          )}
          aria-hidden="true"
        />
      ) : null}

      {LOCALE_OPTIONS.map((option) => {
        const active = locale === option.value;

        return (
          <button
            key={option.value}
            type="button"
            lang={option.value === "bn" ? "bn" : "en"}
            onClick={() => choose(option.value)}
            disabled={isPending && !active}
            aria-pressed={active}
            className={cn(
              "min-h-8 shrink-0 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-semibold leading-none transition sm:px-2.5 sm:text-[11px]",
              active
                ? variant === "dark"
                  ? "bg-gold-500 text-maroon-950"
                  : "bg-maroon-900 text-gold-300"
                : variant === "dark"
                  ? "text-cream-100/75 hover:text-gold-300"
                  : "text-maroon-900/75 hover:text-maroon-900",
              isPending && !active && "opacity-60",
            )}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
