import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";

import { AddToShortlistButton } from "@/components/catalog/AddToShortlistButton";
import { PRODUCT_IMAGE_FALLBACK } from "@/lib/constants";
import {
  categoryLabel,
  productPriceNote,
  productSpec,
  productTitle,
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";
import { skipImageOptimization } from "@/lib/image";
import type { ProductWithCategory, ShortlistItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  locale,
  priority = false,
  className,
}: {
  product: ProductWithCategory;
  locale: Locale;
  priority?: boolean;
  className?: string;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  const title = productTitle(product, locale) || product.title;
  const spec = productSpec(product, locale);
  const priceNote = productPriceNote(product, locale);
  const imageUrl = product.image_url || PRODUCT_IMAGE_FALLBACK;

  const shortlistItem: ShortlistItem = {
    id: product.id,
    title,
    code: product.code,
    imageUrl,
    priceNote,
    weightOrSpec: spec,
    categoryName: product.category
      ? categoryLabel(product.category, locale)
      : null,
  };

  return (
    <article
      className={cn(
        "group relative flex min-w-0 max-w-full flex-col overflow-hidden rounded-2xl border border-gold-500/30 bg-cream-50 shadow-[0_18px_40px_-30px_rgba(38,4,9,0.6)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/80 hover:shadow-lux",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-maroon-950">
        <Link
          href={`/products/${product.id}`}
          className="absolute inset-0"
          aria-label={`${title} — ${t("common.details")}`}
        >
          <Image
            src={imageUrl}
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-108"
            unoptimized={skipImageOptimization(imageUrl)}
          />
          <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/65 via-transparent to-transparent opacity-75" />
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent" />
        </Link>

        {/* Top Badges & Actions */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          <div className="pointer-events-auto flex flex-col items-start gap-1.5">
            {product.is_featured ? (
              <span className="badge-gold bg-cream-50/95 shadow-sm">
                <Sparkles className="h-3 w-3 text-gold-600" aria-hidden="true" />
                {t("common.featured")}
              </span>
            ) : null}
            {!product.is_available ? (
              <span className="badge-muted bg-cream-50/95">
                {t("common.outOfStock")}
              </span>
            ) : null}
          </div>
          <div className="pointer-events-auto">
            <AddToShortlistButton item={shortlistItem} />
          </div>
        </div>

        {/* Bottom Hallmark Guarantee Pill */}
        <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] text-gold-200">
          <span className="inline-flex items-center gap-1 rounded-full bg-maroon-950/80 px-2 py-0.5 border border-gold-500/30 backdrop-blur-sm">
            <ShieldCheck className="h-3 w-3 text-gold-400" />
            <span>22K BIS 916</span>
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {product.category ? (
          <p className="truncate whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.16em] text-gold-700">
            {categoryLabel(product.category, locale)}
          </p>
        ) : null}

        <h3 className="mt-1 line-clamp-2 font-display text-base font-bold leading-snug text-maroon-900 transition-colors group-hover:text-maroon-700 sm:text-[17px]">
          <Link href={`/products/${product.id}`}>
            {title}
          </Link>
        </h3>

        <p className="mt-1 min-w-0 break-words text-[11px] text-ink-soft">
          <span className="font-medium text-ink-soft">{t("common.code")}:</span>{" "}
          <span className="font-semibold text-maroon-800">{product.code}</span>
        </p>

        {spec ? (
          <p className="mt-1 line-clamp-1 break-words text-[11px] text-ink-soft/85">
            <span className="sr-only">{t("common.weightSpec")}: </span>
            {spec}
          </p>
        ) : null}

        <div className="mt-auto flex min-w-0 flex-wrap items-end justify-between gap-x-2 gap-y-1 pt-3 border-t border-gold-500/15">
          <p className="min-w-0 break-words text-xs font-bold text-maroon-800 sm:text-sm">
            {priceNote || t("common.contactForPrice")}
          </p>
          <Link
            href={`/products/${product.id}`}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-maroon-900 transition hover:text-gold-700"
          >
            {t("common.details")}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
