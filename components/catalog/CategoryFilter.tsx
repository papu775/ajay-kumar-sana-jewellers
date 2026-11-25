import Link from "next/link";
import { Feather, Sparkles } from "lucide-react";

import {
  categoryLabel,
  formatNumber,
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

type CategoryFilterProps = {
  categories: Category[];
  locale: Locale;
  activeSlug?: string;
  query?: string;
  sort?: string;
  featured?: boolean;
  daily?: boolean;
};

type FilterTarget = {
  category?: string | null;
  featured?: boolean;
  daily?: boolean;
};

export function CategoryFilter({
  categories,
  locale,
  activeSlug,
  query,
  sort,
  featured,
  daily,
}: CategoryFilterProps) {
  const t = (key: Parameters<typeof translate>[1], params?: Record<string, string | number>) =>
    translate(locale, key, params);

  function buildHref(target: FilterTarget = {}) {
    const category =
      target.category === undefined ? activeSlug : target.category;
    const nextFeatured =
      target.featured === undefined ? featured : target.featured;
    const nextDaily = target.daily === undefined ? daily : target.daily;
    const params = new URLSearchParams();

    if (category) params.set("category", category);
    if (query) params.set("q", query);
    if (sort && sort !== "new") params.set("sort", sort);
    if (nextFeatured) params.set("featured", "1");
    if (nextDaily) params.set("daily", "1");

    const search = params.toString();
    return search ? `/products?${search}` : "/products";
  }

  return (
    <div className="min-w-0 max-w-full space-y-3">
      <div className="scrollbar-hide -mx-1 flex max-w-full gap-2 overflow-x-auto overscroll-x-contain px-1 pb-1">
        <Link
          href={buildHref({ category: null, featured: false, daily: false })}
          aria-current={
            !activeSlug && !featured && !daily ? "page" : undefined
          }
          className={cn(
            "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
            !activeSlug && !featured && !daily
              ? "border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
              : "border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500/50 hover:bg-cream-100",
          )}
        >
          {t("products.all")}
        </Link>

        <Link
          href={buildHref({ featured: !featured })}
          aria-current={featured ? "page" : undefined}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
            featured
              ? "border-gold-500 bg-gold-500 text-maroon-950 shadow-sm"
              : "border-gold-500/35 bg-cream-50 text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
          )}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {t("products.featured")}
        </Link>

        <Link
          href={buildHref({ daily: !daily })}
          aria-current={daily ? "page" : undefined}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
            daily
              ? "border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
              : "border-gold-500/35 bg-cream-50 text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
          )}
        >
          <Feather className="h-3.5 w-3.5" aria-hidden="true" />
          {t("products.daily")}
        </Link>

        {categories.map((category) => (
          <Link
            key={category.id}
            href={buildHref({ category: category.slug })}
            aria-current={activeSlug === category.slug ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
              activeSlug === category.slug
                ? "border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                : "border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500/50 hover:bg-cream-100",
            )}
          >
            {categoryLabel(category, locale)}
          </Link>
        ))}
      </div>

      <p className="text-[11px] text-ink-soft">
        {categories.length > 0 ? (
          <>
            {t("products.categoryCount", {
              count: formatNumber(categories.length, locale),
            })}
          </>
        ) : (
          t("products.categoryFilterHint")
        )}
      </p>
    </div>
  );
}
