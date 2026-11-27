import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Filter,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";

import { AdminPagination } from "@/components/admin/AdminPagination";
import { AvailabilityToggle } from "@/components/admin/AvailabilityToggle";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import {
  getAdminCategories,
  getAdminProducts,
  getAdminStats,
} from "@/lib/data/admin";
import {
  categoryLabel,
  formatDate,
  formatNumber,
  translate,
} from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

const PAGE_SIZE = 10;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminProducts.title"),
    robots: { index: false, follow: false },
  };
}

type AdminProductsSearchParams = Promise<{
  q?: string | string[];
  category?: string | string[];
  stock?: string | string[];
  price?: string | string[];
  page?: string | string[];
  saved?: string | string[];
}>;

function readParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: AdminProductsSearchParams;
}) {
  await connection();

  return (
    <Suspense fallback={<AdminProductsLoading />}>
      <AdminProductsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function AdminProductsContent({
  searchParams,
}: {
  searchParams: AdminProductsSearchParams;
}) {
  const params = await searchParams;
  const query = readParam(params.q).trim();
  const categoryId = readParam(params.category).trim();
  const stock = readParam(params.stock).trim();
  const price = readParam(params.price).trim();
  const pageParam = Math.max(1, parseInt(readParam(params.page)) || 1);
  const saved = readParam(params.saved) === "1";

  const [products, categories, stats, locale] = await Promise.all([
    getAdminProducts({
      search: query,
      categoryId: categoryId || null,
      stock: stock || null,
      price: price || null,
    }),
    getAdminCategories(),
    getAdminStats(),
    getLocale(),
  ]);

  const t = (
    key: Parameters<typeof translate>[1],
    values?: Record<string, string | number>,
  ) => translate(locale, key, values);

  const isBn = locale === "bn";
  const hasFilters = Boolean(query || categoryId || stock || price);

  const totalItems = products.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const currentPage = Math.min(pageParam, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedProducts = products.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
            {t("admin.eyebrow")}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
            {t("adminProducts.title")}
          </h1>
          <p className="mt-1 text-xs text-ink-soft">
            {t("adminProducts.subtitle", {
              products: formatNumber(stats.products, locale),
              categories: formatNumber(stats.categories, locale),
              unavailable: formatNumber(stats.unavailable, locale),
            })}
          </p>
        </div>
        <Link href="/admin/products/new" className="btn-maroon shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("adminProducts.add")}
        </Link>
      </div>

      {saved ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {t("adminProducts.saved")}
        </div>
      ) : null}

      {/* Product Filters: Category, Price, Stock & Search */}
      <form
        method="get"
        className="admin-card space-y-3 p-3 sm:p-4"
      >
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Search */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60"
              aria-hidden="true"
            />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder={t("adminProducts.searchPlaceholder")}
              className="input-lux pl-9 text-xs"
              aria-label={t("adminProducts.searchAria")}
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              name="category"
              defaultValue={categoryId}
              className="input-lux text-xs"
              aria-label={isBn ? "ক্যাটাগরি ফিল্টার" : "Category filter"}
            >
              <option value="">
                {isBn ? "সকল ক্যাটাগরি" : "All Categories"}
              </option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {categoryLabel(cat, locale)}
                </option>
              ))}
            </select>
          </div>

          {/* Stock Filter */}
          <div>
            <select
              name="stock"
              defaultValue={stock}
              className="input-lux text-xs"
              aria-label={isBn ? "স্টক ফিল্টার" : "Stock filter"}
            >
              <option value="">
                {isBn ? "সকল স্টক স্ট্যাটাস" : "All Stock Status"}
              </option>
              <option value="in_stock">
                {isBn ? "স্টকে আছে (Available)" : "In Stock"}
              </option>
              <option value="out_of_stock">
                {isBn ? "স্টক শেষ (Out of Stock)" : "Out of Stock"}
              </option>
            </select>
          </div>

          {/* Price Filter */}
          <div>
            <select
              name="price"
              defaultValue={price}
              className="input-lux text-xs"
              aria-label={isBn ? "মূল্য ফিল্টার" : "Price filter"}
            >
              <option value="">
                {isBn ? "সকল মূল্য পরিসর" : "All Price Ranges"}
              </option>
              <option value="under-25k">
                {isBn ? "₹২৫,০০০ এর নিচে" : "Under ₹25,000"}
              </option>
              <option value="25k-50k">
                {isBn ? "₹২৫,০০০ – ₹৫০,০০০" : "₹25,000 – ₹50,000"}
              </option>
              <option value="50k-100k">
                {isBn ? "₹৫০,০০০ – ₹১,০০,০০০" : "₹50,000 – ₹1,00,000"}
              </option>
              <option value="above-100k">
                {isBn ? "₹১,০০,০০০ এর উপরে" : "Above ₹1,00,000"}
              </option>
              <option value="low-to-high">
                {isBn ? "মূল্য: কম থেকে বেশি" : "Price: Low to High"}
              </option>
              <option value="high-to-low">
                {isBn ? "মূল্য: বেশি থেকে কম" : "Price: High to Low"}
              </option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-maroon-900/10 pt-2.5">
          <div className="flex items-center gap-1.5 text-xs text-ink-soft">
            <span className="font-semibold text-maroon-900">
              {isBn ? "ফলাফল:" : "Results:"}{" "}
              {formatNumber(totalItems, locale)}{" "}
              {isBn ? "টি গয়না" : "items"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasFilters ? (
              <Link
                href="/admin/products"
                className="inline-flex items-center gap-1 rounded-lg border border-gold-500/30 bg-cream-100 px-3 py-1.5 text-xs font-medium text-maroon-900 transition hover:bg-cream-200"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {isBn ? "ফিল্টার মুছুন" : "Reset Filters"}
              </Link>
            ) : null}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-maroon-900 px-3.5 py-1.5 text-xs font-semibold text-gold-300 transition hover:bg-maroon-800"
            >
              <Filter className="h-3.5 w-3.5" aria-hidden="true" />
              {isBn ? "ফিল্টার প্রয়োগ করুন" : "Apply Filters"}
            </button>
          </div>
        </div>
      </form>

      {categories.length === 0 ? (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-5 text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {t("adminProducts.noCategories")}{" "}
            <Link
              href="/admin/categories"
              className="font-semibold underline decoration-amber-500/50 underline-offset-4"
            >
              {t("adminProducts.addCategory")}
            </Link>
            {locale === "bn" ? "।" : ". "}
            {t("adminProducts.noCategoriesSuffix")}
          </span>
        </div>
      ) : null}

      {products.length === 0 ? (
        <div className="admin-card flex flex-col items-center justify-center px-6 py-16 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
            <Package className="h-7 w-7 text-gold-600" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-maroon-900">
            {hasFilters
              ? t("adminProducts.emptySearchTitle")
              : t("adminProducts.emptyTitle")}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            {hasFilters
              ? t("adminProducts.emptySearchDescription")
              : t("adminProducts.emptyDescription")}
          </p>
          {hasFilters ? (
            <Link href="/admin/products" className="btn-ghost mt-5">
              {t("adminProducts.showAll")}
            </Link>
          ) : (
            <Link href="/admin/products/new" className="btn-maroon mt-5">
              <Plus className="h-4 w-4" aria-hidden="true" />
              {t("adminProducts.add")}
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="admin-card hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="table-lux">
                <thead>
                  <tr>
                    <th scope="col">{t("adminProducts.tableProduct")}</th>
                    <th scope="col">{t("adminProducts.tableCategory")}</th>
                    <th scope="col">{t("adminProducts.tablePrice")}</th>
                    <th scope="col">{t("adminProducts.tableStock")}</th>
                    <th scope="col">{t("adminProducts.tableAdded")}</th>
                    <th scope="col" className="text-right">
                      {t("adminProducts.tableActions")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProducts.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-gold-500/20 bg-maroon-950">
                            <Image
                              src={product.image_url}
                              alt=""
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-maroon-900">
                              {product.is_featured ? (
                                <Sparkles
                                  className="h-3.5 w-3.5 shrink-0 text-gold-600"
                                  aria-label={t("adminProducts.featuredAria")}
                                />
                              ) : null}
                              {product.title}
                            </p>
                            <p className="text-[11px] text-ink-soft">
                              {product.code}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs text-ink-soft">
                        {product.category
                          ? categoryLabel(product.category, locale)
                          : "—"}
                      </td>
                      <td className="text-xs font-medium text-maroon-800">
                        {product.price_note || "—"}
                      </td>
                      <td>
                        <AvailabilityToggle
                          productId={product.id}
                          initialValue={product.is_available}
                        />
                      </td>
                      <td className="text-[11px] text-ink-soft">
                        {formatDate(product.created_at, locale)}
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800"
                            aria-label={t("adminProducts.editAria", {
                              name: product.title,
                            })}
                            title={t("adminProducts.editTitle")}
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          <DeleteProductButton
                            productId={product.id}
                            productTitle={product.title}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-3 md:hidden">
            {paginatedProducts.map((product) => (
              <article
                key={product.id}
                className="admin-card flex gap-3 p-3"
              >
                <span className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-gold-500/20 bg-maroon-950">
                  <Image
                    src={product.image_url}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-maroon-900">
                    {product.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-soft">
                    {product.code}
                    {product.category
                      ? ` • ${categoryLabel(product.category, locale)}`
                      : ""}
                  </p>
                  <p className="mt-1 text-xs font-medium text-maroon-800">
                    {product.price_note || t("adminProducts.priceMissing")}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <AvailabilityToggle
                      productId={product.id}
                      initialValue={product.is_available}
                    />
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800"
                        aria-label={t("adminProducts.editAria", {
                          name: product.title,
                        })}
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <DeleteProductButton
                        productId={product.id}
                        productTitle={product.title}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <AdminPagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={PAGE_SIZE}
            locale={locale}
            basePath="/admin/products"
            searchParams={{ q: query, category: categoryId, stock, price }}
          />
        </>
      )}
    </div>
  );
}

function AdminProductsLoading() {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="h-3 w-20 animate-shimmer rounded-full" />
        <div className="h-8 w-56 animate-shimmer rounded-xl" />
        <div className="h-3 w-40 animate-shimmer rounded-full" />
      </div>
      <div className="admin-card h-28 animate-shimmer" />
      <div className="admin-card space-y-3 p-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-14 animate-shimmer rounded-xl" />
        ))}
      </div>
    </div>
  );
}
