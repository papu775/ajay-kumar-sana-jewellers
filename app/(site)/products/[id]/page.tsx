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
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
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

  const product = await getProductById(id);

  if (!product) {
    return { title: t("product.notFoundTitle") };
  }

  const fallbackSpec = t("product.guarantees.hallmark");
  const description =
    product.description ||
    `${product.title} (${product.code}) — ${product.weight_or_spec || fallbackSpec}. ${product.price_note || t("product.contactForPrice")}.`;

  return {
    title: product.title,
    description: truncate(description, 160),
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title: product.title,
      description: truncate(description, 160),
      images: [{ url: product.image_url, alt: product.title }],
      type: "website",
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

  const related = await getRelatedProducts(product.category_id, product.id, 4);
  const siteUrl = getSiteUrl();
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildProductInquiry({ product, settings, siteUrl, locale }),
  );

  const shortlistItem = {
    id: product.id,
    title: product.title,
    code: product.code,
    imageUrl: product.image_url,
    priceNote: product.price_note,
    weightOrSpec: product.weight_or_spec,
    categoryName: product.category?.name ?? null,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    sku: product.code,
    image: product.image_url,
    description:
      product.description ||
      `${product.title} — ${product.weight_or_spec || t("product.guarantees.hallmark")}`,
    category: product.category?.name,
    brand: {
      "@type": "Brand",
      name: settings.storeName,
    },
    offers: {
      "@type": "Offer",
      availability: product.is_available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      priceCurrency: "INR",
      url: `${siteUrl}/products/${product.id}`,
      seller: {
        "@type": "JewelryStore",
        name: settings.storeName,
        telephone: `+${settings.whatsappNumber}`,
      },
    },
    additionalProperty: product.weight_or_spec
      ? [
          {
            "@type": "PropertyValue",
            name: "Specification",
            value: product.weight_or_spec,
          },
        ]
      : undefined,
  };

  return (
    <div className="bg-cream-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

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
                  href={`/products?category=${product.category.slug}`}
                  className="transition hover:text-maroon-800"
                >
                  {categoryLabel(product.category, locale)}
                </Link>
              </>
            ) : null}
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="max-w-[16rem] truncate font-semibold text-maroon-900">
              {product.title}
            </span>
          </nav>
        </div>
      </div>

      <div className="container-lux py-7 sm:py-10">
        <div className="grid gap-7 lg:grid-cols-2 lg:gap-10">
          <ProductGallery
            imageUrl={product.image_url}
            title={product.title}
          />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              {product.category ? (
                <Link
                  href={`/products?category=${product.category.slug}`}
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

            <h1 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-maroon-900 sm:text-3xl lg:text-4xl">
              {product.title}
            </h1>

            <p className="mt-2 text-xs text-ink-soft">
              {t("product.codeLabel")}{" "}
              <span className="font-semibold text-maroon-800">
                {product.code}
              </span>
            </p>

            {product.price_note ? (
              <div className="mt-5 rounded-2xl border border-gold-500/30 bg-gradient-to-r from-cream-100 to-cream-50 px-4 py-3.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-700">
                  {t("product.priceLabel")}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-maroon-900 sm:text-2xl">
                  {product.price_note}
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

            {product.weight_or_spec ? (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-maroon-900/10 bg-white/70 px-3.5 py-3">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gold-700">
                    {t("product.specLabel")}
                  </p>
                  <p className="mt-0.5 text-sm text-ink">
                    {product.weight_or_spec}
                  </p>
                </div>
              </div>
            ) : null}

            {product.description ? (
              <div className="mt-5">
                <h2 className="font-display text-base font-bold text-maroon-900">
                  {t("product.descriptionTitle")}
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-7 text-ink-soft">
                  {product.description}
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

            <div className="mt-6 grid grid-cols-2 gap-2 text-[11px] text-ink-soft">
              <span className="flex items-center gap-1.5 rounded-lg bg-cream-100 px-2.5 py-2">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-gold-600"
                  aria-hidden="true"
                />
                {t("product.guarantees.hallmark")}
              </span>
              <span className="flex items-center gap-1.5 rounded-lg bg-cream-100 px-2.5 py-2">
                <RefreshCw
                  className="h-3.5 w-3.5 text-gold-600"
                  aria-hidden="true"
                />
                {t("product.guarantees.exchange")}
              </span>
              <span className="flex items-center gap-1.5 rounded-lg bg-cream-100 px-2.5 py-2">
                <CreditCard
                  className="h-3.5 w-3.5 text-gold-600"
                  aria-hidden="true"
                />
                {t("product.guarantees.emi")}
              </span>
              <span className="flex items-center gap-1.5 rounded-lg bg-cream-100 px-2.5 py-2">
                <Truck
                  className="h-3.5 w-3.5 text-gold-600"
                  aria-hidden="true"
                />
                {t("product.guarantees.delivery")}
              </span>
            </div>

            <p className="mt-4 text-[11px] leading-5 text-ink-soft/80">
              {t("product.disclaimer")}
            </p>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-12 border-t border-gold-500/20 pt-8">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">
                  {t("product.relatedBadge")}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-maroon-900">
                  {t("product.relatedTitle")}
                </h2>
              </div>
              {product.category ? (
                <Link
                  href={`/products?category=${product.category.slug}`}
                  className="link-underline shrink-0 text-xs font-semibold"
                >
                  {t("product.viewAll")}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} locale={locale} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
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
