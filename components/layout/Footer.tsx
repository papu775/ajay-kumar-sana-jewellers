import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";


import { StoreLogo } from "@/components/brand/StoreLogo";
import { GoldOrnament } from "@/components/brand/GoldOrnament";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { cmsPageTitle } from "@/lib/cms";
import { NAV_LINKS } from "@/lib/constants";
import { getCurrentYear } from "@/lib/data/time";
import {
  categoryLabel,
  formatNumber,
  localizeStoreText,
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";
import type { Category, CmsPage, StoreSettings } from "@/lib/types";
import { formatPhoneDisplay } from "@/lib/utils";

export async function Footer({
  settings,
  categories,
  pages,
  locale,
}: {
  settings: StoreSettings;
  categories: Category[];
  pages: CmsPage[];
  locale: Locale;
}) {
  const year = await getCurrentYear();
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <footer className="bg-maroon-motif text-cream-100">
      <div className="gold-rule" />

      <div className="container-lux flex justify-center pt-8">
        <GoldOrnament className="h-5 w-52 text-gold-500/85" />
      </div>

      <div className="container-lux grid min-w-0 gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-10">
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-3">
            <StoreLogo
              logoUrl={settings.logoUrl}
              storeName={settings.storeName}
              id="footer"
              className="h-16 w-16 shrink-0 ring-1 ring-gold-500/30 ring-offset-2 ring-offset-maroon-950"
            />
            <div className="min-w-0">
              <p className="break-words font-display text-lg font-bold leading-tight text-gold-300">
                {settings.storeName}
              </p>
              <p className="mt-1 break-words text-[10px] tracking-wide text-cream-200/70">
                {t("footer.tagline")}
              </p>
            </div>
          </div>
          <p className="mt-4 break-words text-sm leading-7 text-cream-200/75">
            {t("footer.about")}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 px-3 py-1.5 text-xs font-semibold text-gold-300 transition hover:bg-gold-500/10"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {t("common.whatsapp")}
            </a>
            <a
              href={`tel:+${settings.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-cream-200/20 px-3 py-1.5 text-xs font-semibold text-cream-100 transition hover:bg-cream-100/10"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {t("common.call")}
            </a>
          </div>
          <LanguageSwitcher variant="dark" className="mt-3 max-w-full" />
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-base font-bold text-gold-300">
            {t("footer.quickLinks")}
          </h3>
          <div className="gold-line mt-2 w-12" />
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="text-sm text-cream-200/75 transition hover:text-gold-300"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
            {pages.map((page) => (
              <li key={page.id}>
                <Link
                  href={`/${page.slug}`}
                  className="text-sm text-cream-200/75 transition hover:text-gold-300"
                >
                  {cmsPageTitle(page, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-base font-bold text-gold-300">
            {t("footer.collection")}
          </h3>
          <div className="gold-line mt-2 w-12" />
          <ul className="mt-4 space-y-2.5">
            {categories.slice(0, 8).map((category) => (
              <li key={category.id}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="text-sm text-cream-200/75 transition hover:text-gold-300"
                >
                  {categoryLabel(category, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-base font-bold text-gold-300">
            {t("footer.address")}
          </h3>
          <div className="gold-line mt-2 w-12" />
          <ul className="mt-4 space-y-3 text-sm text-cream-200/75">
            <li className="flex items-start gap-2">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                {localizeStoreText(settings.address, locale)}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                {localizeStoreText(settings.openingHours, locale)}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <a
                href={`tel:+${settings.whatsappNumber}`}
                className="transition hover:text-gold-300"
              >
                {formatPhoneDisplay(settings.whatsappNumber)}
              </a>
            </li>
          </ul>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Rajbalhat+Hooghly+West+Bengal"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gold-300 transition hover:text-gold-400"
          >
            {t("footer.viewMaps")}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-gold-500/15">
        <div className="container-lux flex min-w-0 flex-col items-center justify-between gap-2 py-4 text-center text-[11px] text-cream-200/55 sm:flex-row sm:text-left">
          <p className="min-w-0 break-words">
            © {formatNumber(year, locale)} {settings.storeName}.{" "}
            {t("footer.rights")}
          </p>
          <p className="min-w-0 break-words">{t("footer.note")}</p>
        </div>
      </div>
    </footer>
  );
}
