import Link from "next/link";
import { Suspense } from "react";
import { Phone } from "lucide-react";

import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchBar } from "@/components/layout/SearchBar";
import { ShortlistButton } from "@/components/layout/ShortlistButton";
import { StoreLogo } from "@/components/brand/StoreLogo";
import { DEFAULT_NAV_ITEMS } from "@/lib/constants";
import { translate, type Locale } from "@/lib/i18n/dictionary";
import type { Category, NavItem, StoreSettings } from "@/lib/types";
import { formatPhoneDisplay } from "@/lib/utils";

function DesktopNavFallback({
  locale,
  headerNav,
}: {
  locale: Locale;
  headerNav?: NavItem[] | null;
}) {
  const items = (headerNav && headerNav.length > 0 ? headerNav : DEFAULT_NAV_ITEMS).filter(
    (item) => item.isVisible !== false,
  );

  return (
    <nav
      aria-label={translate(locale, "nav.mainAria")}
      className="hidden border-y border-gold-500/35 bg-gradient-to-r from-maroon-950 via-maroon-800 to-maroon-950 lg:block"
    >
      <div className="container-lux flex h-12 items-center">
        <ul className="flex items-center gap-0.5">
          {items.map((link) => (
            <li key={link.id}>
              <Link
                href={link.href}
                className="inline-flex h-12 items-center px-3 text-[13px] font-medium tracking-wide text-cream-100/90 transition hover:text-gold-300"
              >
                {locale === "bn" ? link.labelBn : link.labelEn || link.labelBn}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function Navbar({
  settings,
  categories,
  locale,
}: {
  settings: StoreSettings;
  categories: Category[];
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <header className="sticky top-0 z-40 w-full max-w-full border-b border-gold-500/30 bg-cream-50/95 shadow-[0_12px_34px_-28px_rgba(38,4,9,0.7)] backdrop-blur supports-[backdrop-filter]:bg-cream-50/92">
      <div className="h-0.5 bg-gradient-to-r from-transparent via-gold-500/70 to-transparent" />

      <div className="container-lux flex min-w-0 flex-col gap-2.5 py-2.5 lg:flex-row lg:items-center lg:gap-4 lg:py-3.5">
        <div className="flex min-w-0 items-center justify-between gap-2 sm:gap-3 lg:flex-1 lg:justify-start">
          <Link
            href="/"
            className="group flex min-w-0 max-w-full items-center gap-2.5 sm:gap-3"
            aria-label={`${settings.storeName} ${t("nav.siteHomeAria")}`}
          >
            <StoreLogo
              logoUrl={settings.logoUrl}
              storeName={settings.storeName}
              id="navbar"
              className="h-11 w-11 shrink-0 shadow-[0_6px_18px_-8px_rgba(38,4,9,0.65)] ring-1 ring-gold-500/30 ring-offset-2 ring-offset-cream-50 transition group-hover:rotate-3 sm:h-[3.25rem] sm:w-[3.25rem] lg:h-[4.25rem] lg:w-[4.25rem]"
            />
            <span className="min-w-0 flex-1">
              <span className="text-brand-wordmark block truncate font-display text-base font-bold leading-tight tracking-tight sm:text-xl lg:text-[1.55rem] xl:text-[1.8rem]">
                {settings.storeName}
              </span>
              <span className="mt-1 flex min-w-0 items-center gap-1.5 truncate text-[9px] font-semibold tracking-[0.14em] text-gold-700 sm:text-[10px] sm:tracking-[0.18em]">
                <span className="h-px w-3 shrink-0 bg-gradient-to-r from-transparent to-gold-500 sm:w-5" />
                <span className="truncate">{t("footer.tagline")}</span>
                <span className="h-px w-3 shrink-0 bg-gradient-to-l from-transparent to-gold-500 sm:w-5" />
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
            <ShortlistButton label={t("shortlist.bookingList")} />
            <MobileMenu categories={categories} settings={settings} />
          </div>
        </div>

        <div className="w-full min-w-0 max-w-full shrink-0 lg:max-w-[17.5rem] xl:max-w-md">
          <SearchBar />
        </div>

        <div className="hidden shrink-0 items-center justify-end gap-2 whitespace-nowrap lg:flex lg:min-w-0">
          <a
            href={`tel:+${settings.whatsappNumber}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-maroon-900/15 bg-white/70 px-3.5 py-2 text-xs font-semibold text-maroon-900 transition hover:border-gold-500/50 hover:bg-cream-100"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-maroon-800 text-gold-300">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-700">
                {t("common.call")}
              </span>
              <span>{formatPhoneDisplay(settings.whatsappNumber)}</span>
            </span>
          </a>
          <ShortlistButton
            variant="labelled"
            label={t("shortlist.favorite")}
            className="shrink-0 whitespace-nowrap"
          />
        </div>
      </div>

      <div className="container-lux">
        <div className="gold-rule" />
      </div>

      <Suspense
        fallback={
          <DesktopNavFallback
            locale={locale}
            headerNav={settings.headerNav}
          />
        }
      >
        <DesktopNav
          categories={categories}
          headerNav={settings.headerNav}
        />
      </Suspense>
    </header>
  );
}
