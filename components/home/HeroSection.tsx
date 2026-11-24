import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Sparkles } from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";
import { translate, type Locale } from "@/lib/i18n/dictionary";
import type { StoreSettings } from "@/lib/types";

export function HeroSection({
  settings,
  locale,
}: {
  settings: StoreSettings;
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const heroImage = settings.heroBannerUrl || "/images/hero.webp";

  return (
    <section className="relative isolate overflow-hidden bg-maroon-950">
      <Image
        src={heroImage}
        alt={t("hero.imageAlt")}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[38%_center] opacity-95 sm:object-[45%_center]"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_35%,rgba(212,175,55,0.18),transparent_30%)]" />

      <div className="container-lux relative flex min-h-[520px] flex-col justify-center py-12 sm:min-h-[560px] lg:min-h-[590px]">
        <div className="max-w-2xl text-center lg:ml-auto lg:max-w-xl lg:text-left">
          <div className="mb-4 flex items-center justify-center gap-2 lg:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 bg-maroon-950/45 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-gold-300 backdrop-blur">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {t("hero.location")}
            </span>
            <span className="hidden items-center gap-1 rounded-full border border-cream-200/20 bg-maroon-950/35 px-3 py-1.5 text-[11px] font-medium text-cream-200/80 backdrop-blur sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {t("hero.years")}
            </span>
          </div>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.65rem]">
            <span className="text-gold-gradient text-gold-shadow block">
              {t("hero.title1")}
            </span>
            <span className="mt-1 block text-gold-gradient text-gold-shadow">
              {t("hero.title2")}
            </span>
          </h1>

          <div className="mx-auto mt-4 flex items-center justify-center gap-3 lg:mx-0 lg:justify-start">
            <span className="h-px w-10 bg-gold-500/70" />
            <span className="text-[11px] font-medium tracking-[0.18em] text-gold-300/90">
              {t("hero.tagline")}
            </span>
            <span className="h-px w-10 bg-gold-500/70" />
          </div>

          <p className="mx-auto mt-5 max-w-md text-base leading-8 text-cream-100/90 sm:text-lg lg:mx-0">
            {t("hero.description")}
          </p>

          <div className="mt-7 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
            <Link href="/products" className="btn-gold w-full sm:w-auto">
              {t("hero.viewCollection")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold w-full sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t("hero.contactWhatsApp")}
            </a>
          </div>

          <p className="mt-5 text-[11px] font-medium tracking-wide text-cream-200/65">
            {t("hero.highlights")}
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-6 hidden opacity-35 lg:block">
        <Emblem id="hero" className="h-32 w-32" />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-700/20 via-gold-400 to-gold-700/20" />
    </section>
  );
}
