import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { ProductCard } from "@/components/catalog/ProductCard";
import { translate, type Locale } from "@/lib/i18n/dictionary";
import type { ProductWithCategory } from "@/lib/types";

export function ProductShowcase({
  title,
  subtitle,
  products,
  href,
  hrefLabel,
  tone = "cream",
  locale,
}: {
  title: string;
  subtitle?: string;
  products: ProductWithCategory[];
  href: string;
  hrefLabel?: string;
  tone?: "cream" | "plain";
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <section
      className={
        tone === "cream"
          ? "bg-cream-motif py-12 sm:py-14"
          : "bg-cream-50 py-12 sm:py-14"
      }
    >
      <div className="container-lux">
        <SectionHeading title={title} subtitle={subtitle} />

        {products.length === 0 ? (
          <div className="rounded-2xl border border-gold-500/25 bg-cream-50 p-8 text-center text-sm text-ink-soft">
            {t("homeShowcase.empty")}
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                priority={index < 4}
              />
            ))}
          </div>
        )}

        <div className="mt-6 text-center">
          <Link
            href={href}
            className="link-underline whitespace-nowrap text-sm font-semibold"
          >
            {hrefLabel ?? t("common.viewAll")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
