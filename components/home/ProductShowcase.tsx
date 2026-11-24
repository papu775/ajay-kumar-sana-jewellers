import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { ProductCard } from "@/components/catalog/ProductCard";
import type { ProductWithCategory } from "@/lib/types";

export function ProductShowcase({
  title,
  subtitle,
  products,
  href,
  hrefLabel = "সব দেখুন",
  tone = "cream",
}: {
  title: string;
  subtitle?: string;
  products: ProductWithCategory[];
  href: string;
  hrefLabel?: string;
  tone?: "cream" | "plain";
}) {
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
            এই বিভাগে নতুন গয়না শীঘ্রই যোগ করা হবে।
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>
        )}

        <div className="mt-6 text-center">
          <Link
            href={href}
            className="link-underline text-sm font-semibold"
          >
            {hrefLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
