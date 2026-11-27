"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Crown,
  Heart,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { useLocale, useT } from "@/lib/i18n/client";
import type { StoreSettings } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type BridalTab = "sitahar" | "kanbala" | "bala" | "ratanchur";

export function BridalHeritageShowcase({
  settings,
}: {
  settings: StoreSettings;
}) {
  const t = useT();
  const { locale } = useLocale();
  const [activeTab, setActiveTab] = useState<BridalTab>("sitahar");

  const bridalItems: Record<
    BridalTab,
    {
      titleKey: "bridalHeritage.sitahar";
      descKey: "bridalHeritage.sitaharDesc";
      imageUrl: string;
      categorySlug: string;
      tagBn: string;
      tagEn: string;
    }
  > = {
    sitahar: {
      titleKey: "bridalHeritage.sitahar",
      descKey: "bridalHeritage.sitaharDesc",
      imageUrl: "/images/bridal.webp",
      categorySlug: "necklace",
      tagBn: "রাজকীয় ব্রাইডাল নেকলেস ও সীতাহার",
      tagEn: "Royal Bridal Sitahar & Necklaces",
    },
    kanbala: {
      titleKey: "bridalHeritage.sitahar", // fallback typed
      descKey: "bridalHeritage.sitaharDesc",
      imageUrl: "/images/categories/earrings.webp",
      categorySlug: "earrings",
      tagBn: "ঐতিহ্যবাহী ময়ূর কানবালা ও ঝুমকো",
      tagEn: "Traditional Peacock Kanbala & Jhumkas",
    },
    bala: {
      titleKey: "bridalHeritage.sitahar",
      descKey: "bridalHeritage.sitaharDesc",
      imageUrl: "/images/categories/bala.webp",
      categorySlug: "bala",
      tagBn: "খাঁটি সোনার বালা, বাউটি ও চুড়ি",
      tagEn: "Hallmarked 22K Bala, Bauti & Bangles",
    },
    ratanchur: {
      titleKey: "bridalHeritage.sitahar",
      descKey: "bridalHeritage.sitaharDesc",
      imageUrl: "/images/categories/rings.webp",
      categorySlug: "rings",
      tagBn: "সূক্ষ্ম রতনচূড় ও কনের আংটি",
      tagEn: "Artisan Ratanchur & Statement Rings",
    },
  };

  const activeData = bridalItems[activeTab];

  const waHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    locale === "bn"
      ? `নমস্কার, আমি অজয় কুমার সানা জুয়েলার্স থেকে ব্রাইডাল কালেকশন (${locale === "bn" ? activeData.tagBn : activeData.tagEn}) সম্পর্কে জানতে ও কনের গয়নার পরামর্শ নিতে চাই।`
      : `Hello, I would like to inquire about your Bridal Collection (${activeData.tagEn}) and book a consultation at Ajay Kumar Sana Jewellers.`,
  );

  return (
    <section className="relative overflow-hidden bg-maroon-radial py-14 sm:py-20 text-cream-50 border-y border-gold-500/35">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(238,202,99,0.15),transparent_40%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(238,202,99,0.12),transparent_40%)] pointer-events-none" />

      <div className="container-lux relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-bold tracking-widest text-gold-300 uppercase mb-3">
            <Crown className="h-3.5 w-3.5 text-gold-400" />
            <span>{t("bridalHeritage.eyebrow")}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-gold-gradient text-gold-shadow leading-tight">
            {t("bridalHeritage.title")}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-cream-200/80 leading-relaxed max-w-2xl mx-auto">
            {t("bridalHeritage.subtitle")}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {(
            [
              { id: "sitahar", label: t("bridalHeritage.sitahar") },
              { id: "kanbala", label: t("bridalHeritage.kanbala") },
              { id: "bala", label: t("bridalHeritage.bala") },
              { id: "ratanchur", label: t("bridalHeritage.ratanchur") },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isSelected
                    ? "bg-gradient-to-r from-gold-400 to-gold-500 text-maroon-950 shadow-gold scale-105"
                    : "border border-gold-500/30 bg-maroon-950/60 text-gold-200/90 hover:border-gold-400/60 hover:text-gold-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Featured Card */}
        <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-gold-500/35 bg-maroon-950/80 p-6 sm:p-10 shadow-2xl backdrop-blur-md lg:grid-cols-2">
          {/* Visual Showcase */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-gold-500/40 shadow-lux">
            <Image
              src={activeData.imageUrl}
              alt={locale === "bn" ? activeData.tagBn : activeData.tagEn}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-maroon-950/80 px-3 py-1 text-[11px] font-bold text-gold-300 backdrop-blur">
              <Sparkles className="h-3 w-3 text-gold-400" />
              <span>100% BIS 916 Hallmark</span>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="font-display text-lg sm:text-xl font-bold text-gold-200">
                {locale === "bn" ? activeData.tagBn : activeData.tagEn}
              </p>
            </div>
          </div>

          {/* Details & Action */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
              <Crown className="h-4 w-4" />
              <span>{locale === "bn" ? "হস্তনির্মিত রাজকীয় কারিগরি" : "Handcrafted Bengali Royal Finish"}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-gold-300 leading-snug">
              {locale === "bn" ? activeData.tagBn : activeData.tagEn}
            </h3>

            <p className="text-sm sm:text-base text-cream-100/85 leading-relaxed">
              {locale === "bn"
                ? "বাঙালি পরিবারের পরম শুভ মুহূর্তে কনের রূপকে পূর্ণতা দিতে আমাদের বিশেষ ব্রাইডাল সেট। হালকা থেকে ভারী—আপনার রুচি ও বাজেট অনুযায়ী প্রতিটি গয়না তৈরি হয় সর্বোচ্চ বিশুদ্ধতার হলমার্ক সোনায়।"
                : "Handcrafted with generational mastery to make the bride radiate elegance on her auspicious day. Custom weight, tailored designs, and 100% hallmark purity guaranteed."}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              <div className="rounded-xl border border-gold-500/25 bg-gold-500/5 p-3">
                <span className="block font-bold text-gold-300 mb-0.5">
                  {locale === "bn" ? "কাস্টম অর্ডার" : "Custom Tailoring"}
                </span>
                <span className="text-cream-200/70">
                  {locale === "bn" ? "পছন্দের ছবি বা নকশা দেখে নিখুঁত তৈরি" : "Crafted from your dream reference photos"}
                </span>
              </div>
              <div className="rounded-xl border border-gold-500/25 bg-gold-500/5 p-3">
                <span className="block font-bold text-gold-300 mb-0.5">
                  {locale === "bn" ? "পুরাতন সোনা বদল" : "Old Gold Exchange"}
                </span>
                <span className="text-cream-200/70">
                  {locale === "bn" ? "পুরনো গয়নায় ১০০% ন্যায্য বাজার দর" : "Full transparent value for heritage jewellery"}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link
                href={`/products?category=${activeData.categorySlug}`}
                className="btn-gold flex items-center justify-center gap-2"
              >
                <span>{locale === "bn" ? "এই ক্যাটাগরির গয়না দেখুন" : "Explore Designs"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t("bridalHeritage.consultBtn")}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
