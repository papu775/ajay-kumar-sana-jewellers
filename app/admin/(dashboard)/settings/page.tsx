import type { Metadata } from "next";
import { connection } from "next/server";
import { ExternalLink } from "lucide-react";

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

      <HeroSliderManager slides={slides} locale={locale} />

      <HeaderNavManager initialNav={settings.headerNav ?? null} locale={locale} />

      <SettingsForm settings={settings} />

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
