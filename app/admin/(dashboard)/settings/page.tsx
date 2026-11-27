import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";

import { ContactSettingsManager } from "@/components/admin/ContactSettingsManager";
import { GoldRatesManager } from "@/components/admin/GoldRatesManager";
import { HeaderNavManager } from "@/components/admin/HeaderNavManager";
import { HeroSliderManager } from "@/components/admin/HeroSliderManager";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getAdminHeroSlides, getAdminSettings } from "@/lib/data/admin";
import { toStoreSettings } from "@/lib/data/public";
import { formatDate, translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminSettings.title"),
    robots: { index: false, follow: false },
  };
}

export default async function AdminSettingsPage() {
  await connection();

  const [row, slides, locale] = await Promise.all([
    getAdminSettings(),
    getAdminHeroSlides(),
    getLocale(),
  ]);
  const settings = toStoreSettings(row);

  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
          {t("admin.eyebrow")}
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
          {t("adminSettings.title")}
        </h1>
        <p className="mt-1 text-xs text-ink-soft">
          {t("adminSettings.subtitle")}
        </p>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-gold-500/30 bg-cream-100/60 p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-maroon-900 text-gold-300">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold text-maroon-900">
              {t("adminAbout.title")}
            </h2>
            <p className="text-xs text-ink-soft">
              {t("adminAbout.subtitle")}
            </p>
          </div>
        </div>
        <Link href="/admin/about" className="btn-gold shrink-0 text-xs">
          {t("adminAbout.title")} {t("adminPages.editTitle")}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <GoldRatesManager
        initialShow={settings.showGoldRates}
        initialRates={settings.goldRates}
      />

      <HeroSliderManager slides={slides} locale={locale} />

      <HeaderNavManager initialNav={settings.headerNav ?? null} locale={locale} />

      <SettingsForm settings={settings} />

      <ContactSettingsManager
        initialSettings={settings.contactSettings}
      />

      <div className="flex flex-col justify-between gap-2 border-t border-maroon-900/10 pt-3 text-[11px] text-ink-soft sm:flex-row sm:items-center">
        <span>
          {t("adminSettings.lastUpdated")}{" "}
          {formatDate(row?.updated_at ?? settings.updatedAt, locale)}
        </span>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-maroon-800 transition hover:text-maroon-700"
        >
          {t("adminSettings.viewSite")}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
