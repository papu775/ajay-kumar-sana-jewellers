import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import {
  localizeStoreText,
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";
import type { StoreSettings } from "@/lib/types";

export function OfferRibbon({
  settings,
  locale,
}: {
  settings: StoreSettings;
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <section id="offer" className="scroll-mt-32 bg-cream-50 py-8 sm:py-10">
      <div className="container-lux min-w-0">
        <div className="relative min-w-0 overflow-hidden rounded-2xl border border-gold-500/35 bg-maroon-radial px-4 py-6 text-cream-50 shadow-lux sm:px-8 sm:py-7">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold-500/20" />
          <div className="absolute -bottom-16 right-16 h-48 w-48 rounded-full border border-gold-500/10" />
          <div className="relative flex min-w-0 flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/35 bg-gold-500/10 text-gold-300">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-400">
                  {t("offer.badge")}
                </p>
                <p className="mt-1 max-w-2xl break-words font-display text-lg font-bold leading-snug text-gold-300 sm:text-xl">
                  {settings.offerText
                    ? localizeStoreText(settings.offerText, locale)
                    : t("offer.fallback")}
                </p>
                <p className="mt-1 break-words text-xs text-cream-200/70">
                  {t("offer.subtitle")}
                </p>
              </div>
            </div>

            <Link
              href="/products?sort=new"
              className="btn-gold w-full shrink-0 sm:w-auto"
            >
              {t("offer.cta")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
