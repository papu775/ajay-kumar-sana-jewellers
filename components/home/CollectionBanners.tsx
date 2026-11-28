import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { translate, type Locale } from "@/lib/i18n/dictionary";

const BANNERS = [
  {
    slug: "bridal",
    titleKey: "collections.bridal.title",
    descriptionKey: "collections.bridal.description",
    ctaKey: "collections.bridal.cta",
    fallback: "/images/bridal.webp",
  },
  {
    slug: "puja",
    titleKey: "collections.puja.title",
    descriptionKey: "collections.puja.description",
    ctaKey: "collections.puja.cta",
    fallback: "/images/puja.webp",
  },
] as const;

export function CollectionBanners({
  bridalImage,
  pujaImage,
  locale,
}: {
  bridalImage?: string;
  pujaImage?: string;
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  const images: Record<string, string | undefined> = {
    bridal: bridalImage,
    puja: pujaImage,
  };

  return (
    <section className="bg-cream-50 py-10 sm:py-12">
      <div className="container-lux grid min-w-0 gap-4 md:grid-cols-2">
        {BANNERS.map((banner) => (
          <Link
            key={banner.slug}
            href={`/products?category=${banner.slug}`}
            className="group relative isolate min-h-[240px] min-w-0 overflow-hidden rounded-2xl border border-gold-500/40 shadow-lux sm:min-h-[300px]"
          >
            <Image
              src={images[banner.slug] || banner.fallback}
              alt={t(banner.titleKey)}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-maroon-950/95 via-maroon-900/70 to-maroon-900/10" />
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(238,202,99,0.24),transparent_38%)]" />

            <div className="relative flex h-full min-h-[240px] w-full max-w-[82%] flex-col justify-center p-5 sm:min-h-[300px] sm:max-w-[72%] sm:p-7">
              <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-400">
                {t("collections.badge")}
              </span>
              <h3 className="break-words font-display text-xl font-bold leading-tight text-gold-300 sm:text-3xl">
                {t(banner.titleKey)}
              </h3>
              <p className="mt-2 break-words text-[13px] leading-6 text-cream-100/85 sm:text-sm">
                {t(banner.descriptionKey)}
              </p>
              <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-gold-400/70 bg-maroon-950/40 px-4 py-2 text-xs font-semibold text-gold-300 backdrop-blur transition group-hover:bg-gold-400 group-hover:text-maroon-950">
                {t(banner.ctaKey)}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-gold-400/90 to-transparent opacity-0 transition group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </section>
  );
}
