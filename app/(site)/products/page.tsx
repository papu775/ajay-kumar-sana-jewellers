import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight, Gem, SearchX } from "lucide-react";

import { CategoryFilter } from "@/components/catalog/CategoryFilter";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductGridSkeleton } from "@/components/catalog/ProductGridSkeleton";
import { SortSelect } from "@/components/catalog/SortSelect";
import {
  getActiveCategories,
  getProducts,
} from "@/lib/data/public";
import { toBengaliDigits } from "@/lib/utils";

export const metadata: Metadata = {
  title: "গয়নার সংগ্রহ",
  description:
    "অজয় কুমার সানা জুয়েলার্সের সোনার নেকলেস, বালা, কানের দুল, আংটি, চুড়ি, মঙ্গলসূত্র, বিয়ের গয়না ও পূজা কালেকশন দেখুন।",
  alternates: { canonical: "/products" },
};

type ProductsSearchParams = Promise<{
  [key: string]: string | string[] | undefined;
}>;

function readParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: ProductsSearchParams;
}) {
  return (
    <div className="bg-cream-50">
      <div className="border-b border-gold-500/20 bg-cream-motif">
        <div className="container-lux py-8 sm:py-10">
          <nav
            aria-label="ব্রেডক্রাম্ব"
            className="mb-3 flex items-center gap-1.5 text-[11px] text-ink-soft"
          >
            <Link href="/" className="transition hover:text-maroon-800">
              হোম
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="font-semibold text-maroon-900">গয়নার সংগ্রহ</span>
          </nav>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Gem className="h-5 w-5 text-gold-600" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
                  Ajay Kumar Sana Jewellers
                </span>
              </div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-maroon-900 sm:text-4xl">
                আমাদের গয়নার সংগ্রহ
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-soft">
                হলমার্ক সোনার ঐতিহ্যবাহী ও আধুনিক ডিজাইনের সম্পূর্ণ সংগ্রহ।
                ক্যাটাগরি, নাম বা কোড দিয়ে আপনার পছন্দের গয়না খুঁজে নিন।
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-lux py-8 sm:py-10">
        <Suspense fallback={<CatalogLoading />}>
          <CatalogResults searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function CatalogResults({
  searchParams,
}: {
  searchParams: ProductsSearchParams;
}) {
  const params = await searchParams;
  const query = readParam(params.q)?.trim() ?? "";
  const categorySlug = readParam(params.category)?.trim() ?? "";
  const sort = readParam(params.sort) === "featured" ? "featured" : "new";
  const featured = readParam(params.featured) === "1";

  const categories = await getActiveCategories();
  const activeCategory = categorySlug
    ? categories.find((category) => category.slug === categorySlug)
    : undefined;

  const products = await getProducts({
    categoryId: activeCategory?.id ?? null,
    query,
    sort,
    featured,
    limit: 100,
  });

  const hasFilters = Boolean(query || categorySlug || featured);
  const resultLabel =
    products.length === 1
      ? "১টি গয়না পাওয়া গেছে"
      : `${toBengaliDigits(products.length)}টি গয়না পাওয়া গেছে`;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 rounded-2xl border border-gold-500/20 bg-cream-50 p-3 shadow-[0_16px_40px_-34px_rgba(74,4,4,0.5)] sm:p-4">
        <CategoryFilter
          categories={categories}
          activeSlug={activeCategory?.slug}
          query={query}
          sort={sort}
          featured={featured}
        />

        <div className="flex flex-col justify-between gap-3 border-t border-gold-500/15 pt-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-soft">
            <span className="font-semibold text-maroon-900">{resultLabel}</span>
            {query ? (
              <span className="rounded-full bg-cream-200/70 px-2.5 py-1">
                খোঁজ: “{query}”
              </span>
            ) : null}
            {activeCategory ? (
              <span className="rounded-full bg-cream-200/70 px-2.5 py-1">
                {activeCategory.name}
              </span>
            ) : null}
            {featured ? (
              <span className="rounded-full bg-gold-500/15 px-2.5 py-1 text-gold-700">
                বিশেষ গয়না
              </span>
            ) : null}
            {hasFilters ? (
              <Link
                href="/products"
                className="font-semibold text-maroon-800 underline decoration-gold-500/50 underline-offset-4 transition hover:text-maroon-700"
              >
                ফিল্টার মুছুন
              </Link>
            ) : null}
          </div>

          <SortSelect
            value={sort}
            query={query || undefined}
            category={activeCategory?.slug}
            featured={featured}
          />
        </div>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gold-500/25 bg-cream-50 px-6 py-16 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
            <SearchX className="h-7 w-7 text-gold-600" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-maroon-900">
            কোনো গয়না পাওয়া যায়নি
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            আপনার খোঁজা নাম, কোড বা ক্যাটাগরিতে কোনো গয়না নেই। অন্য কিছু দিয়ে
            খুঁজুন অথবা সম্পূর্ণ সংগ্রহ দেখুন।
          </p>
          <Link href="/products" className="btn-maroon mt-6">
            সম্পূর্ণ সংগ্রহ দেখুন
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CatalogLoading() {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-gold-500/20 bg-cream-50 p-4">
        <div className="flex gap-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-9 w-24 animate-shimmer rounded-full"
            />
          ))}
        </div>
      </div>
      <ProductGridSkeleton count={8} />
    </div>
  );
}
