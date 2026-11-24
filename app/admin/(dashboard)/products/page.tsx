import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Package,
  Pencil,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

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
  type Locale,
} from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminProducts.title"),
    robots: { index: false, follow: false },
  };
}

type AdminProductsSearchParams = Promise<{
  q?: string | string[];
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
  const saved = readParam(params.saved) === "1";

  const [products, categories, stats, locale] = await Promise.all([
    getAdminProducts(query),
    getAdminCategories(),
    getAdminStats(),
    getLocale(),
  ]);

  const t = (
    key: Parameters<typeof translate>[1],
    values?: Record<string, string | number>,
  ) => translate(locale, key, values);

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

      <form
        method="get"
        className="admin-card flex flex-col gap-2 p-3 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60"
            aria-hidden="true"
          />
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder={t("adminProducts.searchPlaceholder")}
            className="input-lux pl-10"
            aria-label={t("adminProducts.searchAria")}
          />
        </div>
        <div className="flex gap-2">
          <button type="submit" className="btn-ghost">
            {t("adminProducts.search")}
          </button>
          {query ? (
            <Link href="/admin/products" className="btn-ghost">
              {t("adminProducts.clear")}
            </Link>
          ) : null}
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
            {query
              ? t("adminProducts.emptySearchTitle")
              : t("adminProducts.emptyTitle")}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            {query
              ? t("adminProducts.emptySearchDescription")
              : t("adminProducts.emptyDescription")}
          </p>
          {query ? (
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
                  {products.map((product) => (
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
            {products.map((product) => (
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
      <div className="admin-card h-16 animate-shimmer" />
      <div className="admin-card space-y-3 p-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-14 animate-shimmer rounded-xl" />
        ))}
      </div>
    </div>
  );
}
