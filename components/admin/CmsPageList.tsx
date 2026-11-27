"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

import {
  deleteCmsPageAction,
  moveCmsPageAction,
  toggleCmsPageAction,
} from "@/app/admin/(dashboard)/pages/actions";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { cmsPageTitle, plainTextFromHtml } from "@/lib/cms";
import { useT } from "@/lib/i18n/client";
import { formatDate, formatNumber, type Locale } from "@/lib/i18n/dictionary";
import type { ActionResult, CmsPage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function CmsPageList({
  pages,
  locale,
  saved = false,
}: {
  pages: CmsPage[];
  locale: Locale;
  saved?: boolean;
}) {
  const t = useT();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(
    saved ? t("adminPages.saved") : null,
  );
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;

  const publishedCount = pages.filter((page) => page.isPublished).length;
  const footerCount = pages.filter((page) => page.showInFooter).length;

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return pages;

    return pages.filter((page) =>
      [page.titleBn, page.titleEn, page.slug].some((value) =>
        value?.toLowerCase().includes(term),
      ),
    );
  }, [pages, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedPages = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  function run(task: () => Promise<ActionResult>) {
    setError(null);
    setNotice(null);

    startTransition(async () => {
      const result = await task();

      if (!result.success) {
        setError(result.message ?? t("adminPages.actionFailed"));
        return;
      }

      setNotice(result.message ?? null);
      router.refresh();
    });
  }

  const stats = [
    { label: t("adminPages.statsTotal"), value: pages.length },
    { label: t("adminPages.statsPublished"), value: publishedCount },
    {
      label: t("adminPages.statsDraft"),
      value: pages.length - publishedCount,
    },
    { label: t("adminPages.statsFooter"), value: footerCount },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
            {t("admin.eyebrow")}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
            {t("adminPages.title")}
          </h1>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-ink-soft">
            {t("adminPages.subtitle")}
          </p>
        </div>

        <Link href="/admin/pages/new" className="btn-maroon shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("adminPages.newPage")}
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="admin-card px-4 py-3">
            <p className="font-display text-2xl font-bold text-maroon-900">
              {formatNumber(stat.value, locale)}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-ink-soft">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {error ? (
        <p className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs leading-5 text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      {notice ? (
        <p className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {notice}
        </p>
      ) : null}

      {pages.length > 0 ? (
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            className="input-lux pl-9"
            placeholder={t("adminPages.searchPlaceholder")}
            aria-label={t("adminPages.searchPlaceholder")}
          />
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="admin-card flex flex-col items-center justify-center px-6 py-14 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
            <FileText className="h-7 w-7 text-gold-600" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-maroon-900">
            {pages.length === 0
              ? t("adminPages.emptyTitle")
              : t("adminPages.noResults")}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            {pages.length === 0
              ? t("adminPages.emptyDescription")
              : t("adminPages.noResultsHint")}
          </p>
          {pages.length === 0 ? (
            <Link href="/admin/pages/new" className="btn-maroon mt-5">
              <Plus className="h-4 w-4" aria-hidden="true" />
              {t("adminPages.addTitle")}
            </Link>
          ) : null}
        </div>
      ) : (
        <div className="space-y-2.5">
          {paginatedPages.map((page) => {
            const index = pages.findIndex((item) => item.id === page.id);
            const title = cmsPageTitle(page, locale);
            const preview = plainTextFromHtml(
              locale === "en" ? page.contentEn || page.contentBn : page.contentBn,
            );

            return (
              <article
                key={page.id}
                className={cn(
                  "admin-card p-4 transition hover:border-gold-500/35",
                  !page.isPublished && "bg-cream-50/70",
                )}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <span
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border",
                      page.isPublished
                        ? "border-gold-500/30 bg-cream-100 text-gold-700"
                        : "border-maroon-900/10 bg-cream-100/60 text-ink-soft",
                    )}
                  >
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={
                          page.isPublished ? "badge-green" : "badge-muted"
                        }
                      >
                        {page.isPublished
                          ? t("adminPages.active")
                          : t("adminPages.inactive")}
                      </span>
                      {page.showInFooter ? (
                        <span className="badge-gold">
                          {t("adminPages.footerBadge")}
                        </span>
                      ) : null}
                      <span className="rounded-full bg-maroon-900/8 px-2 py-0.5 text-[10px] font-bold text-maroon-800">
                        {formatNumber(index + 1, locale)}
                      </span>
                    </div>

                    <Link
                      href={`/admin/pages/${page.id}`}
                      className="mt-1 block truncate text-sm font-semibold text-maroon-900 transition hover:text-maroon-700"
                    >
                      {title}
                    </Link>

                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      <a
                        href={`/${page.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex max-w-full items-center gap-1 truncate font-mono text-[10px] text-ink-soft transition hover:text-maroon-800"
                      >
                        /{page.slug}
                        <ExternalLink
                          className="h-3 w-3 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                      {page.updatedAt ? (
                        <span className="text-[10px] text-ink-soft/70">
                          {t("adminPages.lastUpdated")}{" "}
                          {formatDate(page.updatedAt, locale)}
                        </span>
                      ) : null}
                    </div>

                    {preview ? (
                      <p className="mt-1 line-clamp-1 text-[11px] text-ink-soft/80">
                        {preview}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => run(() => moveCmsPageAction(page.id, "up"))}
                      disabled={isPending || index <= 0}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                      aria-label={t("adminPages.moveUp")}
                      title={t("adminPages.moveUp")}
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        run(() => moveCmsPageAction(page.id, "down"))
                      }
                      disabled={isPending || index >= pages.length - 1}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                      aria-label={t("adminPages.moveDown")}
                      title={t("adminPages.moveDown")}
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        run(() =>
                          toggleCmsPageAction(page.id, !page.isPublished),
                        )
                      }
                      disabled={isPending}
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-full transition disabled:opacity-40",
                        page.isPublished
                          ? "text-emerald-700 hover:bg-emerald-50"
                          : "text-ink-soft hover:bg-cream-100",
                      )}
                      aria-label={
                        page.isPublished
                          ? t("adminPages.unpublish")
                          : t("adminPages.publish")
                      }
                      aria-pressed={page.isPublished}
                      title={
                        page.isPublished
                          ? t("adminPages.unpublish")
                          : t("adminPages.publish")
                      }
                    >
                      {page.isPublished ? (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    <Link
                      href={`/admin/pages/${page.id}`}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold text-maroon-800 transition hover:bg-cream-100"
                      aria-label={t("adminPages.edit")}
                      title={t("adminPages.edit")}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden lg:inline">
                        {t("adminPages.edit")}
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(t("adminPages.deleteConfirm"))) {
                          run(() => deleteCmsPageAction(page.id));
                        }
                      }}
                      disabled={isPending}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                      aria-label={t("adminPages.delete")}
                      title={t("adminPages.delete")}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          <AdminPagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filtered.length}
            pageSize={PAGE_SIZE}
            locale={locale}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
}
