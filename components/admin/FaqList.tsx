"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

import {
  deleteFaqAction,
  moveFaqAction,
  toggleFaqAction,
} from "@/app/admin/(dashboard)/faqs/actions";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { faqAnswer, faqQuestion } from "@/lib/faq";
import { useT } from "@/lib/i18n/client";
import { formatNumber, type Locale } from "@/lib/i18n/dictionary";
import type { ActionResult, Faq } from "@/lib/types";
import { cn } from "@/lib/utils";

export function FaqList({
  faqs,
  locale,
  saved = false,
}: {
  faqs: Faq[];
  locale: Locale;
  saved?: boolean;
}) {
  const t = useT();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(
    saved ? t("adminFaqs.saved") : null,
  );
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;

  const activeCount = faqs.filter((faq) => faq.isActive).length;

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return faqs;

    return faqs.filter((faq) =>
      [faq.questionBn, faq.questionEn, faq.answerBn, faq.answerEn].some(
        (value) => value?.toLowerCase().includes(term),
      ),
    );
  }, [faqs, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedFaqs = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  function run(task: () => Promise<ActionResult>) {
    setError(null);
    setNotice(null);

    startTransition(async () => {
      const result = await task();

      if (!result.success) {
        setError(result.message ?? t("adminFaqs.actionFailed"));
        return;
      }

      setNotice(result.message ?? null);
      router.refresh();
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
            {t("admin.eyebrow")}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
            {t("adminFaqs.title")}
          </h1>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-ink-soft">
            {t("adminFaqs.subtitle")}
          </p>
        </div>

        <Link href="/admin/faqs/new" className="btn-maroon shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("adminFaqs.newPage")}
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:max-w-md">
        <div className="admin-card px-4 py-3">
          <p className="font-display text-2xl font-bold text-maroon-900">
            {formatNumber(faqs.length, locale)}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-ink-soft">
            {t("adminFaqs.statsTotal")}
          </p>
        </div>
        <div className="admin-card px-4 py-3">
          <p className="font-display text-2xl font-bold text-emerald-700">
            {formatNumber(activeCount, locale)}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-ink-soft">
            {t("adminFaqs.statsActive")}
          </p>
        </div>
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

      {faqs.length > 0 ? (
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
            placeholder={t("adminFaqs.searchPlaceholder")}
            aria-label={t("adminFaqs.searchPlaceholder")}
          />
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="admin-card flex flex-col items-center justify-center px-6 py-14 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
            <HelpCircle className="h-7 w-7 text-gold-600" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-maroon-900">
            {faqs.length === 0
              ? t("adminFaqs.emptyTitle")
              : t("adminFaqs.noResults")}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            {faqs.length === 0
              ? t("adminFaqs.emptyDescription")
              : t("adminFaqs.noResultsHint")}
          </p>
          {faqs.length === 0 ? (
            <Link href="/admin/faqs/new" className="btn-maroon mt-5">
              <Plus className="h-4 w-4" aria-hidden="true" />
              {t("adminFaqs.addTitle")}
            </Link>
          ) : null}
        </div>
      ) : (
        <div className="space-y-2.5">
          {paginatedFaqs.map((faq) => {
            const index = faqs.findIndex((item) => item.id === faq.id);
            const question = faqQuestion(faq, locale);
            const answer = faqAnswer(faq, locale);

            return (
              <article
                key={faq.id}
                className={cn(
                  "admin-card p-4 transition hover:border-gold-500/35",
                  !faq.isActive && "bg-cream-50/70",
                )}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-bold",
                      faq.isActive
                        ? "border-gold-500/30 bg-cream-100 text-gold-700"
                        : "border-maroon-900/10 bg-cream-100/60 text-ink-soft",
                    )}
                  >
                    {formatNumber(index + 1, locale)}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={faq.isActive ? "badge-green" : "badge-muted"}
                      >
                        {faq.isActive
                          ? t("adminFaqs.active")
                          : t("adminFaqs.inactive")}
                      </span>
                    </div>

                    <Link
                      href={`/admin/faqs/${faq.id}`}
                      className="mt-1 block text-sm font-semibold leading-6 text-maroon-900 transition hover:text-maroon-700"
                    >
                      {question}
                    </Link>

                    {faq.questionEn &&
                    faq.questionEn.trim() !== faq.questionBn.trim() ? (
                      <p className="mt-0.5 truncate text-[11px] text-ink-soft" dir="ltr">
                        {faq.questionEn}
                      </p>
                    ) : null}

                    <p className="mt-1 line-clamp-2 whitespace-pre-line text-[11px] leading-5 text-ink-soft/80">
                      {answer}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5 self-end sm:self-start">
                    <button
                      type="button"
                      onClick={() => run(() => moveFaqAction(faq.id, "up"))}
                      disabled={isPending || index <= 0}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                      aria-label={t("adminFaqs.moveUp")}
                      title={t("adminFaqs.moveUp")}
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => run(() => moveFaqAction(faq.id, "down"))}
                      disabled={isPending || index >= faqs.length - 1}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                      aria-label={t("adminFaqs.moveDown")}
                      title={t("adminFaqs.moveDown")}
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        run(() => toggleFaqAction(faq.id, !faq.isActive))
                      }
                      disabled={isPending}
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-full transition disabled:opacity-40",
                        faq.isActive
                          ? "text-emerald-700 hover:bg-emerald-50"
                          : "text-ink-soft hover:bg-cream-100",
                      )}
                      aria-label={
                        faq.isActive ? t("adminFaqs.hide") : t("adminFaqs.publish")
                      }
                      aria-pressed={faq.isActive}
                      title={
                        faq.isActive ? t("adminFaqs.hide") : t("adminFaqs.publish")
                      }
                    >
                      {faq.isActive ? (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    <Link
                      href={`/admin/faqs/${faq.id}`}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold text-maroon-800 transition hover:bg-cream-100"
                      aria-label={t("adminFaqs.edit")}
                      title={t("adminFaqs.edit")}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden lg:inline">
                        {t("adminFaqs.edit")}
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(t("adminFaqs.deleteConfirm"))) {
                          run(() => deleteFaqAction(faq.id));
                        }
                      }}
                      disabled={isPending}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                      aria-label={t("adminFaqs.delete")}
                      title={t("adminFaqs.delete")}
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
