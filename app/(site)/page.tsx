import type { Metadata } from "next";

import { AboutSection } from "@/components/home/AboutSection";
import { BridalHeritageShowcase } from "@/components/home/BridalHeritageShowcase";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { CollectionBanners } from "@/components/home/CollectionBanners";
import { CustomerTestimonials } from "@/components/home/CustomerTestimonials";
import { DailyWearSection } from "@/components/home/DailyWearSection";
import { HeroSection } from "@/components/home/HeroSection";
import { OfferRibbon } from "@/components/home/OfferRibbon";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { PurityAssurance } from "@/components/home/PurityAssurance";
import { ServiceHighlights } from "@/components/home/ServiceHighlights";
import { StatsStrip } from "@/components/home/StatsStrip";
import { TrustStrip } from "@/components/home/TrustStrip";
import {
  getAboutSettings,
  getCustomerReviews,
  getHeroSlides,
  getHomepageData,
  getStoreSettings,
} from "@/lib/data/public";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getStoreJsonLd, JsonLd } from "@/lib/jsonld";
import { getSiteUrl } from "@/lib/supabase/env";
import { truncate } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, settings, slides] = await Promise.all([
    getLocale(),
    getStoreSettings(),
    getHeroSlides(),
  ]);

  const siteUrl = getSiteUrl();
  const isBn = locale === "bn";

  const title = isBn
    ? `${settings.storeName} | বিশ্বাসের গয়না, প্রজন্মের সঙ্গী (রাজবলহাট)`
    : `${settings.storeName} | Trusted Hallmark Gold Jewellery in Rajbalhat, Hooghly`;

  const description = isBn
    ? `${settings.storeName} — রাজবলহাট, হুগলির বিশ্বস্ত সোনার প্রতিষ্ঠান। ১০০% হলমার্ক সোনার নেকলেস, বালা, কানের দুল, আংটি, চুড়ি ও ব্রাইডাল কালেকশন। পুরাতন সোনা বদল, কাস্টম অর্ডার ও জিরো-পেমেন্ট হোয়াটসঅ্যাপ ইনকোয়ারি সুবিধা।`
    : `${settings.storeName} — Trusted jeweller in Rajbalhat, Hooghly. 100% BIS hallmark gold jewellery, bridal collection, old gold exchange, custom orders & zero-payment WhatsApp inquiry.`;

  const heroImageUrl = slides[0]?.imageUrl || "/images/hero.webp";
  const heroImage = heroImageUrl.startsWith("http")
    ? heroImageUrl
    : `${siteUrl}${heroImageUrl}`;

  return {
    title,
    description: truncate(description, 160),
    keywords: [
      settings.storeName,
      "Ajay Kumar Sana Jewellers",
      "অজয় কুমার সানা জুয়েলার্স",
      "রাজবলহাট জুয়েলার্স",
      "হুগলি সোনার দোকান",
      "Rajbalhat gold jewellery",
      "hallmark gold Hooghly",
      "old gold exchange Rajbalhat",
      "bengali bridal jewellery",
      "zero payment jewellery inquiry",
    ],
    alternates: {
      canonical: "/",
      languages: {
        "bn-IN": "/",
        "en-IN": "/",
      },
    },
    openGraph: {
      title,
      description: truncate(description, 160),
      url: siteUrl,
      siteName: settings.storeName,
      locale: isBn ? "bn_IN" : "en_IN",
      type: "website",
      images: [
        {
          url: heroImage,
          width: 1200,
          height: 630,
          alt: settings.storeName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: truncate(description, 160),
      images: [heroImage],
    },
  };
}

export default async function HomePage() {
  const [
    locale,
    { settings, showcase, featured, newArrivals, dailyWear, heroSlides, offers },
    about,
    reviews,
  ] = await Promise.all([
    getLocale(),
    getHomepageData(),
    getAboutSettings(),
    getCustomerReviews(),
  ]);

  const siteUrl = getSiteUrl();
  const storeJsonLd = getStoreJsonLd(
    settings,
    siteUrl,
    heroSlides[0]?.imageUrl,
  );

  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  const bridalImage = showcase.find(
    (category) => category.slug === "bridal",
  )?.image_url;
  const pujaImage = showcase.find(
    (category) => category.slug === "puja",
  )?.image_url;

  return (
    <>
      <JsonLd data={storeJsonLd} />
      <HeroSection settings={settings} slides={heroSlides} locale={locale} />
      <TrustStrip locale={locale} />
      <CategoryGrid categories={showcase} locale={locale} />
      <BridalHeritageShowcase settings={settings} />
      <DailyWearSection products={dailyWear} locale={locale} />
      <CollectionBanners
        bridalImage={bridalImage}
        pujaImage={pujaImage}
        locale={locale}
      />
      <PurityAssurance />
      <ServiceHighlights locale={locale} />
      <OfferRibbon settings={settings} offers={offers} locale={locale} />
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
      <CustomerTestimonials
        reviews={reviews}
        isEnabled={settings.showReviews !== false}
      />
      <AboutSection settings={settings} about={about} locale={locale} />
      <StatsStrip locale={locale} />
    </>
  );
}
