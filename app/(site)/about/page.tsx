import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  HandHeart,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { GoldOrnament } from "@/components/brand/GoldOrnament";
import { StatsStrip } from "@/components/home/StatsStrip";
import { getStoreSettings } from "@/lib/data/public";
import { translate, formatNumber } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getBreadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { getSiteUrl } from "@/lib/supabase/env";
import { truncate } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, settings] = await Promise.all([
    getLocale(),
    getStoreSettings(),
  ]);

  const siteUrl = getSiteUrl();
  const isBn = locale === "bn";

  const title = `${translate(locale, "aboutPage.title")} | ${settings.storeName} — Rajbalhat, Hooghly`;
  const description = isBn
    ? `${settings.storeName} — রাজবলহাট, হুগলির ঐতিহ্যবাহী সোনার গয়নার প্রতিষ্ঠান। ৩৫+ বছরের বিশ্বাস, ১০০% হলমার্ক সোনা, পুরাতন সোনা বদল ও কারিগরির অনন্য মেলবন্ধন।`
    : `About ${settings.storeName} — Trusted hallmark gold jewellery store in Rajbalhat, Hooghly with 30+ years of heritage, old gold exchange & bespoke craftsmanship.`;

  const imageUrl = `${siteUrl}/images/storefront.webp`;

  return {
    title,
    description: truncate(description, 160),
    alternates: { canonical: "/about" },
    openGraph: {
      title,
      description: truncate(description, 160),
      url: `${siteUrl}/about`,
      siteName: settings.storeName,
      locale: isBn ? "bn_IN" : "en_IN",
      type: "website",
      images: [
        {
          url: imageUrl,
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
      images: [imageUrl],
    },
  };
}

const VALUES = [
  {
    titleKey: "aboutPage.value.purity.title",
    descriptionKey: "aboutPage.value.purity.description",
    icon: BadgeCheck,
  },
  {
    titleKey: "aboutPage.value.craft.title",
    descriptionKey: "aboutPage.value.craft.description",
    icon: Scissors,
  },
  {
    titleKey: "aboutPage.value.heritage.title",
    descriptionKey: "aboutPage.value.heritage.description",
    icon: Award,
  },
  {
    titleKey: "aboutPage.value.service.title",
    descriptionKey: "aboutPage.value.service.description",
    icon: HandHeart,
  },
] as const;

const JOURNEY = [
  {
    yearKey: "aboutPage.journey.start.year",
    titleKey: "aboutPage.journey.start.title",
    descriptionKey: "aboutPage.journey.start.description",
  },
  {
    yearKey: "aboutPage.journey.grow.year",
    titleKey: "aboutPage.journey.grow.title",
    descriptionKey: "aboutPage.journey.grow.description",
  },
  {
    yearKey: "aboutPage.journey.today.year",
    titleKey: "aboutPage.journey.today.title",
    descriptionKey: "aboutPage.journey.today.description",
  },
] as const;

export default async function AboutPage() {
  const [settings, locale] = await Promise.all([
    getStoreSettings(),
    getLocale(),
  ]);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const siteUrl = getSiteUrl();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t("common.home"), url: siteUrl },
    { name: t("aboutPage.title"), url: `${siteUrl}/about` },
  ]);

  return (
    <div className="bg-cream-50">
      <JsonLd data={breadcrumbJsonLd} />
      <section className="page-header border-b border-gold-500/25 bg-cream-motif">
        <div className="container-lux py-10 text-center sm:py-14">
          <div className="mb-3 flex justify-center">
            <GoldOrnament className="h-5 w-44 text-gold-600 sm:w-52" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
            {t("aboutPage.eyebrow")}
          </p>
          <h1 className="mt-2 break-words font-display text-2xl font-bold text-maroon-900 sm:text-4xl lg:text-5xl">
            {t("aboutPage.title")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-ink-soft sm:text-base">
            {t("aboutPage.description")}
          </p>
        </div>
      </section>

      <section className="container-lux grid min-w-0 items-center gap-9 py-12 lg:grid-cols-2 lg:gap-12">
        <div className="relative min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-500/35 shadow-lux">
            <Image
              src="/images/storefront.webp"
              alt={t("aboutPage.imageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-2 rounded-2xl border border-gold-500/35 bg-maroon-950 px-5 py-4 text-center shadow-xl">
            <p className="font-display text-2xl font-bold text-gold-300">
              {t("aboutPage.years")}
            </p>
            <p className="text-[10px] text-cream-200/70">
              {t("aboutPage.yearsLabel")}
            </p>
          </div>
        </div>

        <div className="min-w-0">
          <SectionHeading
            title={t("aboutPage.heading")}
            align="left"
            className="mb-5"
          />
          <div className="space-y-3.5 text-sm leading-7 text-ink-soft sm:text-[15px]">
            <p>
              <span className="font-semibold text-maroon-900">
                {settings.storeName}
              </span>{" "}
              — {t("aboutPage.p1")}
            </p>
            <p>{t("aboutPage.p2")}</p>
            <p>{t("aboutPage.p3")}</p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gold-500/25 bg-cream-100/70 p-3">
              <p className="font-display text-xl font-bold text-maroon-900">
                {t("stats.customers.value")}
              </p>
              <p className="text-[11px] text-ink-soft">
                {t("aboutPage.customers")}
              </p>
            </div>
            <div className="rounded-xl border border-gold-500/25 bg-cream-100/70 p-3">
              <p className="font-display text-xl font-bold text-maroon-900">
                {t("stats.designs.value")}
              </p>
              <p className="text-[11px] text-ink-soft">
                {t("aboutPage.designs")}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/contact" className="btn-maroon">
              {t("aboutPage.contact")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-cream-motif py-12 sm:py-14">
        <div className="container-lux">
          <SectionHeading
            title={t("aboutPage.valuesTitle")}
            subtitle={t("aboutPage.valuesSubtitle")}
          />
          <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.titleKey}
                  className="rounded-2xl border border-gold-500/20 bg-cream-50 p-5 text-center shadow-[0_16px_36px_-32px_rgba(38,4,9,0.55)] transition hover:-translate-y-0.5 hover:border-gold-500/45"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-3 font-display text-base font-bold text-maroon-900">
                    {t(value.titleKey)}
                  </h2>
                  <p className="mt-2 text-xs leading-6 text-ink-soft">
                    {t(value.descriptionKey)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-lux py-12 sm:py-14">
        <SectionHeading
          title={t("aboutPage.journeyTitle")}
          subtitle={t("aboutPage.journeySubtitle")}
        />
        <div className="grid min-w-0 gap-4 md:grid-cols-3">
          {JOURNEY.map((step, index) => (
            <div
              key={step.titleKey}
              className="relative min-w-0 rounded-2xl border border-gold-500/20 bg-cream-50 p-5"
            >
              <span className="absolute right-4 top-3 font-display text-4xl font-bold text-gold-500/15">
                {formatNumber(String(index + 1).padStart(2, "0"), locale)}
              </span>
              <span className="badge-gold">{t(step.yearKey)}</span>
              <h2 className="mt-3 font-display text-base font-bold text-maroon-900">
                {t(step.titleKey)}
              </h2>
              <p className="mt-2 text-xs leading-6 text-ink-soft">
                {t(step.descriptionKey)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream-motif py-12 sm:py-14">
        <div className="container-lux">
          <div className="mx-auto max-w-3xl rounded-2xl border border-gold-500/30 bg-maroon-radial p-6 text-center text-cream-50 shadow-lux sm:p-9">
            <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/35 bg-gold-500/10 text-gold-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-bold text-gold-300 sm:text-3xl">
              {t("aboutPage.ctaTitle")}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-cream-200/80">
              {t("aboutPage.ctaDescription")}
            </p>
            <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t("aboutPage.talkWhatsApp")}
              </a>
              <Link href="/products" className="btn-outline-gold">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t("aboutPage.viewCollection")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <StatsStrip locale={locale} />
    </div>
  );
}
