import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight, Feather, Gem, SearchX } from "lucide-react";

import { CategoryFilter } from "@/components/catalog/CategoryFilter";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductGridSkeleton } from "@/components/catalog/ProductGridSkeleton";
import { SortSelect } from "@/components/catalog/SortSelect";
import {
  getActiveCategories,
  getProducts,
  getStoreSettings,
} from "@/lib/data/public";
import {
  categoryLabel,
  formatNumber,
  translate,
} from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getBreadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { getPhoneticMatch, expandSearchQuery } from "@/lib/phonetic";
import { getSiteUrl } from "@/lib/supabase/env";
import { truncate } from "@/lib/utils";

type ProductsSearchParams = Promise<{
  [key: string]: string | string[] | undefined;
}>;

function readParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams?: ProductsSearchParams;
}): Promise<Metadata> {
  const params = searchParams ? await searchParams : {};
  const [locale, settings, categories] = await Promise.all([
    getLocale(),
    getStoreSettings(),
    getActiveCategories(),
  ]);

  const siteUrl = getSiteUrl();
  const isBn = locale === "bn";
  const query = readParam(params.q)?.trim() ?? "";
  const categorySlug = readParam(params.category)?.trim() ?? "";
  const daily = readParam(params.daily) === "1";
  const featured = readParam(params.featured) === "1";

  const activeCategory = categorySlug
    ? categories.find((category) => category.slug === categorySlug)
    : undefined;

  let title = translate(locale, "products.title");
  let description = `${translate(locale, "products.description")} — ${settings.storeName}, রাজবলহাট, হুগলি। ১০০% হলমার্ক সোনা ও জিরো-পেমেন্ট হোয়াটসঅ্যাপ ইনকোয়ারি।`;

  if (activeCategory) {
    const catName = categoryLabel(activeCategory, locale);
    title = isBn
      ? `${catName} কালেকশন | ${settings.storeName}`
      : `${catName} Collection | ${settings.storeName}`;
    description = isBn
      ? `${settings.storeName}-এর চমৎকার ${catName} কালেকশন। ১০০% হলমার্ক সোনা, নিখুঁত ফিনিশিং এবং সরাসরি WhatsApp-এ জিরো-পেমেন্ট বুকিং সুবিধা। রাজবলহাট, হুগলি।`
      : `Explore authentic ${catName} designs at ${settings.storeName}. 100% hallmark certified gold with zero-payment WhatsApp inquiry. Rajbalhat, Hooghly.`;
  } else if (daily) {
    title = isBn
      ? `হালকা ওজনের নিত্যদিনের গয়না | ${settings.storeName}`
      : `Daily Wear Lightweight Jewellery | ${settings.storeName}`;
    description = isBn
      ? `প্রতিদিনের ব্যবহারের জন্য টেকসই ও হালকা ওজনের সোনার গয়না। ১০০% হলমার্ক সোনা ও জিরো-পেমেন্ট হোয়াটসঅ্যাপ ইনকোয়ারি।`
      : `Comfortable lightweight hallmark gold jewellery for daily use with zero-payment WhatsApp inquiry.`;
  } else if (featured) {
    title = isBn
      ? `বিশেষ গয়নার সংগ্রহ | ${settings.storeName}`
      : `Featured Jewellery Collection | ${settings.storeName}`;
  } else if (query) {
    title = isBn
      ? `"${query}" এর গয়না অনুসন্ধান | ${settings.storeName}`
      : `Search: "${query}" | ${settings.storeName}`;
  }

  const canonicalPath = categorySlug
    ? `/products?category=${encodeURIComponent(categorySlug)}`
    : "/products";

  return {
    title,
    description: truncate(description, 160),
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${title} | ${settings.storeName}`,
      description: truncate(description, 160),
      url: `${siteUrl}${canonicalPath}`,
      siteName: settings.storeName,
      locale: isBn ? "bn_IN" : "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: truncate(description, 160),
    },
  };
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: ProductsSearchParams;
}) {
  return (
    <div className="bg-cream-50">
      <ProductsHeader />
      <div className="container-lux py-8 sm:py-10">
        <Suspense fallback={<CatalogLoading />}>
          <CatalogResults searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function ProductsHeader() {
  const locale = await getLocale();
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const siteUrl = getSiteUrl();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t("products.breadcrumbHome"), url: siteUrl },
    { name: t("products.breadcrumbCurrent"), url: `${siteUrl}/products` },
  ]);

  return (
    <div className="border-b border-gold-500/20 bg-cream-motif">
      <JsonLd data={breadcrumbJsonLd} />
      <div className="container-lux py-8 sm:py-10">
        <nav
          aria-label={t("common.breadcrumbAria")}
          className="mb-3 flex min-w-0 flex-wrap items-center gap-1.5 text-[11px] text-ink-soft"
        >
          <Link href="/" className="transition hover:text-maroon-800">
            {t("products.breadcrumbHome")}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="font-semibold text-maroon-900">
            {t("products.breadcrumbCurrent")}
          </span>
        </nav>

        <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <Gem className="h-5 w-5 text-gold-600" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
                {t("products.eyebrow")}
              </span>
            </div>
            <h1 className="break-words font-display text-2xl font-bold tracking-tight text-maroon-900 sm:text-4xl">
              {t("products.title")}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-soft">
              {t("products.description")}
            </p>
          </div>
        </div>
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
  const locale = await getLocale();
  const t = (
    key: Parameters<typeof translate>[1],
    values?: Record<string, string | number>,
  ) => translate(locale, key, values);
  const query = readParam(params.q)?.trim() ?? "";
  const categorySlug = readParam(params.category)?.trim() ?? "";
  const sort = readParam(params.sort) === "featured" ? "featured" : "new";
  const featured = readParam(params.featured) === "1";
  const daily = readParam(params.daily) === "1";

  const categories = await getActiveCategories();
  const activeCategory = categorySlug
    ? categories.find((category) => category.slug === categorySlug)
    : undefined;

  const phonetic = getPhoneticMatch(query, locale);
  const queries = expandSearchQuery(query, locale);

  const products = await getProducts({
    categoryId: activeCategory?.id ?? null,
    query,
    queries,
    sort,
    featured,
    dailyWear: daily,
    limit: 100,
  });

  const hasFilters = Boolean(query || categorySlug || featured || daily);
  const narrowedDaily = daily && Boolean(query || categorySlug || featured);
  const resultLabel = daily
    ? t("products.resultCountDaily", {
        count: formatNumber(products.length, locale),
      })
    : t("products.resultCount", {
        count: formatNumber(products.length, locale),
      });

  return (
    <div className="min-w-0 space-y-5">
      <div className="flex min-w-0 flex-col gap-4 rounded-2xl border border-gold-500/20 bg-cream-50 p-3 shadow-[0_16px_40px_-34px_rgba(74,4,4,0.5)] sm:p-4">
        <CategoryFilter
          categories={categories}
          locale={locale}
          activeSlug={activeCategory?.slug}
          query={query}
          sort={sort}
          featured={featured}
          daily={daily}
        />

        {daily ? (
          <p className="flex items-start gap-2 rounded-xl border border-gold-500/25 bg-gold-500/8 px-3 py-2.5 text-[11px] leading-5 text-maroon-800">
            <Feather
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700"
              aria-hidden="true"
            />
            {t("products.dailyInfo")}
          </p>
        ) : null}

        {phonetic?.bengali ? (
          <p className="flex flex-wrap items-center gap-2 rounded-xl border border-gold-500/25 bg-cream-100/70 px-3 py-2.5 text-[11px] leading-5 text-maroon-900">
            <span className="font-semibold text-gold-700">
              {t("products.phoneticPrefix")}:
            </span>
            <span>
              {t("products.phoneticHint", {
                query: phonetic.original,
                bengali: phonetic.bengali,
              })}
            </span>
            <Link
              href={`/products?q=${encodeURIComponent(phonetic.bengali)}`}
              className="font-semibold text-maroon-800 underline decoration-gold-500/50 underline-offset-4 transition hover:text-maroon-700"
            >
              {t("products.phoneticAction", { bengali: phonetic.bengali })}
            </Link>
          </p>
        ) : null}

        <div className="flex min-w-0 flex-col justify-between gap-3 border-t border-gold-500/15 pt-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-ink-soft">
            <span className="font-semibold text-maroon-900">{resultLabel}</span>
            {query ? (
              <span className="rounded-full bg-cream-200/70 px-2.5 py-1">
                {t("products.searchChip", { query })}
              </span>
            ) : null}
            {activeCategory ? (
              <span className="rounded-full bg-cream-200/70 px-2.5 py-1">
                {categoryLabel(activeCategory, locale)}
              </span>
            ) : null}
            {featured ? (
              <span className="rounded-full bg-gold-500/15 px-2.5 py-1 text-gold-700">
                {t("products.featuredChip")}
              </span>
            ) : null}
            {daily ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/15 px-2.5 py-1 text-gold-700">
                <Feather className="h-3 w-3" aria-hidden="true" />
                {t("products.dailyChip")}
              </span>
            ) : null}
            {hasFilters ? (
              <Link
                href="/products"
                className="font-semibold text-maroon-800 underline decoration-gold-500/50 underline-offset-4 transition hover:text-maroon-700"
              >
                {t("products.clearFilters")}
              </Link>
            ) : null}
          </div>

          <SortSelect
            value={sort}
            query={query || undefined}
            category={activeCategory?.slug}
            featured={featured}
            daily={daily}
          />
        </div>
      </div>

      {products.length === 0 ? (
        daily ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-gold-500/25 bg-cream-50 px-6 py-16 text-center">
            <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
              <Feather className="h-7 w-7 text-gold-600" aria-hidden="true" />
            </span>
            <h2 className="font-display text-xl font-bold text-maroon-900">
              {t("products.emptyDailyTitle")}
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
              {narrowedDaily
                ? t("products.emptyDailyNarrow")
                : t("products.emptyDailyNone")}
            </p>
            <div className="mt-6 flex w-full flex-col justify-center gap-2 sm:w-auto sm:flex-row">
              {narrowedDaily ? (
                <Link href="/products?daily=1" className="btn-gold">
                  <Feather className="h-4 w-4" aria-hidden="true" />
                  {t("products.showAllDaily")}
                </Link>
              ) : null}
              <Link href="/products" className="btn-maroon">
                {t("products.showAll")}
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-gold-500/25 bg-cream-50 px-6 py-16 text-center">
            <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
              <SearchX className="h-7 w-7 text-gold-600" aria-hidden="true" />
            </span>
            <h2 className="font-display text-xl font-bold text-maroon-900">
              {t("products.emptyTitle")}
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
              {t("products.emptyDescription")}
            </p>
            <Link href="/products" className="btn-maroon mt-6">
              {t("products.showAll")}
            </Link>
          </div>
        )
      ) : (
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {products.map((product, index) => (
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
  );
}

function CatalogLoading() {
  return (
    <div className="min-w-0 space-y-5">
      <div className="rounded-2xl border border-gold-500/20 bg-cream-50 p-4">
        <div className="flex min-w-0 gap-2 overflow-x-hidden">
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
