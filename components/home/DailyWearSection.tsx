import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Feather,
  Sparkles,
} from "lucide-react";

import { ProductCard } from "@/components/catalog/ProductCard";
import {
  formatNumber,
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";
import type { ProductWithCategory } from "@/lib/types";

export function DailyWearSection({
  products,
  locale,
}: {
  products: ProductWithCategory[];
  locale: Locale;
}) {
  const t = (
    key: Parameters<typeof translate>[1],
    values?: Record<string, string | number>,
  ) => translate(locale, key, values);
  const display = products.slice(0, 4);

  return (
    <section className="bg-cream-50 py-12 sm:py-14">
      <div className="container-lux">
        <div className="grid min-w-0 gap-4 lg:grid-cols-[310px_1fr] lg:gap-6">
          <aside className="relative min-w-0 overflow-hidden rounded-2xl border border-gold-500/35 bg-maroon-radial p-5 text-cream-50 shadow-lux sm:p-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-gold-500/15"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 rounded-full border border-gold-500/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-gold-500/5 blur-2xl"
            />

            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-300">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {t("daily.newFilter")}
            </span>

            <span className="mt-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/35 bg-maroon-950/60 text-gold-300">
              <Feather className="h-6 w-6" aria-hidden="true" />
            </span>

            <h2 className="mt-4 font-display text-2xl font-bold text-gold-300 sm:text-3xl">
              {t("daily.title")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-cream-100/85">
              {t("daily.description")}
            </p>

            <ul className="mt-4 space-y-2 text-xs text-cream-100/80">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400"
                  aria-hidden="true"
                />
                {t("daily.point1")}
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400"
                  aria-hidden="true"
                />
                {t("daily.point2")}
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400"
                  aria-hidden="true"
                />
                {t("daily.point3")}
              </li>
            </ul>

            <Link
              href="/products?daily=1"
              className="btn-gold mt-5 w-full"
            >
              {t("daily.cta")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <p className="mt-3 text-center text-[10px] text-cream-100/60">
              {t("daily.available", {
                count: formatNumber(products.length, locale),
              })}
            </p>
          </aside>

          <div className="flex min-w-0 flex-col">
            <div className="flex min-w-0 flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
                  Daily Wear
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-maroon-900 sm:text-2xl">
                  {t("daily.sectionTitle")}
                </h3>
                <p className="mt-1 text-xs leading-5 text-ink-soft">
                  {t("daily.sectionSubtitle")}
                </p>
              </div>
              <Link
                href="/products?daily=1"
                className="link-underline text-sm font-semibold"
              >
                {t("daily.viewAll")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {display.length === 0 ? (
              <div className="mt-4 flex flex-1 items-center justify-center rounded-2xl border border-gold-500/25 bg-cream-100 p-8 text-center text-sm text-ink-soft">
                {t("daily.empty")}
              </div>
            ) : (
              <div className="mt-4 grid min-w-0 flex-1 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {display.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    locale={locale}
                    priority={index < 4}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
