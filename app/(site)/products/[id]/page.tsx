import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import {
  ChevronRight,
  CreditCard,
  Gem,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { AddToShortlistButton } from "@/components/catalog/AddToShortlistButton";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import {
  getProductById,
  getRelatedProducts,
  getStoreSettings,
} from "@/lib/data/public";
import {
  categoryLabel,
  productDescription,
  productPriceNote,
  productSpec,
  productTitle,
  translate,
} from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import {
  getBreadcrumbJsonLd,
  getProductJsonLd,
  JsonLd,
} from "@/lib/jsonld";
import { getSiteUrl } from "@/lib/supabase/env";
import { isValidUuid, truncate } from "@/lib/utils";
import {
  buildProductInquiry,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

type ProductParams = Promise<{ id: string }>;

export async function generateMetadata({
  params,
}: {
  params: ProductParams;
}): Promise<Metadata> {
  const { id } = await params;
  const locale = await getLocale();
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  if (!isValidUuid(id)) {
    return { title: t("product.notFoundTitle") };
  }

  const [product, settings] = await Promise.all([
    getProductById(id),
    getStoreSettings(),
  ]);

  if (!product) {
    return { title: t("product.notFoundTitle") };
  }

  const siteUrl = getSiteUrl();
  const isBn = locale === "bn";
  const fallbackSpec = t("product.guarantees.hallmark");
  const localizedTitle = productTitle(product, locale) || product.title;
  const localizedDescription = productDescription(product, locale);
  const localizedSpec = productSpec(product, locale);
  const localizedPrice = productPriceNote(product, locale);
  const description =
    localizedDescription ||
    `${localizedTitle} (${product.code}) — ${localizedSpec || fallbackSpec}. ${localizedPrice || t("product.contactForPrice")}. ${settings.storeName}, ${settings.address}। জিরো-পেমেন্ট WhatsApp ইনকোয়ারি ও বুকিং।`;

  const heroImageUrl = product.image_url;
  const imageUrl = heroImageUrl?.startsWith("http")
    ? heroImageUrl
    : `${siteUrl}${heroImageUrl || "/images/categories/necklace.webp"}`;

  const title = `${localizedTitle} (${product.code}) | ${settings.storeName}`;

  return {
    title,
    description: truncate(description, 160),
    keywords: [
      localizedTitle,
      product.title,
      product.title_en,
      product.code,
      product.category?.name,
      product.category?.name_en,
      settings.storeName,
      "Ajay Kumar Sana Jewellers",
      "হলমার্ক সোনার গয়না",
      "Rajbalhat gold jewellery",
      "Hallmark gold Hooghly",
    ].filter(Boolean) as string[],
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title,
      description: truncate(description, 160),
      url: `${siteUrl}/products/${product.id}`,
      siteName: settings.storeName,
      locale: isBn ? "bn_IN" : "en_IN",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: localizedTitle,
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

export default function ProductDetailPage({
  params,
}: {
  params: ProductParams;
}) {
  return (
    <>
      <Suspense fallback={<DetailLoading />}>
        <ProductDetail params={params} />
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

async function ProductDetail({ params }: { params: ProductParams }) {
  const { id } = await params;

  if (!isValidUuid(id)) notFound();

  const [product, settings, locale] = await Promise.all([
    getProductById(id),
    getStoreSettings(),
    getLocale(),
  ]);

  if (!product) notFound();

  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  const title = productTitle(product, locale) || product.title;
  const description = productDescription(product, locale);
  const spec = productSpec(product, locale);
  const priceNote = productPriceNote(product, locale);

  const galleryImages = [
    product.image_url,
    ...(product.gallery ?? []).map((image) => image.imageUrl),
  ].filter(Boolean);

  const related = await getRelatedProducts(product.category_id, product.id, 4);
  const siteUrl = getSiteUrl();
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildProductInquiry({ product, settings, siteUrl, locale }),
  );

  const shortlistItem = {
    id: product.id,
    title,
    code: product.code,
    imageUrl: product.image_url,
    priceNote,
    weightOrSpec: spec,
    categoryName: product.category
      ? categoryLabel(product.category, locale)
      : null,
  };

  const productJsonLd = getProductJsonLd({
    product,
    settings,
    siteUrl,
    locale,
  });

  const breadcrumbs = [
    { name: t("product.breadcrumbHome"), url: siteUrl },
    { name: t("product.breadcrumbProducts"), url: `${siteUrl}/products` },
  ];

  if (product.category) {
    breadcrumbs.push({
      name: categoryLabel(product.category, locale),
      url: `${siteUrl}/products?category=${encodeURIComponent(product.category.slug)}`,
    });
  }

  breadcrumbs.push({
    name: title,
    url: `${siteUrl}/products/${product.id}`,
  });

  const breadcrumbJsonLd = getBreadcrumbJsonLd(breadcrumbs);

  return (
    <article className="bg-cream-50" itemScope itemType="https://schema.org/Product">
      <JsonLd data={[productJsonLd, breadcrumbJsonLd]} />

      <div className="border-b border-gold-500/20 bg-cream-motif">
        <div className="container-lux py-5">
          <nav
            aria-label={t("common.breadcrumbAria")}
            className="flex flex-wrap items-center gap-1.5 text-[11px] text-ink-soft"
          >
            <Link href="/" className="transition hover:text-maroon-800">
              {t("product.breadcrumbHome")}
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <Link
              href="/products"
              className="transition hover:text-maroon-800"
            >
              {t("product.breadcrumbProducts")}
            </Link>
            {product.category ? (
              <>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
                <Link
                  href={`/products?category=${encodeURIComponent(product.category.slug)}`}
                  className="transition hover:text-maroon-800"
                >
                  {categoryLabel(product.category, locale)}
                </Link>
              </>
            ) : null}
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="max-w-[16rem] truncate font-semibold text-maroon-900">
              {title}
            </span>
          </nav>
        </div>
      </div>

      <div className="container-lux min-w-0 py-7 sm:py-10">
        <div className="grid min-w-0 gap-7 lg:grid-cols-2 lg:gap-10">
          <ProductGallery
            images={galleryImages}
            title={title}
          />

          <div className="min-w-0">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              {product.category ? (
                <Link
                  href={`/products?category=${encodeURIComponent(product.category.slug)}`}
                  className="badge-gold hover:bg-gold-500/20"
                >
                  <Gem className="h-3 w-3" aria-hidden="true" />
                  {categoryLabel(product.category, locale)}
                </Link>
              ) : null}
              {product.is_featured ? (
                <span className="badge-maroon">
                  {t("product.featuredCollection")}
                </span>
              ) : null}
              <span
                className={
                  product.is_available ? "badge-green" : "badge-muted"
                }
              >
                {product.is_available
                  ? t("product.inStock")
                  : t("product.outOfStock")}
              </span>
            </div>

            <h1
              itemProp="name"
              className="mt-3 break-words font-display text-2xl font-bold leading-tight tracking-tight text-maroon-900 sm:text-3xl lg:text-4xl"
            >
              {title}
            </h1>

            <p className="mt-2 text-xs text-ink-soft">
              <span className="font-medium">{t("product.codeLabel")}</span>{" "}
              <span className="font-semibold text-maroon-800" itemProp="sku">
                {product.code}
              </span>
            </p>

            {priceNote ? (
              <div className="mt-5 rounded-2xl border border-gold-500/30 bg-gradient-to-r from-cream-100 to-cream-50 px-4 py-3.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-700">
                  {t("product.priceLabel")}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-maroon-900 sm:text-2xl">
                  {priceNote}
                </p>
                <p className="mt-1 text-[11px] text-ink-soft">
                  {t("product.priceNote")}
                </p>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-gold-500/30 bg-cream-100 px-4 py-3.5">
                <p className="text-sm font-semibold text-maroon-900">
                  {t("product.contactForPrice")}
                </p>
              </div>
            )}

            {spec ? (
              <dl className="mt-3 flex items-start gap-2.5 rounded-xl border border-maroon-900/10 bg-white/70 px-3.5 py-3">
                <dt className="sr-only">{t("product.specLabel")}</dt>
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gold-700">
                    {t("product.specLabel")}
                  </p>
                  <dd className="mt-0.5 break-words text-sm font-medium text-ink">
                    {spec}
                  </dd>
                </div>
              </dl>
            ) : null}

            {description ? (
              <div className="mt-5">
                <h2 className="font-display text-base font-bold text-maroon-900">
                  {t("product.descriptionTitle")}
                </h2>
                <p
                  itemProp="description"
                  className="mt-2 break-words whitespace-pre-line text-sm leading-7 text-ink-soft"
                >
                  {description}
                </p>
              </div>
            ) : null}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-maroon flex-1"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t("product.bookWhatsApp")}
              </a>
              <a
                href={`tel:+${settings.whatsappNumber}`}
                className="btn-ghost flex-1"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t("product.call")}
              </a>
            </div>

            <AddToShortlistButton
              item={shortlistItem}
              variant="full"
              className="mt-2.5 w-full"
            />

            <div className="mt-4 rounded-xl border border-gold-500/25 bg-gold-500/8 px-3.5 py-2.5 text-xs text-maroon-900">
              <p className="font-semibold text-maroon-900">
                {t("product.zeroPaymentTitle")}
              </p>
              <p className="mt-0.5 text-[11px] leading-5 text-ink-soft">
                {t("product.zeroPaymentDesc")}
              </p>
            </div>

            <div className="mt-6 grid min-w-0 grid-cols-2 gap-2 text-[11px] text-ink-soft">
              <span className="flex min-w-0 items-center gap-1.5 rounded-lg bg-cream-100 px-2.5 py-2">
                <ShieldCheck
                  className="h-3.5 w-3.5 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                <span className="min-w-0 break-words">
                  {t("product.guarantees.hallmark")}
                </span>
              </span>
              <span className="flex min-w-0 items-center gap-1.5 rounded-lg bg-cream-100 px-2.5 py-2">
                <RefreshCw
                  className="h-3.5 w-3.5 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                <span className="min-w-0 break-words">
                  {t("product.guarantees.exchange")}
                </span>
              </span>
              <span className="flex min-w-0 items-center gap-1.5 rounded-lg bg-cream-100 px-2.5 py-2">
                <CreditCard
                  className="h-3.5 w-3.5 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                <span className="min-w-0 break-words">
                  {t("product.guarantees.emi")}
                </span>
              </span>
              <span className="flex min-w-0 items-center gap-1.5 rounded-lg bg-cream-100 px-2.5 py-2">
                <Truck
                  className="h-3.5 w-3.5 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                <span className="min-w-0 break-words">
                  {t("product.guarantees.delivery")}
                </span>
              </span>
            </div>

            <p className="mt-4 text-[11px] leading-5 text-ink-soft/80">
              {t("product.disclaimer")}
            </p>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-12 border-t border-gold-500/20 pt-8">
            <div className="mb-5 flex min-w-0 items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">
                  {t("product.relatedBadge")}
                </p>
                <h2 className="mt-1 break-words font-display text-xl font-bold text-maroon-900 sm:text-2xl">
                  {t("product.relatedTitle")}
                </h2>
              </div>
              {product.category ? (
                <Link
                  href={`/products?category=${encodeURIComponent(product.category.slug)}`}
                  className="link-underline shrink-0 text-xs font-semibold"
                >
                  {t("product.viewAll")}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} locale={locale} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}

function DetailLoading() {
  return (
    <div className="container-lux grid gap-8 py-10 lg:grid-cols-2">
      <div className="aspect-square animate-shimmer rounded-2xl" />
      <div className="space-y-4">
        <div className="h-6 w-28 animate-shimmer rounded-full" />
        <div className="h-10 w-4/5 animate-shimmer rounded-xl" />
        <div className="h-4 w-40 animate-shimmer rounded-full" />
        <div className="h-24 w-full animate-shimmer rounded-2xl" />
        <div className="h-12 w-full animate-shimmer rounded-full" />
        <div className="h-12 w-full animate-shimmer rounded-full" />
      </div>
    </div>
  );
}
