import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgePercent, Sparkles } from "lucide-react";

import {
  localizeStoreText,
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";
import { skipImageOptimization } from "@/lib/image";
import type { Offer, StoreSettings } from "@/lib/types";

function localizeOffer(offer: Offer, locale: Locale) {
  return {
    title:
      locale === "en"
        ? offer.titleEn?.trim() || offer.titleBn
        : offer.titleBn,
    description:
      locale === "en"
        ? offer.descriptionEn?.trim() || offer.descriptionBn
        : offer.descriptionBn,
  };
}

export function OfferRibbon({
  settings,
  offers,
  locale,
}: {
  settings: StoreSettings;
  offers: Offer[];
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  const activeOffers = offers.filter((offer) => offer.isActive);

  // No admin offers yet: fall back to the settings offer text.
  if (activeOffers.length === 0) {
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

  return (
    <section id="offer" className="scroll-mt-32 bg-cream-50 py-8 sm:py-10">
      <div className="container-lux min-w-0 space-y-3">
        <div className="flex items-center gap-2">
          <BadgePercent className="h-4 w-4 text-gold-600" aria-hidden="true" />
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-700">
            {t("offer.badge")}
          </p>
        </div>

        <div
          className={
            activeOffers.length === 1
              ? "grid gap-3"
              : "grid gap-3 md:grid-cols-2"
          }
        >
          {activeOffers.map((offer) => {
            const { title, description } = localizeOffer(offer, locale);
            const href = offer.href?.trim() || "/products?sort=new";

            return (
              <article
                key={offer.id}
                className="relative min-w-0 overflow-hidden rounded-2xl border border-gold-500/35 bg-maroon-radial shadow-lux"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold-500/15" />

                <div
                  className={
                    offer.imageUrl
                      ? "relative grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_180px]"
                      : "relative"
                  }
                >
                  <div className="relative min-w-0 px-4 py-5 text-cream-50 sm:px-6 sm:py-6">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/35 bg-gold-500/10 text-gold-300">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="break-words font-display text-lg font-bold leading-snug text-gold-300 sm:text-xl">
                          {title}
                        </h3>
                        {description ? (
                          <p className="mt-1.5 break-words text-xs leading-6 text-cream-200/80">
                            {description}
                          </p>
                        ) : null}
                        <Link
                          href={href}
                          className="btn-gold mt-3 inline-flex w-full sm:w-auto"
                        >
                          {t("offer.cta")}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {offer.imageUrl ? (
                    <div className="relative h-40 w-full sm:h-full sm:min-h-44">
                      <Image
                        src={offer.imageUrl}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 180px"
                        className="object-cover"
                        unoptimized={skipImageOptimization(offer.imageUrl)}
                      />
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
