"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";
import { translate, type Locale } from "@/lib/i18n/dictionary";
import { skipImageOptimization } from "@/lib/image";
import type { HeroSlide, StoreSettings } from "@/lib/types";
import { cn } from "@/lib/utils";

const FALLBACK_IMAGE = "/images/hero.webp";

/**
 * Picks the localized value for a slide field, falling back to Bengali (the
 * primary language) and then to the supplied default.
 */
function localized(
  locale: Locale,
  bn: string | null | undefined,
  en: string | null | undefined,
  fallback = "",
): string {
  const value = locale === "en" ? (en || bn) : (bn || en);
  return value?.trim() || fallback;
}

export function HeroSection({
  settings,
  slides,
  locale,
}: {
  settings: StoreSettings;
  slides: HeroSlide[];
  locale: Locale;
}) {
  const t = (
    key: Parameters<typeof translate>[1],
    values?: Record<string, string | number>,
  ) => translate(locale, key, values);

  const waHref = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    locale === "bn"
      ? "নমস্কার, আমি অজয় কুমার সানা জুয়েলার্সের গয়না সম্পর্কে জানতে চাই।"
      : "Hello, I would like to inquire about jewellery at Ajay Kumar Sana Jewellers.",
  )}`;

  const activeSlides: HeroSlide[] =
    slides.length > 0
      ? slides
      : [
          {
            id: "fallback",
            imageUrl: FALLBACK_IMAGE,
            href: "/products",
            eyebrowBn: t("hero.years"),
            eyebrowEn: t("hero.years"),
            title1Bn: t("hero.title1"),
            title1En: t("hero.title1"),
            title2Bn: t("hero.title2"),
            title2En: t("hero.title2"),
            taglineBn: t("hero.tagline"),
            taglineEn: t("hero.tagline"),
            descriptionBn: t("hero.description"),
            descriptionEn: t("hero.description"),
            badgeBn: t("hero.highlights"),
            badgeEn: t("hero.highlights"),
            ctaLabelBn: t("hero.viewCollection"),
            ctaLabelEn: t("hero.viewCollection"),
            displayOrder: 0,
            isActive: true,
          },
        ];

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prev = useCallback(() => {
    setCurrent((index) =>
      index === 0 ? activeSlides.length - 1 : index - 1,
    );
  }, [activeSlides.length]);

  const next = useCallback(() => {
    setCurrent((index) =>
      index === activeSlides.length - 1 ? 0 : index + 1,
    );
  }, [activeSlides.length]);

  useEffect(() => {
    if (isPaused || activeSlides.length < 2) return;
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [isPaused, next, activeSlides.length]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prev, next]);

  const safeIndex = Math.min(current, activeSlides.length - 1);
  const activeSlide = activeSlides[safeIndex] ?? activeSlides[0];

  return (
    <section
      aria-label="Store hero showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative isolate w-full max-w-full min-w-0 overflow-x-hidden overflow-y-hidden border-b border-gold-500/35 bg-maroon-950"
    >
      {/* Background Slides */}
      <div className="absolute inset-0 z-0">
        {activeSlides.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== safeIndex}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              idx === safeIndex ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Image
              src={slide.imageUrl || FALLBACK_IMAGE}
              alt={t("hero.imageAlt")}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-[38%_center] brightness-105 saturate-105 sm:object-[45%_center]"
              unoptimized={skipImageOptimization(slide.imageUrl)}
            />
          </div>
        ))}
        <div className="hero-overlay absolute inset-0 z-10" />
        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_76%_32%,rgba(238,202,99,0.26),transparent_36%)]" />
      </div>

      {/* Main Content Area */}
      <div className="container-lux relative z-20 flex min-h-[520px] min-w-0 flex-col justify-center py-10 sm:min-h-[580px] sm:py-12 lg:min-h-[610px]">
        <div className="mx-auto w-full min-w-0 max-w-2xl text-center lg:ml-auto lg:mr-0 lg:max-w-xl lg:text-left">
          <div className="mb-4 flex min-w-0 flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-gold-500/40 bg-maroon-950/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-gold-300 shadow-sm backdrop-blur">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span className="min-w-0 truncate">{t("hero.location")}</span>
            </span>
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/15 px-3.5 py-1.5 text-[11px] font-bold text-gold-200 shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold-300" />
              <span>100% BIS 916 Hallmark</span>
            </span>
            {activeSlide.eyebrowBn || activeSlide.eyebrowEn ? (
              <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-cream-200/25 bg-maroon-950/50 px-3 py-1.5 text-[11px] font-medium text-cream-100/90 shadow-sm backdrop-blur">
                <span className="min-w-0 truncate">
                  {localized(
                    locale,
                    activeSlide.eyebrowBn,
                    activeSlide.eyebrowEn,
                  )}
                </span>
              </span>
            ) : null}
          </div>

          <h1 className="min-w-0 max-w-full break-words font-display text-[2.1rem] font-bold leading-[1.14] tracking-tight sm:text-5xl lg:text-[3.65rem]">
            <span className="text-gold-gradient text-gold-shadow block">
              {localized(
                locale,
                activeSlide.title1Bn,
                activeSlide.title1En,
                settings.storeName,
              )}
            </span>
            {localized(locale, activeSlide.title2Bn, activeSlide.title2En) ? (
              <span className="text-gold-gradient text-gold-shadow mt-1 block">
                {localized(locale, activeSlide.title2Bn, activeSlide.title2En)}
              </span>
            ) : null}
          </h1>

          {localized(locale, activeSlide.taglineBn, activeSlide.taglineEn) ? (
            <div className="mx-auto mt-4 flex min-w-0 max-w-full items-center justify-center gap-3 lg:mx-0 lg:justify-start">
              <span className="h-px w-10 shrink-0 bg-gold-400/80" />
              <span className="min-w-0 max-w-full break-words text-center text-[10px] font-semibold leading-5 tracking-[0.14em] text-gold-300 sm:text-[11px] sm:tracking-[0.18em]">
                {localized(locale, activeSlide.taglineBn, activeSlide.taglineEn)}
              </span>
              <span className="h-px w-10 shrink-0 bg-gold-400/80" />
            </div>
          ) : null}

          {localized(
            locale,
            activeSlide.descriptionBn,
            activeSlide.descriptionEn,
          ) ? (
            <p className="mx-auto mt-4 max-w-full break-words px-1 text-[15px] leading-7 text-cream-100 sm:mt-5 sm:max-w-md sm:text-lg sm:leading-8 lg:mx-0">
              {localized(
                locale,
                activeSlide.descriptionBn,
                activeSlide.descriptionEn,
              )}
            </p>
          ) : null}

          <div className="mt-6 flex min-w-0 max-w-full flex-col items-center gap-2.5 sm:mt-7 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href={activeSlide.href || "/products"}
              className="btn-gold w-full min-w-0 max-w-full whitespace-normal px-4 text-[13px] text-center leading-5 shadow-lg sm:w-auto sm:px-5 sm:text-sm"
            >
              <span className="min-w-0 break-words">
                {localized(
                  locale,
                  activeSlide.ctaLabelBn,
                  activeSlide.ctaLabelEn,
                  t("hero.viewCollection"),
                )}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold w-full min-w-0 max-w-full whitespace-normal px-4 text-[13px] text-center leading-5 sm:w-auto sm:px-5 sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-words">
                {t("hero.contactWhatsApp")}
              </span>
            </a>
          </div>

          {localized(locale, activeSlide.badgeBn, activeSlide.badgeEn) ? (
            <p className="mx-auto mt-5 max-w-full break-words text-[10px] font-medium leading-5 tracking-wide text-cream-200/80 sm:text-[11px]">
              {localized(locale, activeSlide.badgeBn, activeSlide.badgeEn)}
            </p>
          ) : null}
        </div>
      </div>

      {/* Decorative Brand Emblem */}
      <div className="pointer-events-none absolute bottom-8 right-6 z-20 hidden opacity-40 lg:block">
        <Emblem id="hero" className="h-32 w-32" />
      </div>

      {/* Slider Controls & Indicators */}
      {activeSlides.length > 1 ? (
        <div className="container-lux relative z-30 flex w-full min-w-0 max-w-full items-center justify-between gap-3 pb-5 pt-2">
          {/* Previous / Next buttons */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label={t("hero.prevSlide")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/40 bg-maroon-950/60 text-gold-300 backdrop-blur transition hover:border-gold-400 hover:bg-gold-500/20 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t("hero.nextSlide")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/40 bg-maroon-950/60 text-gold-300 backdrop-blur transition hover:border-gold-400 hover:bg-gold-500/20 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Indicators */}
          <div
            role="tablist"
            aria-label="Slide indicators"
            className="flex shrink-0 items-center gap-2"
          >
            {activeSlides.map((slide, index) => {
              const active = index === safeIndex;

              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCurrent(index)}
                  aria-label={t("hero.slideAria", {
                    current: index + 1,
                    total: activeSlides.length,
                  })}
                  className="flex h-11 w-8 items-center justify-center rounded-full"
                >
                  <span
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-300",
                      active
                        ? "w-8 bg-gradient-to-r from-gold-400 to-gold-300 shadow-[0_0_12px_rgba(224,177,53,0.7)]"
                        : "w-2.5 bg-cream-100/35 hover:bg-cream-100/60",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="h-6" aria-hidden="true" />
      )}

      {/* Bottom Gold Accent Line */}
      <div className="absolute inset-x-0 bottom-0 z-30 h-1 bg-gradient-to-r from-gold-700/20 via-gold-400 to-gold-700/20" />
    </section>
  );
}
