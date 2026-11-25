"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  Heart,
  MessageCircle,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";

import { useLocale, useT } from "@/lib/i18n/client";
import { categoryLabel, formatNumber } from "@/lib/i18n/dictionary";
import type { StoreSettings } from "@/lib/types";
import { buildShortlistInquiry, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useShortlistStore } from "@/store/useShortlistStore";

export function ShortlistDrawer({ settings }: { settings: StoreSettings }) {
  const t = useT();
  const locale = useLocale().locale;
  const items = useShortlistStore((state) => state.items);
  const isOpen = useShortlistStore((state) => state.isOpen);
  const closeDrawer = useShortlistStore((state) => state.closeDrawer);
  const removeItem = useShortlistStore((state) => state.removeItem);
  const clear = useShortlistStore((state) => state.clear);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeDrawer();
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeDrawer, isOpen]);

  if (!isOpen) return null;

  const siteUrl =
    typeof window !== "undefined" ? window.location.origin : "";
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildShortlistInquiry({ items, settings, siteUrl, locale }),
  );

  return (
    <div className="fixed inset-0 z-[90] overflow-hidden">
      <button
        type="button"
        className="absolute inset-0 bg-maroon-950/65 backdrop-blur-sm"
        onClick={closeDrawer}
        aria-label={t("shortlist.close")}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortlist-title"
        className="absolute right-0 top-0 flex h-dvh w-full max-w-md min-w-0 animate-fade-up flex-col overflow-x-hidden bg-cream-50 shadow-2xl"
      >
        <div className="flex min-w-0 shrink-0 items-center justify-between gap-3 border-b border-gold-500/30 bg-maroon-950 px-4 py-4 text-cream-50">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              {t("shortlist.eyebrow")}
            </p>
            <h2
              id="shortlist-title"
              className="truncate font-display text-xl font-bold text-gold-300"
            >
              {t("shortlist.title")}
            </h2>
            <p className="mt-0.5 text-[11px] text-cream-200/70">
              {items.length > 0
                ? t("shortlist.selected", {
                    count: formatNumber(items.length, locale),
                  })
                : t("shortlist.noneSelected")}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/30 text-gold-300 transition hover:bg-gold-500/10 active:scale-95"
            aria-label={t("common.close")}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
              <Heart
                className="h-7 w-7 text-gold-600"
                aria-hidden="true"
              />
            </span>
            <h3 className="font-display text-lg font-bold text-maroon-900">
              {t("shortlist.emptyTitle")}
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              {t("shortlist.emptyDescription")}
            </p>
            <Link
              href="/products"
              onClick={closeDrawer}
              className="btn-maroon mt-6"
            >
              {t("shortlist.browse")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-3">
              <ul className="min-w-0 space-y-2.5">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex min-w-0 gap-3 rounded-2xl border border-gold-500/20 bg-white/80 p-2.5 shadow-sm"
                  >
                    <Link
                      href={`/products/${item.id}`}
                      onClick={closeDrawer}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gold-500/20 bg-maroon-950"
                    >
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/products/${item.id}`}
                        onClick={closeDrawer}
                        className="block truncate text-sm font-semibold text-maroon-900 hover:text-maroon-700"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-0.5 truncate whitespace-nowrap text-[11px] text-ink-soft">
                        {t("common.code")}: {item.code}
                        {item.categoryName
                          ? ` • ${categoryLabel(
                              { name: item.categoryName },
                              locale,
                            )}`
                          : ""}
                      </p>
                      {item.weightOrSpec ? (
                        <p className="mt-1 line-clamp-1 text-[11px] text-ink-soft">
                          {item.weightOrSpec}
                        </p>
                      ) : null}
                      {item.priceNote ? (
                        <p className="mt-1 text-xs font-bold text-maroon-800">
                          {item.priceNote}
                        </p>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-full text-ink-soft transition hover:bg-red-50 hover:text-red-700 active:scale-95"
                      aria-label={t("shortlist.removeAria", {
                        name: item.title,
                      })}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  if (window.confirm(t("shortlist.removeAllConfirm"))) {
                    clear();
                  }
                }}
                className="mt-4 w-full rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
              >
                {t("shortlist.removeAll")}
              </button>
            </div>

            <div className="shrink-0 border-t border-gold-500/25 bg-cream-100 px-4 py-4">
              <p className="mb-3 flex items-start gap-2 text-[11px] leading-5 text-ink-soft">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                {t("shortlist.noPayment")}
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-maroon w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t("shortlist.sendWhatsApp")}
              </a>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-2 w-full rounded-full px-3 py-2 text-xs font-semibold text-maroon-900 transition hover:bg-cream-200/70"
              >
                {t("shortlist.more")}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
