import type { Metadata } from "next";
import { connection } from "next/server";

import { AboutSettingsForm } from "@/components/admin/AboutSettingsForm";
import { getAdminAboutSettings } from "@/lib/data/admin";
import { toAboutSettings } from "@/lib/data/public";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminAbout.title"),
    robots: { index: false, follow: false },
  };
}

export default async function AdminAboutPage() {
  await connection();

  const [row, locale] = await Promise.all([
    getAdminAboutSettings(),
    getLocale(),
  ]);

  const settings = toAboutSettings(row);

  return (
    <div className="space-y-5">
      <AboutSettingsForm settings={settings} locale={locale} />
    </div>
  );
}
