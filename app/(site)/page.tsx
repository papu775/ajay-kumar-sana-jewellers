import type { Metadata } from "next";

import { AboutSection } from "@/components/home/AboutSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { CollectionBanners } from "@/components/home/CollectionBanners";
import { DailyWearSection } from "@/components/home/DailyWearSection";
import { HeroSection } from "@/components/home/HeroSection";
import { OfferRibbon } from "@/components/home/OfferRibbon";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { ServiceHighlights } from "@/components/home/ServiceHighlights";
import { StatsStrip } from "@/components/home/StatsStrip";
import { TrustStrip } from "@/components/home/TrustStrip";
import { getHomepageData } from "@/lib/data/public";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [locale, { settings, showcase, featured, newArrivals, dailyWear }] =
    await Promise.all([getLocale(), getHomepageData()]);

  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  const bridalImage = showcase.find(
    (category) => category.slug === "bridal",
  )?.image_url;
  const pujaImage = showcase.find(
    (category) => category.slug === "puja",
  )?.image_url;

  return (
    <>
      <HeroSection settings={settings} locale={locale} />
      <TrustStrip locale={locale} />
      <CategoryGrid categories={showcase} locale={locale} />
      <DailyWearSection products={dailyWear} locale={locale} />
      <CollectionBanners
        bridalImage={bridalImage}
        pujaImage={pujaImage}
        locale={locale}
      />
      <ServiceHighlights locale={locale} />
      <OfferRibbon settings={settings} locale={locale} />
      <ProductShowcase
        title={t("homeShowcase.featured.title")}
        subtitle={t("homeShowcase.featured.subtitle")}
        products={featured}
        href="/products?featured=1"
        hrefLabel={t("homeShowcase.featured.cta")}
        locale={locale}
      />
      <ProductShowcase
        title={t("homeShowcase.new.title")}
        subtitle={t("homeShowcase.new.subtitle")}
        products={newArrivals}
        href="/products?sort=new"
        hrefLabel={t("homeShowcase.new.cta")}
        tone="plain"
        locale={locale}
      />
      <AboutSection settings={settings} locale={locale} />
      <StatsStrip locale={locale} />
    </>
  );
}
