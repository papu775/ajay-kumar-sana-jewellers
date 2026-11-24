import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BANNERS = [
  {
    slug: "bridal",
    title: "বিয়ের গয়না সংগ্রহ",
    description: "আপনার বিশেষ দিনের জন্য বিশেষ গয়না",
    cta: "এখনই দেখুন",
    fallback: "/images/bridal.webp",
  },
  {
    slug: "puja",
    title: "পূজা কালেকশন",
    description: "দুর্গাপূজার জন্য বিশেষ ডিজাইন",
    cta: "সংগ্রহ দেখুন",
    fallback: "/images/puja.webp",
  },
] as const;

export function CollectionBanners({
  bridalImage,
  pujaImage,
}: {
  bridalImage?: string;
  pujaImage?: string;
}) {
  const images: Record<string, string | undefined> = {
    bridal: bridalImage,
    puja: pujaImage,
  };

  return (
    <section className="bg-cream-50 py-10 sm:py-12">
      <div className="container-lux grid gap-4 md:grid-cols-2">
        {BANNERS.map((banner) => (
          <Link
            key={banner.slug}
            href={`/products?category=${banner.slug}`}
            className="group relative isolate min-h-[260px] overflow-hidden rounded-2xl border border-gold-500/30 shadow-lux sm:min-h-[300px]"
          >
            <Image
              src={images[banner.slug] || banner.fallback}
              alt={banner.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-maroon-950/95 via-maroon-950/65 to-maroon-950/15" />
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(212,175,55,0.2),transparent_35%)]" />

            <div className="relative flex h-full min-h-[260px] max-w-[72%] flex-col justify-center p-5 sm:min-h-[300px] sm:p-7">
              <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-400">
                বিশেষ সংগ্রহ
              </span>
              <h3 className="font-display text-2xl font-bold leading-tight text-gold-300 sm:text-3xl">
                {banner.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-cream-100/85">
                {banner.description}
              </p>
              <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-gold-400/60 bg-maroon-950/45 px-4 py-2 text-xs font-semibold text-gold-300 backdrop-blur transition group-hover:bg-gold-500 group-hover:text-maroon-950">
                {banner.cta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500/80 to-transparent opacity-0 transition group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </section>
  );
}
