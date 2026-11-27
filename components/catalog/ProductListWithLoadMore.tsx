"use client";

import { useState } from "react";
import { ChevronDown, Loader2, Sparkles } from "lucide-react";

import { ProductCard } from "@/components/catalog/ProductCard";
import { formatNumber, type Locale } from "@/lib/i18n/dictionary";
import type { ProductWithCategory } from "@/lib/types";

const INITIAL_BATCH = 8;
const BATCH_STEP = 8;

export function ProductListWithLoadMore({
  products,
  locale,
}: {
  products: ProductWithCategory[];
  locale: Locale;
}) {
  const [displayedCount, setDisplayedCount] = useState(INITIAL_BATCH);
  const [isLoading, setIsLoading] = useState(false);

  const isBn = locale === "bn";
  const total = products.length;
  const visibleProducts = products.slice(0, displayedCount);
  const hasMore = displayedCount < total;
  const currentCount = Math.min(displayedCount, total);

  function handleLoadMore() {
    setIsLoading(true);
    // Short micro-delay for smooth tactile feedback
    setTimeout(() => {
      setDisplayedCount((prev) => prev + BATCH_STEP);
      setIsLoading(false);
    }, 250);
  }

  return (
    <div className="space-y-6">
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {visibleProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            locale={locale}
            priority={index < 4}
          />
        ))}
      </div>

      {hasMore ? (
        <div className="flex flex-col items-center justify-center gap-3 pt-4 pb-2">
          {/* Progress Indicator */}
          <div className="flex flex-col items-center gap-1.5 text-xs text-ink-soft">
            <span>
              {isBn ? (
                <>
                  মোট{" "}
                  <span className="font-bold text-maroon-900">
                    {formatNumber(total, locale)}
                  </span>{" "}
                  টির মধ্যে{" "}
                  <span className="font-bold text-maroon-900">
                    {formatNumber(currentCount, locale)}
                  </span>{" "}
                  টি গয়না দেখা হচ্ছে
                </>
              ) : (
                <>
                  Showing{" "}
                  <span className="font-bold text-maroon-900">
                    {formatNumber(currentCount, locale)}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-maroon-900">
                    {formatNumber(total, locale)}
                  </span>{" "}
                  products
                </>
              )}
            </span>
            <div className="h-1.5 w-44 overflow-hidden rounded-full bg-cream-200">
              <div
                className="h-full bg-gradient-to-r from-gold-500 to-gold-600 transition-all duration-300"
                style={{
                  width: `${Math.round((currentCount / total) * 100)}%`,
                }}
              />
            </div>
          </div>

          {/* Load More Button */}
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={isLoading}
            className="group relative inline-flex items-center gap-2 rounded-full border border-gold-500/50 bg-gradient-to-r from-cream-100 via-white to-cream-100 px-7 py-3 text-sm font-bold text-maroon-900 shadow-md transition hover:border-gold-500 hover:bg-gold-500 hover:text-maroon-950 active:scale-95 disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin text-gold-600" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gold-600 transition group-hover:translate-y-0.5 group-hover:text-maroon-950" aria-hidden="true" />
            )}
            <span>
              {isBn ? "আরও গয়না দেখুন" : "Load More Jewellery"}
            </span>
            <span className="rounded-full bg-gold-500/20 px-2 py-0.5 text-xs font-semibold text-maroon-900 group-hover:bg-maroon-900 group-hover:text-gold-300">
              +{formatNumber(Math.min(BATCH_STEP, total - displayedCount), locale)}
            </span>
          </button>
        </div>
      ) : total > INITIAL_BATCH ? (
        <div className="flex flex-col items-center justify-center gap-1.5 py-6 text-center text-xs text-ink-soft">
          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-gold-500/40" />
            <span className="inline-flex items-center gap-1 font-semibold text-gold-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {isBn ? "সকল গয়না দেখানো হয়েছে" : "All jewellery displayed"}
            </span>
            <span className="h-px w-8 bg-gold-500/40" />
          </div>
          <p className="text-[11px] text-ink-soft/80">
            {isBn
              ? `মোট ${formatNumber(total, locale)} টি ডিজাইন দেখা শেষ হয়েছে`
              : `You have viewed all ${total} designs`}
          </p>
        </div>
      ) : null}
    </div>
  );
}
