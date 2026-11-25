import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ShortlistDrawer } from "@/components/catalog/ShortlistDrawer";
import { ShortlistHydrator } from "@/components/layout/ShortlistHydrator";
import { TopBar } from "@/components/layout/TopBar";
import {
  getActiveCategories,
  getStoreSettings,
} from "@/lib/data/public";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getStoreJsonLd, getWebsiteJsonLd, JsonLd } from "@/lib/jsonld";
import { getSiteUrl } from "@/lib/supabase/env";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, categories, locale] = await Promise.all([
    getStoreSettings(),
    getActiveCategories(),
    getLocale(),
  ]);

  const siteUrl = getSiteUrl();
  const storeJsonLd = getStoreJsonLd(settings, siteUrl);
  const websiteJsonLd = getWebsiteJsonLd(settings, siteUrl);

  return (
    <div className="flex min-h-screen min-w-0 flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-maroon-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gold-300"
      >
        {translate(locale, "common.skipToContent")}
      </a>

      <JsonLd data={[storeJsonLd, websiteJsonLd]} />

      <TopBar settings={settings} locale={locale} />
      <Navbar settings={settings} categories={categories} locale={locale} />
      <main id="main-content" className="min-w-0 flex-1">
        {children}
      </main>
      <Footer settings={settings} categories={categories} locale={locale} />
      <ShortlistDrawer settings={settings} />
      <ShortlistHydrator />
    </div>
  );
}
