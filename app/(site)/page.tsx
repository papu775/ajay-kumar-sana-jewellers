import type { Metadata } from "next";

import { AboutSection } from "@/components/home/AboutSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { CollectionBanners } from "@/components/home/CollectionBanners";
import { HeroSection } from "@/components/home/HeroSection";
import { OfferRibbon } from "@/components/home/OfferRibbon";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { ServiceHighlights } from "@/components/home/ServiceHighlights";
import { StatsStrip } from "@/components/home/StatsStrip";
import { TrustStrip } from "@/components/home/TrustStrip";
import { getHomepageData } from "@/lib/data/public";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const { settings, showcase, featured, newArrivals } =
    await getHomepageData();

  const bridalImage = showcase.find(
    (category) => category.slug === "bridal",
  )?.image_url;
  const pujaImage = showcase.find(
    (category) => category.slug === "puja",
  )?.image_url;

  return (
    <>
      <HeroSection settings={settings} />
      <TrustStrip />
      <CategoryGrid categories={showcase} />
      <CollectionBanners
        bridalImage={bridalImage}
        pujaImage={pujaImage}
      />
      <ServiceHighlights />
      <OfferRibbon settings={settings} />
      <ProductShowcase
        title="বিশেষভাবে নির্বাচিত গয়না"
        subtitle="আমাদের সংগ্রহ থেকে বাছাই করা কিছু বিশেষ ডিজাইন, যা আপনার পছন্দের তালিকায় যোগ করতে পারেন।"
        products={featured}
        href="/products?featured=1"
        hrefLabel="সব বিশেষ গয়না"
      />
      <ProductShowcase
        title="নতুন সংগ্রহ"
        subtitle="সদ্য আসা নতুন ডিজাইনের গয়না দেখে নিন—প্রতিটি গয়না যত্নে তৈরি ও হলমার্কযুক্ত।"
        products={newArrivals}
        href="/products?sort=new"
        hrefLabel="সব নতুন গয়না"
        tone="plain"
      />
      <AboutSection settings={settings} />
      <StatsStrip />
    </>
  );
}
