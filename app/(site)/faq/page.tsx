import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import {
  ArrowRight,
  HelpCircle,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";

import { GoldOrnament } from "@/components/brand/GoldOrnament";
import { FaqDirectory } from "@/components/faq/FaqDirectory";
import { cmsPageTitle } from "@/lib/cms";
import { getFaqs, getPublishedCmsPages, getStoreSettings } from "@/lib/data/public";
import { faqAnswer, faqQuestion } from "@/lib/faq";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getBreadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { getSiteUrl } from "@/lib/supabase/env";
import { formatPhoneDisplay, truncate } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, settings] = await Promise.all([
    getLocale(),
    getStoreSettings(),
  ]);

  const siteUrl = getSiteUrl();
  const title = `${translate(locale, "faqPage.title")} | ${settings.storeName}`;
  const description = truncate(translate(locale, "faqPage.subtitle"), 160);

  return {
    title,
    description,
    alternates: { canonical: "/faq" },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/faq`,
      siteName: settings.storeName,
      locale: locale === "bn" ? "bn_IN" : "en_IN",
      type: "website",
    },
  };
}

export default function FaqPageRoute() {
  return (
    <>
      <Suspense fallback={<FaqPageLoading />}>
        <FaqPageContent />
      </Suspense>
      <Suspense fallback={null}>
        <DynamicMarker />
      </Suspense>
    </>
  );
}

async function DynamicMarker() {
  await connection();
  return null;
}

async function FaqPageContent() {
  const [faqs, settings, locale, cmsPages] = await Promise.all([
    getFaqs(),
    getStoreSettings(),
    getLocale(),
    getPublishedCmsPages(),
  ]);

  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const siteUrl = getSiteUrl();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t("common.home"), url: siteUrl },
    { name: t("faqPage.title"), url: `${siteUrl}/faq` },
  ]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faqQuestion(faq, locale),
      acceptedAnswer: {
        "@type": "Answer",
        text: faqAnswer(faq, locale),
      },
    })),
  };

  const otherPages = cmsPages.slice(0, 4);

  return (
    <div className="bg-cream-50">
      <JsonLd
        data={faqs.length > 0 ? [breadcrumbJsonLd, faqJsonLd] : breadcrumbJsonLd}
      />

      <section className="page-header border-b border-gold-500/25 bg-cream-motif">
        <div className="container-lux py-10 text-center sm:py-14">
          <div className="mb-3 flex justify-center">
            <GoldOrnament className="h-5 w-44 text-gold-600 sm:w-52" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
            {t("faqPage.eyebrow")}
          </p>
          <h1 className="mt-2 break-words font-display text-2xl font-bold text-maroon-900 sm:text-4xl lg:text-5xl">
            {t("faqPage.title")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-ink-soft sm:text-base">
            {t("faqPage.subtitle")}
          </p>
        </div>
      </section>

      <section className="container-lux py-10 sm:py-12">
        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <FaqDirectory faqs={faqs} locale={locale} />

          <aside className="space-y-4 lg:sticky lg:top-40">
            <div className="rounded-2xl border border-gold-500/30 bg-cream-motif p-5 shadow-lux">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/35 bg-cream-100 text-gold-700">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">
                {t("faqPage.helpEyebrow")}
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-maroon-900">
                {t("faqPage.stillTitle")}
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-ink-soft">
                {t("faqPage.stillDescription")}
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${settings.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-maroon"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t("faqPage.whatsapp")}
                </a>
                <a
                  href={`tel:+${settings.whatsappNumber}`}
                  className="btn-ghost"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="font-semibold">
                    {formatPhoneDisplay(settings.whatsappNumber)}
                  </span>
                </a>
              </div>
            </div>

            {otherPages.length > 0 ? (
              <div className="rounded-2xl border border-maroon-900/10 bg-white/85 p-5">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">
                  {t("faqPage.moreInfo")}
                </h2>
                <p className="mt-1 text-[11px] leading-5 text-ink-soft">
                  {t("faqPage.moreInfoDescription")}
                </p>
                <ul className="mt-3 space-y-1">
                  {otherPages.map((page) => (
                    <li key={page.id}>
                      <Link
                        href={`/${page.slug}`}
                        className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-maroon-900 transition hover:bg-cream-100"
                      >
                        {cmsPageTitle(page, locale)}
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-gold-600 transition group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Link
              href="/products"
              className="flex items-center justify-between gap-2 rounded-2xl border border-gold-500/30 bg-white/85 px-4 py-3 text-xs font-semibold text-maroon-900 transition hover:border-gold-500/60 hover:bg-cream-100"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold-600" aria-hidden="true" />
                {t("faqPage.browse")}
              </span>
              <ArrowRight className="h-4 w-4 text-gold-700" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}

function FaqPageLoading() {
  return (
    <div className="bg-cream-50">
      <section className="border-b border-gold-500/25 bg-cream-motif">
        <div className="container-lux py-10 sm:py-14">
          <div className="mx-auto h-4 w-24 animate-shimmer rounded-full" />
          <div className="mx-auto mt-3 h-9 w-72 animate-shimmer rounded-xl" />
        </div>
      </section>
      <section className="container-lux py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-2.5">
            {[0, 1, 2, 3, 4].map((index) => (
              <div
                key={index}
                className="h-16 animate-shimmer rounded-2xl border border-gold-500/20"
              />
            ))}
          </div>
          <div className="h-64 animate-shimmer rounded-2xl border border-gold-500/20" />
        </div>
      </section>
    </div>
  );
}
