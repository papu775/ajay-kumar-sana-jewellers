"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crown,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";
import { translate, type Locale } from "@/lib/i18n/dictionary";
import type { StoreSettings } from "@/lib/types";
import { cn } from "@/lib/utils";

export function HeroSection({
  settings,
  locale,
}: {
  settings: StoreSettings;
  locale: Locale;
}) {
  const t = (
    key: Parameters<typeof translate>[1],
    values?: Record<string, string | number>,
  ) => translate(locale, key, values);

  const heroImage = settings.heroBannerUrl || "/images/hero.webp";

  const slides = [
    {
      id: "heritage",
      image: heroImage,
      badgeLocation: t("hero.location"),
      badgeHighlight: t("hero.years"),
      highlightIcon: Sparkles,
      title1: t("hero.title1"),
      title2: t("hero.title2"),
      tagline: t("hero.tagline"),
      description: t("hero.description"),
      href1: "/products",
      label1: t("hero.viewCollection"),
      href2: `https://wa.me/${settings.whatsappNumber}`,
      label2: t("hero.contactWhatsApp"),
      footerBadge: t("hero.highlights"),
    },
    {
      id: "bridal",
      image: "/images/bridal.webp",
      badgeLocation: t("hero.location"),
      badgeHighlight: t("hero.slide1.eyebrow"),
      highlightIcon: Crown,
      title1: t("hero.slide1.title1"),
      title2: t("hero.slide1.title2"),
      tagline: t("hero.slide1.tagline"),
      description: t("hero.slide1.description"),
      href1: "/products?category=bridal",
      label1: t("hero.slide1.cta"),
      href2: `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
        locale === "bn"
          ? "নমস্কার, আমি অজয় কুমার সানা জুয়েলার্সের ব্রাইডাল কালেকশন সম্পর্কে জানতে চাই।"
          : "Hello, I would like to inquire about bridal jewellery at Ajay Kumar Sana Jewellers.",
      )}`,
      label2: t("hero.contactWhatsApp"),
      footerBadge: t("hero.slide1.badge"),
    },
    {
      id: "puja",
      image: "/images/puja.webp",
      badgeLocation: t("hero.location"),
      badgeHighlight: t("hero.slide2.eyebrow"),
      highlightIcon: Sparkles,
      title1: t("hero.slide2.title1"),
      title2: t("hero.slide2.title2"),
      tagline: t("hero.slide2.tagline"),
      description: t("hero.slide2.description"),
      href1: "/products?category=puja",
      label1: t("hero.slide2.cta"),
      href2: `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
        locale === "bn"
          ? "নমস্কার, আমি পূজা ও উৎসব কালেকশনের গয়না সম্পর্কে জানতে চাই।"
          : "Hello, I would like to inquire about festive gold jewellery at Ajay Kumar Sana Jewellers.",
      )}`,
      label2: t("hero.contactWhatsApp"),
      footerBadge: t("hero.slide2.badge"),
    },
  ];

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prev = useCallback(() => {
    setCurrent((index) => (index === 0 ? slides.length - 1 : index - 1));
  }, [slides.length]);

  const next = useCallback(() => {
    setCurrent((index) => (index === slides.length - 1 ? 0 : index + 1));
  }, [slides.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prev, next]);

  const activeSlide = slides[current] ?? slides[0];
  const HighlightIcon = activeSlide.highlightIcon;

  return (
    <section
      aria-label="Store hero showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative isolate w-full max-w-full min-w-0 overflow-x-hidden overflow-y-hidden bg-maroon-950"
    >
      {/* Background Slides */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== current}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              idx === current ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Image
              src={slide.image}
              alt={t("hero.imageAlt")}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-[38%_center] opacity-95 sm:object-[45%_center]"
            />
          </div>
        ))}
        <div className="hero-overlay absolute inset-0 z-10" />
        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_78%_35%,rgba(224,177,53,0.22),transparent_35%)]" />
      </div>

      {/* Main Content Area */}
      <div className="container-lux relative z-20 flex min-h-[520px] min-w-0 flex-col justify-center py-10 sm:min-h-[580px] sm:py-12 lg:min-h-[610px]">
        <div className="mx-auto w-full min-w-0 max-w-2xl text-center lg:ml-auto lg:mr-0 lg:max-w-xl lg:text-left">
          <div className="mb-4 flex min-w-0 flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-gold-500/40 bg-maroon-950/60 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-gold-300 shadow-sm backdrop-blur">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span className="min-w-0 truncate">
                {activeSlide.badgeLocation}
              </span>
            </span>
            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-cream-200/25 bg-maroon-950/50 px-3 py-1.5 text-[11px] font-medium text-cream-100/90 shadow-sm backdrop-blur">
              <HighlightIcon
                className="h-3.5 w-3.5 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span className="min-w-0 truncate">
                {activeSlide.badgeHighlight}
              </span>
            </span>
          </div>

          <h1 className="min-w-0 max-w-full break-words font-display text-[2.1rem] font-bold leading-[1.14] tracking-tight sm:text-5xl lg:text-[3.65rem]">
            <span className="text-gold-gradient text-gold-shadow block">
              {activeSlide.title1}
            </span>
            <span className="text-gold-gradient text-gold-shadow mt-1 block">
              {activeSlide.title2}
            </span>
          </h1>

          <div className="mx-auto mt-4 flex min-w-0 max-w-full items-center justify-center gap-3 lg:mx-0 lg:justify-start">
            <span className="h-px w-10 shrink-0 bg-gold-400/80" />
            <span className="min-w-0 max-w-full break-words text-center text-[10px] font-semibold leading-5 tracking-[0.14em] text-gold-300 sm:text-[11px] sm:tracking-[0.18em]">
              {activeSlide.tagline}
            </span>
            <span className="h-px w-10 shrink-0 bg-gold-400/80" />
          </div>

          <p className="mx-auto mt-4 max-w-full break-words px-1 text-[15px] leading-7 text-cream-100 sm:mt-5 sm:max-w-md sm:text-lg sm:leading-8 lg:mx-0">
            {activeSlide.description}
          </p>

          <div className="mt-6 flex min-w-0 max-w-full flex-col items-center gap-2.5 sm:mt-7 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href={activeSlide.href1}
              className="btn-gold w-full min-w-0 max-w-full whitespace-normal px-4 text-[13px] text-center leading-5 shadow-lg sm:w-auto sm:px-5 sm:text-sm"
            >
              <span className="min-w-0 break-words">{activeSlide.label1}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            </Link>
            <a
              href={activeSlide.href2}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold w-full min-w-0 max-w-full whitespace-normal px-4 text-[13px] text-center leading-5 sm:w-auto sm:px-5 sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-words">{activeSlide.label2}</span>
            </a>
          </div>

          <p className="mx-auto mt-5 max-w-full break-words text-[10px] font-medium leading-5 tracking-wide text-cream-200/80 sm:text-[11px]">
            {activeSlide.footerBadge}
          </p>
        </div>
      </div>

      {/* Decorative Brand Emblem */}
      <div className="pointer-events-none absolute bottom-8 right-6 z-20 hidden opacity-40 lg:block">
        <Emblem id="hero" className="h-32 w-32" />
      </div>

      {/* Slider Controls & Indicators */}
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
          {slides.map((slide, index) => {
            const active = index === current;

            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCurrent(index)}
                aria-label={t("hero.slideAria", {
                  current: index + 1,
                  total: slides.length,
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

      {/* Bottom Gold Accent Line */}
      <div className="absolute inset-x-0 bottom-0 z-30 h-1 bg-gradient-to-r from-gold-700/20 via-gold-400 to-gold-700/20" />
    </section>
  );
}
