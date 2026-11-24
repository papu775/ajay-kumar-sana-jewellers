"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  User,
  X,
} from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";
import { BookingListButton } from "@/components/layout/BookingListButton";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ShortlistButton } from "@/components/layout/ShortlistButton";
import { NAV_LINKS } from "@/lib/constants";
import { useLocale, useT } from "@/lib/i18n/client";
import {
  categoryLabel,
  localizeStoreText,
} from "@/lib/i18n/dictionary";
import type { Category, StoreSettings } from "@/lib/types";
import { formatPhoneDisplay } from "@/lib/utils";

export function MobileMenu({
  categories,
  settings,
}: {
  categories: Category[];
  settings: StoreSettings;
}) {
  const [open, setOpen] = useState(false);
  const locale = useLocale().locale;
  const t = useT();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon-900/15 bg-white/70 text-maroon-900 transition hover:border-gold-500/50 hover:bg-cream-100 lg:hidden"
        aria-label={t("nav.openMenu")}
        aria-expanded={open}
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-maroon-950/65 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-label={t("nav.closeMenu")}
          />

          <div className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-cream-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gold-500/25 bg-maroon-950 px-4 py-4 text-cream-50">
              <div className="flex items-center gap-3">
                <Emblem id="mobile-menu" className="h-11 w-11" />
                <div>
                  <p className="font-display text-base font-bold text-gold-300">
                    {settings.storeName}
                  </p>
                  <p className="text-[10px] text-cream-200/70">
                    {t("footer.tagline")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/30 text-gold-300 transition hover:bg-gold-500/10"
                aria-label={t("nav.closeMenu")}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                  {t("language.label")}
                </span>
                <LanguageSwitcher />
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2">
                <BookingListButton className="w-full justify-center" />
                <ShortlistButton
                  variant="labelled"
                  label={t("shortlist.favorite")}
                  className="w-full justify-center"
                />
              </div>

              <nav aria-label={t("nav.mobileAria")}>
                <ul className="space-y-1">
                  {NAV_LINKS.filter(
                    (link) => !("hasDropdown" in link && link.hasDropdown),
                  ).map((link) => (
                    <li key={link.key}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-maroon-900 transition hover:bg-cream-200/70"
                      >
                        {t(link.key)}
                        <ChevronRight
                          className="h-4 w-4 text-gold-600"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-5 rounded-2xl border border-gold-500/25 bg-white/70 p-3">
                <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-widest text-gold-700">
                  {t("nav.collection")}
                </p>
                <ul className="grid grid-cols-2 gap-1">
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link
                        href={`/products?category=${category.slug}`}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-2.5 py-2 text-xs font-medium text-maroon-900 transition hover:bg-cream-200/70"
                      >
                        {categoryLabel(category, locale)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center gap-2 rounded-xl border border-maroon-900/10 px-3 py-2.5 text-sm font-semibold text-maroon-900 transition hover:border-gold-500/40 hover:bg-cream-100"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                {t("nav.adminPanel")}
              </Link>
            </div>

            <div className="space-y-2 border-t border-gold-500/20 bg-cream-100 p-4 text-xs text-ink-soft">
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                {localizeStoreText(settings.address, locale)}
              </p>
              <p className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                {localizeStoreText(settings.openingHours, locale)}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:+${settings.whatsappNumber}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-maroon-900/15 bg-white px-3 py-2 font-semibold text-maroon-900"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("common.call")}
                </a>
                <a
                  href={`https://wa.me/${settings.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-maroon-900 px-3 py-2 font-semibold text-gold-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("topbar.whatsapp")}
                </a>
              </div>
              <p className="pt-1 text-center text-[10px] text-ink-soft/80">
                {formatPhoneDisplay(settings.whatsappNumber)}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
