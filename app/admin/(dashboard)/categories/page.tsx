import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import {
  Gem,
  Info,
  Link2,
  Package,
  Tags,
} from "lucide-react";

import { AdminPagination } from "@/components/admin/AdminPagination";
import { CategoryAddForm } from "@/components/admin/CategoryAddForm";
import { CategoryRowActions } from "@/components/admin/CategoryRowActions";
import {
  getAdminCategories,
  getAdminCategoryCounts,
} from "@/lib/data/admin";
import {
  categoryLabel,
  formatNumber,
  translate,
} from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

const PAGE_SIZE = 10;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminCategories.title"),
    robots: { index: false, follow: false },
  };
}

function readParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string | string[] }>;
}) {
  await connection();

  const params = searchParams ? await searchParams : {};
  const pageParam = Math.max(1, parseInt(readParam(params.page)) || 1);

  const [categories, counts, locale] = await Promise.all([
    getAdminCategories(),
    getAdminCategoryCounts(),
    getLocale(),
  ]);

  const t = (
    key: Parameters<typeof translate>[1],
    values?: Record<string, string | number>,
  ) => translate(locale, key, values);

  const activeCount = categories.filter((category) => category.is_active).length;

  const totalItems = categories.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const currentPage = Math.min(pageParam, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedCategories = categories.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  );

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
          {t("admin.eyebrow")}
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
          {t("adminCategories.title")}
        </h1>
        <p className="mt-1 text-xs text-ink-soft">
          {t("adminCategories.subtitle", {
            count: formatNumber(categories.length, locale),
            active: formatNumber(activeCount, locale),
          })}
        </p>
      </div>

      <CategoryAddForm />

      <div className="flex items-start gap-2 rounded-xl border border-gold-500/25 bg-cream-100/70 px-3.5 py-3 text-[11px] leading-5 text-ink-soft">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
        <span>
          <span className="font-semibold text-maroon-900">
            {t("adminCategories.tips")}
          </span>{" "}
          {t("adminCategories.tipText")}
        </span>
      </div>

      {categories.length === 0 ? (
        <div className="admin-card flex flex-col items-center justify-center px-6 py-14 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
            <Tags className="h-7 w-7 text-gold-600" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-maroon-900">
            {t("adminCategories.emptyTitle")}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            {t("adminCategories.emptyDescription")}
          </p>
        </div>
      ) : (
        <>
          <div className="admin-card hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="table-lux">
                <thead>
                  <tr>
                    <th scope="col">{t("adminCategories.tableOrder")}</th>
                    <th scope="col">{t("adminCategories.tableCategory")}</th>
                    <th scope="col">{t("adminCategories.tableSlug")}</th>
                    <th scope="col">{t("adminCategories.tableProducts")}</th>
                    <th scope="col">{t("adminCategories.tableStatus")}</th>
                    <th scope="col" className="text-right">
                      {t("adminCategories.tableActions")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCategories.map((category, index) => {
                    const globalIndex = startIndex + index;
                    return (
                      <tr key={category.id}>
                        <td className="text-xs font-semibold text-ink-soft">
                          {formatNumber(globalIndex + 1, locale)}
                        </td>
                        <td>
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/25 bg-cream-100 text-gold-700">
                              <Gem className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="font-semibold text-maroon-900">
                              {categoryLabel(category, locale)}
                            </span>
                          </div>
                        </td>
                        <td className="font-mono text-[11px] text-ink-soft">
                          {category.slug}
                        </td>
                        <td className="text-xs text-ink-soft">
                          {t("adminCategories.productCount", {
                            count: formatNumber(counts[category.id] ?? 0, locale),
                          })}
                        </td>
                        <td>
                          <span
                            className={
                              category.is_active ? "badge-green" : "badge-muted"
                            }
                          >
                            {category.is_active
                              ? t("adminCategories.visible")
                              : t("adminCategories.hidden")}
                          </span>
                        </td>
                        <td>
                          <div className="flex justify-end">
                            <CategoryRowActions
                              categoryId={category.id}
                              categoryName={categoryLabel(category, locale)}
                              isActive={category.is_active}
                              productCount={counts[category.id] ?? 0}
                              isFirst={globalIndex === 0}
                              isLast={globalIndex === categories.length - 1}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-3 md:hidden">
            {paginatedCategories.map((category, index) => {
              const globalIndex = startIndex + index;
              return (
                <article key={category.id} className="admin-card p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/25 bg-cream-100 text-gold-700">
                        <Gem className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold text-maroon-900">
                          {categoryLabel(category, locale)}
                        </p>
                        <p className="font-mono text-[10px] text-ink-soft">
                          {formatNumber(globalIndex + 1, locale)} • {category.slug}
                        </p>
                      </div>
                    </div>
                    <span
                      className={
                        category.is_active ? "badge-green" : "badge-muted"
                      }
                    >
                      {category.is_active
                        ? t("adminCategories.visible")
                        : t("adminCategories.hidden")}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-maroon-900/10 pt-2.5">
                    <span className="inline-flex items-center gap-1 text-[11px] text-ink-soft">
                      <Package className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("adminCategories.productCountLabel", {
                        count: formatNumber(counts[category.id] ?? 0, locale),
                      })}
                    </span>
                    <CategoryRowActions
                      categoryId={category.id}
                      categoryName={categoryLabel(category, locale)}
                      isActive={category.is_active}
                      productCount={counts[category.id] ?? 0}
                      isFirst={globalIndex === 0}
                      isLast={globalIndex === categories.length - 1}
                    />
                  </div>
                </article>
              );
            })}
          </div>

          <AdminPagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={PAGE_SIZE}
            locale={locale}
            basePath="/admin/categories"
          />
        </>
      )}

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-soft">
        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
        {t("adminCategories.linkLabel")}{" "}
        <Link href="/products" className="font-semibold text-maroon-800">
          /products?category={locale === "bn" ? "স্লাগ" : "slug"}
        </Link>
      </p>
    </div>
  );
}
