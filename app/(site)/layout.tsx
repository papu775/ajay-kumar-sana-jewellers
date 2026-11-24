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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: settings.storeName,
    description:
      "রাজবলহাট, হুগলির বিশ্বস্ত সোনার গয়নার প্রতিষ্ঠান। হলমার্ক সোনা, বিয়ের গয়না, পূজা কালেকশন, পুরাতন সোনা বদল ও EMI সুবিধা।",
    image: "/images/hero.webp",
    telephone: `+${settings.whatsappNumber}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: "Rajbalhat",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    openingHours: settings.openingHours,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
  };

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-maroon-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gold-300"
      >
        {translate(locale, "common.skipToContent")}
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <TopBar settings={settings} locale={locale} />
      <Navbar settings={settings} categories={categories} locale={locale} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} categories={categories} locale={locale} />
      <ShortlistDrawer settings={settings} />
      <ShortlistHydrator />
    </div>
  );
}
