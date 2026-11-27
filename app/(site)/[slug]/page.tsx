import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock,
  FileText,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { GoldOrnament } from "@/components/brand/GoldOrnament";
import {
  getCmsPageBySlug,
  getPublishedCmsPages,
  getStoreSettings,
} from "@/lib/data/public";
import {
  cmsPageContent,
  cmsPageMetaDescription,
  cmsPageTitle,
  plainTextFromHtml,
} from "@/lib/cms";
import { formatDate, formatNumber, translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getBreadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { sanitizeCmsHtml } from "@/lib/sanitize";
import { getSiteUrl } from "@/lib/supabase/env";
import { truncate } from "@/lib/utils";

type CmsPageParams = Promise<{ slug: string }>;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function generateMetadata({
  params,
}: {
  params: CmsPageParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const [locale, settings] = await Promise.all([
    getLocale(),
    getStoreSettings(),
  ]);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  if (!SLUG_PATTERN.test(slug)) {
    return {
      title: t("cmsPage.notFoundTitle"),
      robots: { index: false, follow: false },
    };
  }

  const page = await getCmsPageBySlug(slug);

  if (!page) {
    return {
      title: t("cmsPage.notFoundTitle"),
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = getSiteUrl();
  const isBn = locale === "bn";
  const title = `${cmsPageTitle(page, locale)} | ${settings.storeName}`;
  const description = truncate(cmsPageMetaDescription(page, locale), 160);

  return {
    title,
    description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${page.slug}`,
      siteName: settings.storeName,
      locale: isBn ? "bn_IN" : "en_IN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function CmsPageRoute({ params }: { params: CmsPageParams }) {
  return (
    <>
      <Suspense fallback={<CmsPageLoading />}>
        <CmsPageContent params={params} />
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

async function CmsPageContent({ params }: { params: CmsPageParams }) {
  const { slug } = await params;

  if (!SLUG_PATTERN.test(slug)) notFound();

  const [page, settings, locale, allPages] = await Promise.all([
    getCmsPageBySlug(slug),
    getStoreSettings(),
    getLocale(),
    getPublishedCmsPages(),
  ]);

  if (!page) notFound();

  const t = (
    key: Parameters<typeof translate>[1],
    params?: Record<string, string | number>,
  ) => translate(locale, key, params);
  const siteUrl = getSiteUrl();
  const title = cmsPageTitle(page, locale);
  const content = sanitizeCmsHtml(cmsPageContent(page, locale));
  const words = plainTextFromHtml(content)
    .split(/\s+/)
    .filter(Boolean).length;
  const readMinutes = Math.max(2, Math.ceil(words / 200));

  const otherPages = allPages
    .filter((item) => item.id !== page.id)
    .slice(0, 6);

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t("common.home"), url: siteUrl },
    { name: title, url: `${siteUrl}/${page.slug}` },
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
            {t("cmsPage.information")}
          </p>
          <h1 className="mt-2 break-words font-display text-2xl font-bold text-maroon-900 sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {t("cmsPage.lastUpdated")}{" "}
              {formatDate(page.updatedAt, locale)}
            </span>
            <span className="hidden h-3 w-px bg-maroon-900/15 sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t("cmsPage.readTime", {
                count: formatNumber(readMinutes, locale),
              })}
            </span>
          </div>
        </div>
      </section>

      <div className="container-lux">
        <nav
          aria-label={t("cmsPage.information")}
          className="flex flex-wrap items-center gap-1.5 py-4 text-[11px] text-ink-soft"
        >
          <Link
            href="/"
            className="font-medium transition hover:text-maroon-800"
          >
            {t("common.home")}
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="font-semibold text-maroon-900">{title}</span>
        </nav>

        <div className="grid min-w-0 items-start gap-6 pb-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article
            className="cms-content min-w-0 rounded-2xl border border-gold-500/25 bg-white/90 p-5 shadow-lux sm:p-8"
            dangerouslySetInnerHTML={{ __html: content }}
          />

          <aside className="space-y-4 lg:sticky lg:top-40">
            {otherPages.length > 0 ? (
              <div className="rounded-2xl border border-maroon-900/10 bg-white/85 p-5">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">
                  {t("cmsPage.moreInfo")}
                </h2>
                <p className="mt-1 text-[11px] leading-5 text-ink-soft">
                  {t("cmsPage.moreInfoDescription")}
                </p>
                <ul className="mt-3 space-y-1">
                  {otherPages.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/${item.slug}`}
                        className="group flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-maroon-900 transition hover:bg-cream-100"
                      >
                        <FileText
                          className="h-3.5 w-3.5 shrink-0 text-gold-600"
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1 truncate">
                          {cmsPageTitle(item, locale)}
                        </span>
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

            <div className="rounded-2xl border border-gold-500/30 bg-maroon-radial p-5 text-cream-50 shadow-lux">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300/90">
                {t("cmsPage.helpEyebrow")}
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-gold-300">
                {t("cmsPage.contactCtaTitle")}
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-cream-200/80">
                {t("cmsPage.contactCtaDescription")}
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${settings.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t("common.whatsapp")}
                </a>
                <Link href="/contact" className="btn-outline-gold">
                  {t("cmsPage.contact")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <Link
              href="/products"
              className="flex items-center justify-between gap-2 rounded-2xl border border-gold-500/30 bg-white/85 px-4 py-3 text-xs font-semibold text-maroon-900 transition hover:border-gold-500/60 hover:bg-cream-100"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold-600" aria-hidden="true" />
                {t("cmsPage.browseCollection")}
              </span>
              <ArrowRight className="h-4 w-4 text-gold-700" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}

function CmsPageLoading() {
  return (
    <div className="bg-cream-50">
      <section className="border-b border-gold-500/25 bg-cream-motif">
        <div className="container-lux py-10 sm:py-14">
          <div className="mx-auto h-4 w-28 animate-shimmer rounded-full" />
          <div className="mx-auto mt-3 h-9 w-64 animate-shimmer rounded-xl" />
        </div>
      </section>
      <section className="container-lux py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-3 rounded-2xl border border-gold-500/25 bg-white/70 p-5 sm:p-8">
            <div className="h-4 w-2/3 animate-shimmer rounded-full" />
            <div className="h-4 w-full animate-shimmer rounded-full" />
            <div className="h-4 w-5/6 animate-shimmer rounded-full" />
            <div className="h-4 w-full animate-shimmer rounded-full" />
            <div className="h-4 w-3/4 animate-shimmer rounded-full" />
          </div>
          <div className="h-64 animate-shimmer rounded-2xl border border-gold-500/20" />
        </div>
      </section>
    </div>
  );
}
