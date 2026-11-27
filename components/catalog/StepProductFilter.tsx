"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  Check,
  Crown,
  Feather,
  Filter,
  Gem,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Tag,
  X,
} from "lucide-react";

import { categoryLabel, formatNumber, type Locale } from "@/lib/i18n/dictionary";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

type StepProductFilterProps = {
  categories: Category[];
  locale: Locale;
  activeCategorySlug?: string;
  activePrice?: string;
  activeSort?: string;
  featured?: boolean;
  daily?: boolean;
  query?: string;
  totalResults: number;
};

export function StepProductFilter({
  categories,
  locale,
  activeCategorySlug,
  activePrice,
  activeSort = "new",
  featured = false,
  daily = false,
  query = "",
  totalResults,
}: StepProductFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [activeStepTab, setActiveStepTab] = useState<1 | 2 | 3 | 4>(1);

  const isBn = locale === "bn";

  // Check active collection
  const isBridal = activeCategorySlug === "bridal";
  const isPuja = activeCategorySlug === "puja";

  // Count active filters
  let activeFilterCount = 0;
  if (activeCategorySlug && !isBridal && !isPuja) activeFilterCount++;
  if (featured || daily || isBridal || isPuja) activeFilterCount++;
  if (activePrice && activePrice !== "all") activeFilterCount++;
  if (activeSort && activeSort !== "new") activeFilterCount++;
  if (query) activeFilterCount++;

  function buildFilterUrl(params: {
    category?: string | null;
    featured?: boolean | null;
    daily?: boolean | null;
    price?: string | null;
    sort?: string | null;
  }) {
    const sp = new URLSearchParams(searchParams.toString());

    // Category
    if (params.category !== undefined) {
      if (params.category) sp.set("category", params.category);
      else sp.delete("category");
    }

    // Featured
    if (params.featured !== undefined) {
      if (params.featured) sp.set("featured", "1");
      else sp.delete("featured");
    }

    // Daily
    if (params.daily !== undefined) {
      if (params.daily) sp.set("daily", "1");
      else sp.delete("daily");
    }

    // Price
    if (params.price !== undefined) {
      if (params.price && params.price !== "all") sp.set("price", params.price);
      else sp.delete("price");
    }

    // Sort
    if (params.sort !== undefined) {
      if (params.sort && params.sort !== "new") sp.set("sort", params.sort);
      else sp.delete("sort");
    }

    const qs = sp.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  function handleFilterSelect(url: string) {
    router.push(url);
  }

  // Active Category Name
  const activeCategory = categories.find((c) => c.slug === activeCategorySlug);

  return (
    <div className="space-y-4">
      {/* Top summary bar & Mobile Filter Button */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gold-500/25 bg-gradient-to-r from-cream-100/90 via-cream-50 to-cream-100/90 p-3 sm:p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-maroon-900 text-gold-300">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-maroon-900">
                {isBn ? "গয়না ফিল্টার ও পছন্দসমূহ" : "Filter & Refine Jewellery"}
              </h2>
              <p className="text-[11px] text-ink-soft">
                {isBn
                  ? `মোট ${formatNumber(totalResults, locale)} টি গয়না পাওয়া গেছে`
                  : `Found ${totalResults} jewellery items`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeFilterCount > 0 ? (
              <Link
                href="/products"
                className="inline-flex items-center gap-1 rounded-full border border-maroon-900/15 bg-white px-3 py-1 text-xs font-semibold text-maroon-900 transition hover:bg-cream-200"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {isBn ? "সকল ফিল্টার মুছুন" : "Clear All"}
              </Link>
            ) : null}

            {/* Mobile Open Drawer Button */}
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-maroon-900 px-3.5 py-1.5 text-xs font-semibold text-gold-300 shadow-sm transition hover:bg-maroon-800 lg:hidden"
            >
              <Filter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isBn ? "ধাপে ধাপে ফিল্টার" : "Step Filters"}</span>
              {activeFilterCount > 0 ? (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-maroon-950">
                  {activeFilterCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-maroon-900/10 pt-2.5 text-xs">
            <span className="text-[11px] font-bold text-maroon-900">
              {isBn ? "সক্রিয় ফিল্টার:" : "Active:"}
            </span>

            {query ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-maroon-900 border border-gold-500/25">
                <span>&ldquo;{query}&rdquo;</span>
                <Link href={buildFilterUrl({})} className="hover:text-red-700">
                  <X className="h-3 w-3" />
                </Link>
              </span>
            ) : null}

            {activeCategory ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-maroon-900 px-2.5 py-1 text-[11px] font-medium text-gold-300">
                <span>{categoryLabel(activeCategory, locale)}</span>
                <Link
                  href={buildFilterUrl({ category: null })}
                  className="hover:text-white"
                >
                  <X className="h-3 w-3" />
                </Link>
              </span>
            ) : null}

            {featured ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-500 px-2.5 py-1 text-[11px] font-semibold text-maroon-950">
                <Sparkles className="h-3 w-3" />
                <span>{isBn ? "বিশেষ গয়না" : "Featured"}</span>
                <Link
                  href={buildFilterUrl({ featured: false })}
                  className="hover:text-red-900"
                >
                  <X className="h-3 w-3" />
                </Link>
              </span>
            ) : null}

            {daily ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-500 px-2.5 py-1 text-[11px] font-semibold text-maroon-950">
                <Feather className="h-3 w-3" />
                <span>{isBn ? "নিত্যদিনের গয়না" : "Daily Wear"}</span>
                <Link
                  href={buildFilterUrl({ daily: false })}
                  className="hover:text-red-900"
                >
                  <X className="h-3 w-3" />
                </Link>
              </span>
            ) : null}

            {activePrice && activePrice !== "all" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-maroon-900 border border-gold-500/25">
                <Tag className="h-3 w-3 text-gold-600" />
                <span>
                  {activePrice === "under-25k" && (isBn ? "₹২৫,০০০ এর নিচে" : "Under ₹25,000")}
                  {activePrice === "25k-50k" && (isBn ? "₹২৫,০০০ – ₹৫০,০০০" : "₹25,000 – ₹50,000")}
                  {activePrice === "50k-100k" && (isBn ? "₹৫০,০০০ – ₹১,০০,০০০" : "₹50,000 – ₹1,00,000")}
                  {activePrice === "above-100k" && (isBn ? "₹১,০০,০০০ এর উপরে" : "Above ₹1,00,000")}
                </span>
                <Link
                  href={buildFilterUrl({ price: null })}
                  className="hover:text-red-700"
                >
                  <X className="h-3 w-3" />
                </Link>
              </span>
            ) : null}

            {activeSort && activeSort !== "new" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-maroon-900 border border-gold-500/25">
                <span>
                  {activeSort === "featured" && (isBn ? "বিশেষ আগে" : "Featured First")}
                  {activeSort === "price-asc" && (isBn ? "মূল্য: কম থেকে বেশি" : "Price: Low to High")}
                  {activeSort === "price-desc" && (isBn ? "মূল্য: বেশি থেকে কম" : "Price: High to Low")}
                </span>
                <Link
                  href={buildFilterUrl({ sort: "new" })}
                  className="hover:text-red-700"
                >
                  <X className="h-3 w-3" />
                </Link>
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Desktop Step-by-Step Structured Filter Box */}
      <div className="hidden rounded-2xl border border-gold-500/25 bg-white p-4 shadow-sm lg:block">
        {/* Step Navigation Tabs */}
        <div className="grid grid-cols-4 gap-2 border-b border-gold-500/20 pb-3">
          <button
            type="button"
            onClick={() => setActiveStepTab(1)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs transition",
              activeStepTab === 1
                ? "bg-maroon-900 text-gold-300 font-bold shadow-sm"
                : "bg-cream-50 text-maroon-900 hover:bg-cream-100",
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                activeStepTab === 1
                  ? "bg-gold-500 text-maroon-950"
                  : "bg-cream-200 text-maroon-900",
              )}
            >
              ১
            </span>
            <div className="min-w-0">
              <p className="truncate font-bold">
                {isBn ? "গয়নার ধরন" : "Jewellery Type"}
              </p>
              <p className="truncate text-[10px] opacity-75">
                {activeCategory
                  ? categoryLabel(activeCategory, locale)
                  : isBn
                    ? "সকল ক্যাটাগরি"
                    : "All Categories"}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveStepTab(2)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs transition",
              activeStepTab === 2
                ? "bg-maroon-900 text-gold-300 font-bold shadow-sm"
                : "bg-cream-50 text-maroon-900 hover:bg-cream-100",
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                activeStepTab === 2
                  ? "bg-gold-500 text-maroon-950"
                  : "bg-cream-200 text-maroon-900",
              )}
            >
              ২
            </span>
            <div className="min-w-0">
              <p className="truncate font-bold">
                {isBn ? "কালেকশন ও উপলক্ষ" : "Collection"}
              </p>
              <p className="truncate text-[10px] opacity-75">
                {featured
                  ? isBn ? "বিশেষ গয়না" : "Featured"
                  : daily
                    ? isBn ? "নিত্যদিনের গয়না" : "Daily Wear"
                    : isBridal
                      ? isBn ? "বিয়ের গয়না" : "Bridal"
                      : isPuja
                        ? isBn ? "পূজা স্পেশাল" : "Puja"
                        : isBn ? "সকল কালেকশন" : "All"}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveStepTab(3)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs transition",
              activeStepTab === 3
                ? "bg-maroon-900 text-gold-300 font-bold shadow-sm"
                : "bg-cream-50 text-maroon-900 hover:bg-cream-100",
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                activeStepTab === 3
                  ? "bg-gold-500 text-maroon-950"
                  : "bg-cream-200 text-maroon-900",
              )}
            >
              ৩
            </span>
            <div className="min-w-0">
              <p className="truncate font-bold">
                {isBn ? "বাজেটের পরিসর" : "Price Range"}
              </p>
              <p className="truncate text-[10px] opacity-75">
                {!activePrice || activePrice === "all"
                  ? isBn ? "সকল বাজেট" : "All Budgets"
                  : activePrice}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveStepTab(4)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs transition",
              activeStepTab === 4
                ? "bg-maroon-900 text-gold-300 font-bold shadow-sm"
                : "bg-cream-50 text-maroon-900 hover:bg-cream-100",
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                activeStepTab === 4
                  ? "bg-gold-500 text-maroon-950"
                  : "bg-cream-200 text-maroon-900",
              )}
            >
              ৪
            </span>
            <div className="min-w-0">
              <p className="truncate font-bold">
                {isBn ? "সাজানোর ক্রম" : "Sort By"}
              </p>
              <p className="truncate text-[10px] opacity-75">
                {activeSort === "new"
                  ? isBn ? "নতুন সংগ্রহ" : "Newest"
                  : activeSort === "featured"
                    ? isBn ? "বিশেষ আগে" : "Featured"
                    : activeSort === "price-asc"
                      ? isBn ? "কম থেকে বেশি" : "Price: Low to High"
                      : isBn ? "বেশি থেকে কম" : "Price: High to Low"}
              </p>
            </div>
          </button>
        </div>

        {/* Step Content Panes */}
        <div className="pt-3.5">
          {/* STEP 1: Categories */}
          {activeStepTab === 1 ? (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-maroon-900">
                  {isBn
                    ? "১. গয়নার ধরন নির্বাচন করুন:"
                    : "Step 1: Choose Jewellery Category:"}
                </span>
                <span className="text-[11px] text-ink-soft">
                  {isBn
                    ? `মোট ${formatNumber(categories.length, locale)} টি ক্যাটাগরি`
                    : `${categories.length} categories`}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={buildFilterUrl({ category: null })}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                    !activeCategorySlug || isBridal || isPuja
                      ? "border border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                      : "border border-maroon-900/15 bg-cream-50 text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                  )}
                >
                  <Gem className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBn ? "সকল গয়না" : "All Jewellery"}</span>
                </Link>

                {categories
                  .filter((cat) => cat.slug !== "bridal" && cat.slug !== "puja")
                  .map((cat) => {
                    const isSelected = activeCategorySlug === cat.slug;
                    return (
                      <Link
                        key={cat.id}
                        href={buildFilterUrl({ category: cat.slug })}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                          isSelected
                            ? "border border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                            : "border border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                        )}
                      >
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            isSelected ? "bg-gold-400" : "bg-gold-500/60",
                          )}
                        />
                        <span>{categoryLabel(cat, locale)}</span>
                      </Link>
                    );
                  })}
              </div>
            </div>
          ) : null}

          {/* STEP 2: Collections & Occasion */}
          {activeStepTab === 2 ? (
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-maroon-900">
                {isBn
                  ? "২. কালেকশন বা উপলক্ষ নির্বাচন করুন:"
                  : "Step 2: Choose Collection or Occasion:"}
              </span>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={buildFilterUrl({
                    featured: false,
                    daily: false,
                    category: isBridal || isPuja ? null : undefined,
                  })}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                    !featured && !daily && !isBridal && !isPuja
                      ? "border border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                      : "border border-maroon-900/15 bg-cream-50 text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                  )}
                >
                  <span>{isBn ? "সকল কালেকশন" : "All Collections"}</span>
                </Link>

                <Link
                  href={buildFilterUrl({
                    featured: !featured,
                    daily: false,
                    category: isBridal || isPuja ? null : undefined,
                  })}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                    featured
                      ? "border border-gold-500 bg-gold-500 text-maroon-950 shadow-sm"
                      : "border border-gold-500/35 bg-white text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBn ? "বিশেষ গয়নার সংগ্রহ" : "Featured Collection"}</span>
                </Link>

                <Link
                  href={buildFilterUrl({
                    daily: !daily,
                    featured: false,
                    category: isBridal || isPuja ? null : undefined,
                  })}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                    daily
                      ? "border border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                      : "border border-gold-500/35 bg-white text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                  )}
                >
                  <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBn ? "নিত্যদিনের হালকা গয়না" : "Daily Wear / Lightweight"}</span>
                </Link>

                <Link
                  href={buildFilterUrl({
                    category: isBridal ? null : "bridal",
                    featured: false,
                    daily: false,
                  })}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                    isBridal
                      ? "border border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                      : "border border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                  )}
                >
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBn ? "বিয়ের গয়না (Bridal)" : "Bridal Collection"}</span>
                </Link>

                <Link
                  href={buildFilterUrl({
                    category: isPuja ? null : "puja",
                    featured: false,
                    daily: false,
                  })}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                    isPuja
                      ? "border border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                      : "border border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBn ? "পূজা কালেকশন" : "Puja Collection"}</span>
                </Link>
              </div>
            </div>
          ) : null}

          {/* STEP 3: Price Range */}
          {activeStepTab === 3 ? (
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-maroon-900">
                {isBn
                  ? "৩. মূল্যের পরিসর নির্বাচন করুন:"
                  : "Step 3: Select Budget Range:"}
              </span>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", labelBn: "সকল বাজেট", labelEn: "All Budgets" },
                  { id: "under-25k", labelBn: "₹২৫,০০০ এর নিচে (হালকা গয়না)", labelEn: "Under ₹25,000" },
                  { id: "25k-50k", labelBn: "₹২৫,০০০ – ₹৫০,০০০", labelEn: "₹25,000 – ₹50,000" },
                  { id: "50k-100k", labelBn: "₹৫০,০০০ – ₹১,০০,০০০", labelEn: "₹50,000 – ₹1,00,000" },
                  { id: "above-100k", labelBn: "₹১,০০,০০০ এর উপরে (ভারী গয়না)", labelEn: "Above ₹1,00,000" },
                ].map((item) => {
                  const isSelected = (!activePrice && item.id === "all") || activePrice === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={buildFilterUrl({ price: item.id === "all" ? null : item.id })}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                        isSelected
                          ? "border border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                          : "border border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                      )}
                    >
                      <Tag className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
                      <span>{isBn ? item.labelBn : item.labelEn}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* STEP 4: Sort */}
          {activeStepTab === 4 ? (
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-maroon-900">
                {isBn
                  ? "৪. প্রদর্শনের ক্রম সাজান:"
                  : "Step 4: Choose Sort Order:"}
              </span>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: "new", labelBn: "নতুন সংগ্রহ আগে", labelEn: "Newest First" },
                  { id: "featured", labelBn: "বিশেষ গয়না আগে", labelEn: "Featured First" },
                  { id: "price-asc", labelBn: "মূল্য: কম থেকে বেশি", labelEn: "Price: Low to High" },
                  { id: "price-desc", labelBn: "মূল্য: বেশি থেকে কম", labelEn: "Price: High to Low" },
                ].map((item) => {
                  const isSelected = activeSort === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={buildFilterUrl({ sort: item.id })}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                        isSelected
                          ? "border border-maroon-900 bg-maroon-900 text-gold-300 shadow-sm"
                          : "border border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500 hover:bg-cream-100",
                      )}
                    >
                      <span>{isBn ? item.labelBn : item.labelEn}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Mobile Step-by-Step Filter Drawer Modal */}
      {mobileDrawerOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-maroon-950/60 backdrop-blur-sm lg:hidden">
          <div className="flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gold-500/30 bg-maroon-900 px-4 py-3.5 text-cream-50">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-gold-400" />
                <h3 className="font-display text-base font-bold text-gold-300">
                  {isBn ? "ধাপে ধাপে ফিল্টার করুন" : "Step-by-Step Filter"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gold-300 hover:bg-gold-500/10"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Step Filter Sections */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {/* Step 1: Category */}
              <div className="rounded-xl border border-gold-500/25 bg-white p-3.5 space-y-2.5">
                <div className="flex items-center gap-2 border-b border-gold-500/20 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-maroon-900 text-[10px] font-bold text-gold-300">
                    ১
                  </span>
                  <span className="text-xs font-bold text-maroon-900">
                    {isBn ? "গয়নার ধরন (Category)" : "Jewellery Category"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      handleFilterSelect(buildFilterUrl({ category: null }));
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition text-left",
                      !activeCategorySlug
                        ? "bg-maroon-900 text-gold-300"
                        : "bg-cream-100/70 text-maroon-900 hover:bg-cream-200",
                    )}
                  >
                    <span>{isBn ? "সকল গয়না" : "All Jewellery"}</span>
                    {!activeCategorySlug ? <Check className="h-3.5 w-3.5" /> : null}
                  </button>
                  {categories.map((cat) => {
                    const isSelected = activeCategorySlug === cat.slug;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          handleFilterSelect(buildFilterUrl({ category: cat.slug }));
                        }}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition text-left",
                          isSelected
                            ? "bg-maroon-900 text-gold-300"
                            : "bg-cream-100/70 text-maroon-900 hover:bg-cream-200",
                        )}
                      >
                        <span className="truncate">{categoryLabel(cat, locale)}</span>
                        {isSelected ? <Check className="h-3.5 w-3.5" /> : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Collection */}
              <div className="rounded-xl border border-gold-500/25 bg-white p-3.5 space-y-2.5">
                <div className="flex items-center gap-2 border-b border-gold-500/20 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-maroon-900 text-[10px] font-bold text-gold-300">
                    ২
                  </span>
                  <span className="text-xs font-bold text-maroon-900">
                    {isBn ? "কালেকশন ও উপলক্ষ (Collection)" : "Collection"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      handleFilterSelect(
                        buildFilterUrl({ featured: false, daily: false }),
                      );
                    }}
                    className={cn(
                      "rounded-lg px-2.5 py-2 text-xs font-semibold transition text-left",
                      !featured && !daily
                        ? "bg-maroon-900 text-gold-300"
                        : "bg-cream-100/70 text-maroon-900 hover:bg-cream-200",
                    )}
                  >
                    {isBn ? "সকল কালেকশন" : "All"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleFilterSelect(
                        buildFilterUrl({ featured: !featured, daily: false }),
                      );
                    }}
                    className={cn(
                      "rounded-lg px-2.5 py-2 text-xs font-semibold transition text-left",
                      featured
                        ? "bg-gold-500 text-maroon-950 font-bold"
                        : "bg-cream-100/70 text-maroon-900 hover:bg-cream-200",
                    )}
                  >
                    ✨ {isBn ? "বিশেষ গয়না" : "Featured"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleFilterSelect(
                        buildFilterUrl({ daily: !daily, featured: false }),
                      );
                    }}
                    className={cn(
                      "rounded-lg px-2.5 py-2 text-xs font-semibold transition text-left",
                      daily
                        ? "bg-maroon-900 text-gold-300"
                        : "bg-cream-100/70 text-maroon-900 hover:bg-cream-200",
                    )}
                  >
                    🪶 {isBn ? "নিত্যদিনের হালকা" : "Daily Wear"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleFilterSelect(
                        buildFilterUrl({
                          category: isBridal ? null : "bridal",
                          featured: false,
                          daily: false,
                        }),
                      );
                    }}
                    className={cn(
                      "rounded-lg px-2.5 py-2 text-xs font-semibold transition text-left",
                      isBridal
                        ? "bg-maroon-900 text-gold-300"
                        : "bg-cream-100/70 text-maroon-900 hover:bg-cream-200",
                    )}
                  >
                    👑 {isBn ? "বিয়ের গয়না" : "Bridal"}
                  </button>
                </div>
              </div>

              {/* Step 3: Price */}
              <div className="rounded-xl border border-gold-500/25 bg-white p-3.5 space-y-2.5">
                <div className="flex items-center gap-2 border-b border-gold-500/20 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-maroon-900 text-[10px] font-bold text-gold-300">
                    ৩
                  </span>
                  <span className="text-xs font-bold text-maroon-900">
                    {isBn ? "বাজেট / মূল্য (Price Range)" : "Price Range"}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {[
                    { id: "all", labelBn: "সকল বাজেট", labelEn: "All Budgets" },
                    { id: "under-25k", labelBn: "₹২৫,০০০ এর নিচে", labelEn: "Under ₹25,000" },
                    { id: "25k-50k", labelBn: "₹২৫,০০০ – ₹৫০,০০০", labelEn: "₹25,000 – ₹50,000" },
                    { id: "50k-100k", labelBn: "₹৫০,০০০ – ₹১,০০,০০০", labelEn: "₹50,000 – ₹1,00,000" },
                    { id: "above-100k", labelBn: "₹১,০০,০০০ এর উপরে", labelEn: "Above ₹1,00,000" },
                  ].map((item) => {
                    const isSelected = (!activePrice && item.id === "all") || activePrice === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          handleFilterSelect(
                            buildFilterUrl({ price: item.id === "all" ? null : item.id }),
                          );
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition",
                          isSelected
                            ? "bg-maroon-900 text-gold-300"
                            : "bg-cream-100/70 text-maroon-900 hover:bg-cream-200",
                        )}
                      >
                        <span>{isBn ? item.labelBn : item.labelEn}</span>
                        {isSelected ? <Check className="h-3.5 w-3.5" /> : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Sort */}
              <div className="rounded-xl border border-gold-500/25 bg-white p-3.5 space-y-2.5">
                <div className="flex items-center gap-2 border-b border-gold-500/20 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-maroon-900 text-[10px] font-bold text-gold-300">
                    ৪
                  </span>
                  <span className="text-xs font-bold text-maroon-900">
                    {isBn ? "সাজানোর ক্রম (Sort Order)" : "Sort Order"}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {[
                    { id: "new", labelBn: "নতুন সংগ্রহ আগে", labelEn: "Newest First" },
                    { id: "featured", labelBn: "বিশেষ গয়না আগে", labelEn: "Featured First" },
                    { id: "price-asc", labelBn: "মূল্য: কম থেকে বেশি", labelEn: "Price: Low to High" },
                    { id: "price-desc", labelBn: "মূল্য: বেশি থেকে কম", labelEn: "Price: High to Low" },
                  ].map((item) => {
                    const isSelected = activeSort === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          handleFilterSelect(buildFilterUrl({ sort: item.id }));
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition",
                          isSelected
                            ? "bg-maroon-900 text-gold-300"
                            : "bg-cream-100/70 text-maroon-900 hover:bg-cream-200",
                        )}
                      >
                        <span>{isBn ? item.labelBn : item.labelEn}</span>
                        {isSelected ? <Check className="h-3.5 w-3.5" /> : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center gap-2 border-t border-gold-500/20 bg-cream-100 p-3">
              <Link
                href="/products"
                onClick={() => setMobileDrawerOpen(false)}
                className="btn-ghost flex-1 text-center text-xs"
              >
                {isBn ? "মুছুন" : "Reset"}
              </Link>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="btn-maroon flex-1 text-center text-xs"
              >
                {isBn ? "ফলাফল দেখুন" : "View Results"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
