import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Gem,
  HandHeart,
  Heart,
  MapPin,
  MessageCircle,
  Scissors,
  Shield,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { GoldOrnament } from "@/components/brand/GoldOrnament";
import { StatsStrip } from "@/components/home/StatsStrip";
import { getAboutSettings, getStoreSettings } from "@/lib/data/public";
import { translate, formatNumber } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getBreadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { getSiteUrl } from "@/lib/supabase/env";
import { truncate } from "@/lib/utils";

const ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>
> = {
  shield: ShieldCheck,
  scissors: Scissors,
  award: Award,
  heart: HandHeart,
  gem: Gem,
  crown: Award,
  sparkles: Sparkles,
  store: Store,
  users: Users,
  "map-pin": MapPin,
};

export async function generateMetadata(): Promise<Metadata> {
  const [locale, settings, about] = await Promise.all([
    getLocale(),
    getStoreSettings(),
    getAboutSettings(),
  ]);

  const siteUrl = getSiteUrl();
  const isBn = locale === "bn";

  const pageTitle = (isBn ? about.titleBn : about.titleEn) || about.titleBn;
  const pageDesc = (isBn ? about.descriptionBn : about.descriptionEn) || about.descriptionBn;

  const title = `${pageTitle} | ${settings.storeName} — Rajbalhat, Hooghly`;
  const description = pageDesc;

  const imageUrl = about.imageUrl.startsWith("http")
    ? about.imageUrl
    : `${siteUrl}${about.imageUrl}`;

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

export default async function AboutPage() {
  const [settings, locale, about] = await Promise.all([
    getStoreSettings(),
    getLocale(),
    getAboutSettings(),
  ]);
  const isBn = locale === "bn";
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const siteUrl = getSiteUrl();

  const eyebrow = (isBn ? about.eyebrowBn : about.eyebrowEn) || about.eyebrowBn;
  const pageTitle = (isBn ? about.titleBn : about.titleEn) || about.titleBn;
  const pageDescription = (isBn ? about.descriptionBn : about.descriptionEn) || about.descriptionBn;

  const yearsBadge = (isBn ? about.yearsBadgeBn : about.yearsBadgeEn) || about.yearsBadgeBn;
  const yearsLabel = (isBn ? about.yearsLabelBn : about.yearsLabelEn) || about.yearsLabelBn;
  const storyHeading = (isBn ? about.storyHeadingBn : about.storyHeadingEn) || about.storyHeadingBn;
  const storyP1 = (isBn ? about.storyP1Bn : about.storyP1En) || about.storyP1Bn;
  const storyP2 = (isBn ? about.storyP2Bn : about.storyP2En) || about.storyP2Bn;
  const storyP3 = (isBn ? about.storyP3Bn : about.storyP3En) || about.storyP3Bn;

  const stat1Value = (isBn ? about.stat1ValueBn : about.stat1ValueEn) || about.stat1ValueBn || t("stats.customers.value");
  const stat1Label = (isBn ? about.stat1LabelBn : about.stat1LabelEn) || about.stat1LabelBn || t("aboutPage.customers");
  const stat2Value = (isBn ? about.stat2ValueBn : about.stat2ValueEn) || about.stat2ValueBn || t("stats.designs.value");
  const stat2Label = (isBn ? about.stat2LabelBn : about.stat2LabelEn) || about.stat2LabelBn || t("aboutPage.designs");

  const valuesHeading = (isBn ? about.valuesTitleBn : about.valuesTitleEn) || about.valuesTitleBn || t("aboutPage.valuesTitle");
  const valuesSubtitle = (isBn ? about.valuesSubtitleBn : about.valuesSubtitleEn) || about.valuesSubtitleBn || t("aboutPage.valuesSubtitle");

  const journeyHeading = (isBn ? about.journeyTitleBn : about.journeyTitleEn) || about.journeyTitleBn || t("aboutPage.journeyTitle");
  const journeySubtitle = (isBn ? about.journeySubtitleBn : about.journeySubtitleEn) || about.journeySubtitleBn || t("aboutPage.journeySubtitle");

  const ctaTitle = (isBn ? about.ctaTitleBn : about.ctaTitleEn) || about.ctaTitleBn || t("aboutPage.ctaTitle");
  const ctaDescription = (isBn ? about.ctaDescriptionBn : about.ctaDescriptionEn) || about.ctaDescriptionBn || t("aboutPage.ctaDescription");

  const imageAlt = (isBn ? about.imageAltBn : about.imageAltEn) || about.imageAltBn || t("aboutPage.imageAlt");

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t("common.home"), url: siteUrl },
    { name: pageTitle, url: `${siteUrl}/about` },
  ]);

  return (
    <div className="bg-cream-50">
      <JsonLd data={breadcrumbJsonLd} />

      {/* Hero Header */}
      <section className="page-header border-b border-gold-500/25 bg-cream-motif">
        <div className="container-lux py-10 text-center sm:py-14">
          <div className="mb-3 flex justify-center">
            <GoldOrnament className="h-5 w-44 text-gold-600 sm:w-52" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
            {eyebrow}
          </p>
          <h1 className="mt-2 break-words font-display text-2xl font-bold text-maroon-900 sm:text-4xl lg:text-5xl">
            {pageTitle}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-ink-soft sm:text-base">
            {pageDescription}
          </p>
        </div>
      </section>

      {/* Main Story & Image Section */}
      <section className="container-lux grid min-w-0 items-center gap-9 py-12 lg:grid-cols-2 lg:gap-12">
        <div className="relative min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-500/35 shadow-lux">
            <Image
              src={about.imageUrl || "/images/storefront.webp"}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-2 rounded-2xl border border-gold-500/35 bg-maroon-950 px-5 py-4 text-center shadow-xl">
            <p className="font-display text-2xl font-bold text-gold-300">
              {yearsBadge}
            </p>
            <p className="text-[10px] text-cream-200/70">
              {yearsLabel}
            </p>
          </div>
        </div>

        <div className="min-w-0">
          <SectionHeading
            title={storyHeading}
            align="left"
            className="mb-5"
          />
          <div className="space-y-3.5 text-sm leading-7 text-ink-soft sm:text-[15px]">
            <p>
              <span className="font-semibold text-maroon-900">
                {settings.storeName}
              </span>{" "}
              — {storyP1}
            </p>
            {storyP2 ? <p>{storyP2}</p> : null}
            {storyP3 ? <p>{storyP3}</p> : null}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gold-500/25 bg-cream-100/70 p-3">
              <p className="font-display text-xl font-bold text-maroon-900">
                {stat1Value}
              </p>
              <p className="text-[11px] text-ink-soft">
                {stat1Label}
              </p>
            </div>
            <div className="rounded-xl border border-gold-500/25 bg-cream-100/70 p-3">
              <p className="font-display text-xl font-bold text-maroon-900">
                {stat2Value}
              </p>
              <p className="text-[11px] text-ink-soft">
                {stat2Label}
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

      {/* Core Values Section */}
      {about.values && about.values.length > 0 ? (
        <section className="bg-cream-motif py-12 sm:py-14">
          <div className="container-lux">
            <SectionHeading
              title={valuesHeading}
              subtitle={valuesSubtitle}
            />
            <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {about.values.map((value, index) => {
                const Icon = ICON_MAP[value.icon] || BadgeCheck;
                const title = (isBn ? value.titleBn : value.titleEn) || value.titleBn;
                const desc = (isBn ? value.descriptionBn : value.descriptionEn) || value.descriptionBn;

                return (
                  <div
                    key={value.id || index}
                    className="rounded-2xl border border-gold-500/20 bg-cream-50 p-5 text-center shadow-[0_16px_36px_-32px_rgba(38,4,9,0.55)] transition hover:-translate-y-0.5 hover:border-gold-500/45"
                  >
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 font-display text-base font-bold text-maroon-900">
                      {title}
                    </h2>
                    <p className="mt-2 text-xs leading-6 text-ink-soft">
                      {desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Journey / Timeline Section */}
      {about.journey && about.journey.length > 0 ? (
        <section className="container-lux py-12 sm:py-14">
          <SectionHeading
            title={journeyHeading}
            subtitle={journeySubtitle}
          />
          <div className="grid min-w-0 gap-4 md:grid-cols-3">
            {about.journey.map((step, index) => {
              const year = (isBn ? step.yearBn : step.yearEn) || step.yearBn;
              const title = (isBn ? step.titleBn : step.titleEn) || step.titleBn;
              const desc = (isBn ? step.descriptionBn : step.descriptionEn) || step.descriptionBn;

              return (
                <div
                  key={step.id || index}
                  className="relative min-w-0 rounded-2xl border border-gold-500/20 bg-cream-50 p-5"
                >
                  <span className="absolute right-4 top-3 font-display text-4xl font-bold text-gold-500/15">
                    {formatNumber(String(index + 1).padStart(2, "0"), locale)}
                  </span>
                  <span className="badge-gold">{year}</span>
                  <h2 className="mt-3 font-display text-base font-bold text-maroon-900">
                    {title}
                  </h2>
                  <p className="mt-2 text-xs leading-6 text-ink-soft">
                    {desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* CTA Banner */}
      {ctaTitle ? (
        <section className="bg-cream-motif py-12 sm:py-14">
          <div className="container-lux">
            <div className="mx-auto max-w-3xl rounded-2xl border border-gold-500/30 bg-maroon-radial p-6 text-center text-cream-50 shadow-lux sm:p-9">
              <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/35 bg-gold-500/10 text-gold-300">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-bold text-gold-300 sm:text-3xl">
                {ctaTitle}
              </h2>
              {ctaDescription ? (
                <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-cream-200/80">
                  {ctaDescription}
                </p>
              ) : null}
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
      ) : null}

      <StatsStrip locale={locale} />
    </div>
  );
}
