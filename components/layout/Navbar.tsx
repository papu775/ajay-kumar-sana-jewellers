import Link from "next/link";
import { Suspense } from "react";

import { BookingListButton } from "@/components/layout/BookingListButton";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchBar } from "@/components/layout/SearchBar";
import { ShortlistButton } from "@/components/layout/ShortlistButton";
import { StoreLogo } from "@/components/brand/StoreLogo";
import { NAV_LINKS } from "@/lib/constants";
import { translate, type Locale } from "@/lib/i18n/dictionary";
import type { Category, StoreSettings } from "@/lib/types";

function DesktopNavFallback({ locale }: { locale: Locale }) {
  return (
    <nav
      aria-label={translate(locale, "nav.mainAria")}
      className="hidden border-y border-gold-500/35 bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 lg:block"
    >
      <div className="container-lux flex h-12 items-center">
        <ul className="flex items-center gap-0.5">
          {NAV_LINKS.slice(0, 7).map((link) => (
            <li key={link.key}>
              <Link
                href={link.href}
                className="inline-flex h-12 items-center px-3 text-[13px] font-medium tracking-wide text-cream-100/90 transition hover:text-gold-300"
              >
                {translate(locale, link.key)}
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
    <header className="sticky top-0 z-40 w-full max-w-full border-b border-gold-500/25 bg-cream-50/95 shadow-[0_10px_30px_-24px_rgba(74,4,4,0.5)] backdrop-blur supports-[backdrop-filter]:bg-cream-50/90">
      <div className="container-lux flex min-w-0 flex-col gap-2 py-2 lg:flex-row lg:items-center lg:gap-5 lg:py-3">
        <div className="flex min-w-0 items-center justify-between gap-2 sm:gap-3 lg:flex-1 lg:justify-start">
          <Link
            href="/"
            className="group flex min-w-0 max-w-full items-center gap-2.5"
            aria-label={`${settings.storeName} ${t("nav.siteHomeAria")}`}
          >
            <StoreLogo
              logoUrl={settings.logoUrl}
              storeName={settings.storeName}
              id="navbar"
              className="h-10 w-10 shrink-0 transition group-hover:rotate-3 sm:h-12 sm:w-12 lg:h-14 lg:w-14"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-base font-bold leading-tight text-maroon-900 sm:text-xl lg:text-xl xl:text-2xl">
                {settings.storeName}
              </span>
              <span className="mt-0.5 flex min-w-0 items-center gap-1 truncate text-[10px] font-medium tracking-wide text-gold-700 sm:text-[11px]">
                <span className="hidden h-px w-4 shrink-0 bg-gold-500/70 sm:block" />
                <span className="truncate">{t("footer.tagline")}</span>
                <span className="hidden h-px w-4 shrink-0 bg-gold-500/70 sm:block" />
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
            <ShortlistButton label={t("shortlist.bookingList")} />
            <MobileMenu categories={categories} settings={settings} />
          </div>
        </div>

        <div className="w-full min-w-0 max-w-full shrink-0 lg:max-w-sm xl:max-w-md">
          <SearchBar />
        </div>

        <div className="hidden shrink-0 items-center justify-end gap-3 whitespace-nowrap lg:flex lg:min-w-0">
          <ShortlistButton
            variant="labelled"
            label={t("shortlist.favorite")}
            className="hidden shrink-0 whitespace-nowrap xl:inline-flex"
          />
          <BookingListButton className="shrink-0 whitespace-nowrap" />
        </div>
      </div>

      <Suspense fallback={<DesktopNavFallback locale={locale} />}>
        <DesktopNav categories={categories} />
      </Suspense>
    </header>
  );
}
