import Link from "next/link";
import { Suspense } from "react";
import { User } from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";
import { BookingListButton } from "@/components/layout/BookingListButton";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchBar } from "@/components/layout/SearchBar";
import { ShortlistButton } from "@/components/layout/ShortlistButton";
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
    <header className="sticky top-0 z-40 border-b border-gold-500/25 bg-cream-50/95 shadow-[0_10px_30px_-24px_rgba(74,4,4,0.5)] backdrop-blur supports-[backdrop-filter]:bg-cream-50/90">
      <div className="container-lux flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:gap-5 lg:py-3.5">
        <div className="flex items-center justify-between gap-3 lg:flex-1 lg:justify-start">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label={`${settings.storeName} ${t("nav.siteHomeAria")}`}
          >
            <Emblem
              id="navbar"
              className="h-12 w-12 shrink-0 transition group-hover:rotate-3 sm:h-14 sm:w-14"
            />
            <span className="min-w-0">
              <span className="block truncate font-display text-xl font-bold leading-tight text-maroon-900 sm:text-2xl">
                {settings.storeName}
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-[10px] font-medium tracking-wide text-gold-700 sm:text-[11px]">
                <span className="hidden h-px w-4 bg-gold-500/70 sm:block" />
                {t("footer.tagline")}
                <span className="hidden h-px w-4 bg-gold-500/70 sm:block" />
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2 lg:hidden">
            <MobileMenu categories={categories} settings={settings} />
          </div>
        </div>

        <div className="w-full lg:max-w-md xl:max-w-lg">
          <SearchBar />
        </div>

        <div className="hidden items-center justify-end gap-3 lg:flex lg:flex-1">
          <Link
            href="/admin"
            className="group inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-xs font-semibold text-maroon-900 transition hover:text-maroon-700"
          >
            <User
              className="h-4 w-4 text-maroon-800 transition group-hover:scale-110"
              aria-hidden="true"
            />
            {t("common.admin")}
          </Link>
          <ShortlistButton
            variant="labelled"
            label={t("shortlist.favorite")}
            className="hidden xl:inline-flex"
          />
          <BookingListButton />
        </div>

        <div className="flex items-center justify-end gap-2 lg:hidden">
          <ShortlistButton />
          <Link
            href="/admin"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-maroon-900/10 bg-white/70 text-maroon-900"
            aria-label={t("nav.adminAria")}
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <Suspense fallback={<DesktopNavFallback locale={locale} />}>
        <DesktopNav categories={categories} />
      </Suspense>
    </header>
  );
}
