"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatNumber, type Locale } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";

export type AdminPaginationProps = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  locale: Locale;
  basePath?: string;
  searchParams?: Record<string, string | undefined>;
  onPageChange?: (page: number) => void;
};

export function AdminPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  locale,
  basePath,
  searchParams,
  onPageChange,
}: AdminPaginationProps) {
  if (totalPages <= 1 && totalItems <= pageSize) {
    return null;
  }

  const startItem = Math.min((currentPage - 1) * pageSize + 1, totalItems);
  const endItem = Math.min(currentPage * pageSize, totalItems);

  // Generate page numbers to show
  const pages: (number | "...")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("...");

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  const prevPage = Math.max(1, currentPage - 1);
  const nextPage = Math.min(totalPages, currentPage + 1);
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  function getPageHref(page: number): string {
    if (!basePath) return "#";
    const sp = new URLSearchParams();
    if (searchParams) {
      for (const [key, val] of Object.entries(searchParams)) {
        if (val && key !== "page") {
          sp.set(key, val);
        }
      }
    }
    if (page > 1) {
      sp.set("page", String(page));
    }
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  const isLinkMode = Boolean(basePath);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-maroon-900/10 pt-4 sm:flex-row">
      <p className="text-xs text-ink-soft">
        {locale === "bn" ? (
          <>
            মোট{" "}
            <span className="font-semibold text-maroon-900">
              {formatNumber(totalItems, locale)}
            </span>{" "}
            টির মধ্যে{" "}
            <span className="font-semibold text-maroon-900">
              {formatNumber(startItem, locale)}
            </span>{" "}
            –{" "}
            <span className="font-semibold text-maroon-900">
              {formatNumber(endItem, locale)}
            </span>{" "}
            দেখানো হচ্ছে
          </>
        ) : (
          <>
            Showing{" "}
            <span className="font-semibold text-maroon-900">
              {formatNumber(startItem, locale)}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-maroon-900">
              {formatNumber(endItem, locale)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-maroon-900">
              {formatNumber(totalItems, locale)}
            </span>{" "}
            items
          </>
        )}
      </p>

      <div className="flex items-center gap-1.5">
        {isLinkMode ? (
          <Link
            href={hasPrev ? getPageHref(prevPage) : "#"}
            aria-disabled={!hasPrev}
            tabIndex={hasPrev ? undefined : -1}
            className={cn(
              "inline-flex h-8 items-center gap-1 rounded-lg border border-gold-500/25 bg-white px-2.5 text-xs font-semibold text-maroon-900 transition",
              hasPrev
                ? "hover:bg-cream-100 hover:text-maroon-800"
                : "pointer-events-none opacity-40",
            )}
            aria-label={locale === "bn" ? "পূর্ববর্তী পৃষ্ঠা" : "Previous page"}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {locale === "bn" ? "পূর্ববর্তী" : "Prev"}
            </span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => hasPrev && onPageChange?.(prevPage)}
            disabled={!hasPrev}
            className={cn(
              "inline-flex h-8 items-center gap-1 rounded-lg border border-gold-500/25 bg-white px-2.5 text-xs font-semibold text-maroon-900 transition",
              hasPrev
                ? "hover:bg-cream-100 hover:text-maroon-800"
                : "opacity-40",
            )}
            aria-label={locale === "bn" ? "পূর্ববর্তী পৃষ্ঠা" : "Previous page"}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {locale === "bn" ? "পূর্ববর্তী" : "Prev"}
            </span>
          </button>
        )}

        <div className="flex items-center gap-1">
          {pages.map((p, idx) => {
            if (p === "...") {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-1.5 text-xs text-ink-soft"
                >
                  …
                </span>
              );
            }

            const isActive = p === currentPage;

            if (isLinkMode) {
              return (
                <Link
                  key={p}
                  href={getPageHref(p)}
                  className={cn(
                    "inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-semibold transition",
                    isActive
                      ? "bg-maroon-900 text-gold-300 shadow-sm"
                      : "border border-gold-500/20 bg-white text-maroon-900 hover:bg-cream-100",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {formatNumber(p, locale)}
                </Link>
              );
            }

            return (
              <button
                key={p}
                type="button"
                onClick={() => onPageChange?.(p)}
                className={cn(
                  "inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-semibold transition",
                  isActive
                    ? "bg-maroon-900 text-gold-300 shadow-sm"
                    : "border border-gold-500/20 bg-white text-maroon-900 hover:bg-cream-100",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {formatNumber(p, locale)}
              </button>
            );
          })}
        </div>

        {isLinkMode ? (
          <Link
            href={hasNext ? getPageHref(nextPage) : "#"}
            aria-disabled={!hasNext}
            tabIndex={hasNext ? undefined : -1}
            className={cn(
              "inline-flex h-8 items-center gap-1 rounded-lg border border-gold-500/25 bg-white px-2.5 text-xs font-semibold text-maroon-900 transition",
              hasNext
                ? "hover:bg-cream-100 hover:text-maroon-800"
                : "pointer-events-none opacity-40",
            )}
            aria-label={locale === "bn" ? "পরবর্তী পৃষ্ঠা" : "Next page"}
          >
            <span className="hidden sm:inline">
              {locale === "bn" ? "পরবর্তী" : "Next"}
            </span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => hasNext && onPageChange?.(nextPage)}
            disabled={!hasNext}
            className={cn(
              "inline-flex h-8 items-center gap-1 rounded-lg border border-gold-500/25 bg-white px-2.5 text-xs font-semibold text-maroon-900 transition",
              hasNext
                ? "hover:bg-cream-100 hover:text-maroon-800"
                : "opacity-40",
            )}
            aria-label={locale === "bn" ? "পরবর্তী পৃষ্ঠা" : "Next page"}
          >
            <span className="hidden sm:inline">
              {locale === "bn" ? "পরবর্তী" : "Next"}
            </span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
