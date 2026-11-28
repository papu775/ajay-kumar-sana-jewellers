import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { HOME_CATEGORY_SLUGS } from "@/lib/constants";
import type { CategoryShowcase } from "@/lib/data/public";
import {
  categoryLabel,
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";

export function CategoryGrid({
  categories,
  locale,
}: {
  categories: CategoryShowcase[];
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  const ordered = HOME_CATEGORY_SLUGS.map((slug) =>
    categories.find((category) => category.slug === slug),
  ).filter((category): category is CategoryShowcase => Boolean(category));

  const extras = categories.filter(
    (category) =>
      !HOME_CATEGORY_SLUGS.includes(
        category.slug as (typeof HOME_CATEGORY_SLUGS)[number],
      ) &&
      !["bridal", "puja"].includes(category.slug),
  );

  const display = [...ordered, ...extras].slice(0, 6);

  return (
    <section className="bg-cream-motif py-12 sm:py-14">
      <div className="container-lux">
        <SectionHeading
          title={t("categoryGrid.title")}
          subtitle={t("categoryGrid.subtitle")}
        />

        {display.length === 0 ? (
          <p className="rounded-2xl border border-gold-500/25 bg-cream-50 p-8 text-center text-sm text-ink-soft">
            {t("categoryGrid.empty")}
          </p>
        ) : (
          <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {display.map((category) => {
              const label = categoryLabel(category, locale);

              return (
                <Link
                  key={category.id}
                  href={`/products?category=${category.slug}`}
                  className="gold-inner-frame group min-w-0 overflow-hidden rounded-2xl border border-gold-500/40 bg-maroon-950 shadow-[0_18px_42px_-26px_rgba(38,4,9,0.75)] transition duration-300 hover:-translate-y-1 hover:border-gold-300/70 hover:shadow-lux"
                >
                    <div className="relative aspect-[5/4] overflow-hidden">
                      <Image
                        src={category.image_url}
                        alt={label}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                        className="object-cover transition duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/65 via-maroon-950/10 to-transparent" />
                      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/60 to-transparent" />
                    </div>

                  <div className="flex min-w-0 items-center justify-between gap-1.5 border-t border-gold-500/35 bg-gradient-to-r from-maroon-800 via-maroon-900 to-maroon-950 px-2.5 py-2.5 sm:px-3">
                    <span className="min-w-0 truncate whitespace-nowrap font-display text-xs font-bold tracking-wide text-cream-50 sm:text-sm">
                      {label}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 text-maroon-950 shadow-sm transition group-hover:from-gold-200 group-hover:to-gold-400">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <div className="mt-6 text-center">
          <Link href="/products" className="link-underline text-sm font-semibold">
            {t("categoryGrid.viewAll")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
