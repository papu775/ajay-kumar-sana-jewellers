"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";

import { faqAnswer, faqMatches, faqQuestion } from "@/lib/faq";
import { useT } from "@/lib/i18n/client";
import { formatNumber, type Locale } from "@/lib/i18n/dictionary";
import type { Faq } from "@/lib/types";
import { cn } from "@/lib/utils";

export function FaqDirectory({
  faqs,
  locale,
}: {
  faqs: Faq[];
  locale: Locale;
}) {
  const t = useT();
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const filtered = useMemo(
    () => faqs.filter((faq) => faqMatches(faq, search)),
    [faqs, search],
  );

  if (faqs.length === 0) {
    return (
      <div className="rounded-2xl border border-gold-500/25 bg-white/80 px-6 py-12 text-center shadow-lux">
        <p className="font-display text-lg font-bold text-maroon-900">
          {t("faqPage.emptyTitle")}
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-ink-soft">
          {t("faqPage.emptyDescription")}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="input-lux bg-white pl-10 pr-10"
            placeholder={t("faqPage.searchPlaceholder")}
            aria-label={t("faqPage.searchAria")}
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800"
              aria-label={t("faqPage.clearSearch")}
              title={t("faqPage.clearSearch")}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <p className="text-[11px] font-semibold text-gold-700">
          {t("faqPage.count", {
            count: formatNumber(filtered.length, locale),
          })}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-gold-500/25 bg-white/80 px-6 py-10 text-center shadow-lux">
          <p className="font-display text-lg font-bold text-maroon-900">
            {t("faqPage.noResultsTitle")}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-soft">
            {t("faqPage.noResultsDescription")}
          </p>
          <button
            type="button"
            onClick={() => setSearch("")}
            className="btn-ghost mt-4"
          >
            {t("faqPage.clearSearch")}
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((faq, index) => {
            const open = openId === faq.id;
            const question = faqQuestion(faq, locale);
            const answer = faqAnswer(faq, locale);
            const buttonId = `faq-question-${faq.id}`;
            const panelId = `faq-answer-${faq.id}`;

            return (
              <article
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white/85 transition",
                  open
                    ? "border-gold-500/45 shadow-lux"
                    : "border-maroon-900/10 hover:border-gold-500/35",
                )}
              >
                <h2>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : faq.id)}
                    className="flex w-full items-start gap-3 px-4 py-4 text-left sm:px-5"
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition",
                        open
                          ? "bg-maroon-800 text-gold-300"
                          : "bg-cream-100 text-gold-700",
                      )}
                    >
                      {formatNumber(index + 1, locale)}
                    </span>
                    <span className="flex-1 text-sm font-semibold leading-6 text-maroon-900 sm:text-[15px]">
                      {question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0 text-gold-700 transition-transform",
                        open && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h2>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                  className="px-4 pb-4 sm:px-5"
                >
                  <p className="whitespace-pre-line border-t border-gold-500/20 pt-3 pl-10 text-sm leading-7 text-ink-soft sm:text-[15px]">
                    {answer}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

    </div>
  );
}
