import Link from "next/link";
import { Sparkles } from "lucide-react";

import type { Category } from "@/lib/types";
import { cn, toBengaliDigits } from "@/lib/utils";

type CategoryFilterProps = {
  categories: Category[];
  activeSlug?: string;
  query?: string;
  sort?: string;
  featured?: boolean;
};

export function CategoryFilter({
  categories,
  activeSlug,
  query,
  sort,
  featured,
}: CategoryFilterProps) {
  function buildHref(nextCategory?: string, nextFeatured = featured) {
    const params = new URLSearchParams();

    if (nextCategory) params.set("category", nextCategory);
    if (query) params.set("q", query);
    if (sort && sort !== "new") params.set("sort", sort);
    if (nextFeatured) params.set("featured", "1");

    const search = params.toString();
    return search ? `/products?${search}` : "/products";
  }

  return (
    <div className="space-y-3">
      <div className="scrollbar-hide -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        <Link
          href={buildHref(undefined)}
          aria-current={!activeSlug && !featured ? "page" : undefined}
          className={cn(
            "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
            !activeSlug && !featured
              ? "border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
              : "border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500/50 hover:bg-cream-100",
          )}
        >
          সব গয়না
        </Link>

        <Link
          href={buildHref(undefined, !featured)}
          aria-current={featured ? "page" : undefined}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
            featured
              ? "border-gold-500 bg-gold-500 text-maroon-950 shadow-sm"
              : "border-gold-500/35 bg-cream-50 text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
          )}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          বিশেষ গয়না
        </Link>

        {categories.map((category) => (
          <Link
            key={category.id}
            href={buildHref(category.slug)}
            aria-current={activeSlug === category.slug ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm",
              activeSlug === category.slug
                ? "border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                : "border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500/50 hover:bg-cream-100",
            )}
          >
            {category.name}
          </Link>
        ))}
      </div>

      {categories.length > 0 ? (
        <p className="text-[11px] text-ink-soft">
          {toBengaliDigits(categories.length)}টি ক্যাটাগরি • গয়নার ধরন অনুযায়ী
          ফিল্টার করুন
        </p>
      ) : null}
    </div>
  );
}
