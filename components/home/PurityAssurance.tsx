"use client";

import {
  Award,
  CheckCircle2,
  FileText,
  Fingerprint,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { useLocale, useT } from "@/lib/i18n/client";

export function PurityAssurance() {
  const t = useT();
  const { locale } = useLocale();

  const hallmarkPillars = [
    {
      icon: Fingerprint,
      title: t("purityAssurance.bisHuid"),
      desc: t("purityAssurance.bisHuidDesc"),
      badge: "HUID Verified",
    },
    {
      icon: Scale,
      title: t("purityAssurance.caratometer"),
      desc: t("purityAssurance.caratometerDesc"),
      badge: "Precision 99.9%",
    },
    {
      icon: RefreshCw,
      title: t("purityAssurance.exchange"),
      desc: t("purityAssurance.exchangeDesc"),
      badge: "Fair Value",
    },
    {
      icon: FileText,
      title: t("purityAssurance.transparent"),
      desc: t("purityAssurance.transparentDesc"),
      badge: "GST Invoice",
    },
  ];

  return (
    <section className="bg-cream-50 py-14 sm:py-18 border-b border-gold-500/25">
      <div className="container-lux">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-600/30 bg-gold-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-700 mb-3">
            <ShieldCheck className="h-4 w-4 text-gold-600" />
            <span>{t("purityAssurance.eyebrow")}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-maroon-950 tracking-tight">
            {t("purityAssurance.title")}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-soft leading-relaxed">
            {t("purityAssurance.subtitle")}
          </p>
        </div>

        {/* 3 Hallmark Anatomy Badge Card */}
        <div className="mb-12 overflow-hidden rounded-3xl border border-gold-500/40 bg-gradient-to-r from-maroon-950 via-[#400710] to-maroon-950 p-6 sm:p-8 text-cream-50 shadow-lux">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              {locale === "bn" ? "সরকারি হলমার্কের ৩টি চিহ্ন চিনুন" : "Recognize Official 3 Hallmark Symbols"}
            </span>
            <p className="text-xs text-cream-200/70 mt-1">
              {locale === "bn"
                ? "ভারত সরকারের বিআইএস (BIS) নিয়ম অনুসারে প্রতিটি আসল সোনার গয়নায় এই তিনটি চিহ্ন থাকা বাধ্যতামূলক।"
                : "According to Govt of India BIS guidelines, genuine gold jewellery must bear these 3 hallmarks."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Symbol 1: BIS Triangle Logo */}
            <div className="rounded-2xl border border-gold-500/30 bg-maroon-950/60 p-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/40 mb-3">
                <ShieldCheck className="h-7 w-7 text-gold-400" />
              </div>
              <h4 className="font-display text-base font-bold text-gold-300">
                ১. BIS ত্রিভুজ লোগো
              </h4>
              <p className="text-xs text-cream-200/80 mt-1">
                {locale === "bn"
                  ? "ব্যুরো অব ইন্ডিয়ান স্ট্যান্ডার্ডস-এর অফিশিয়াল হলমার্ক মার্ক।"
                  : "Official Bureau of Indian Standards hallmark seal."}
              </p>
            </div>

            {/* Symbol 2: Purity Mark */}
            <div className="rounded-2xl border border-gold-500/30 bg-maroon-950/60 p-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/40 mb-3">
                <Sparkles className="h-7 w-7 text-gold-400" />
              </div>
              <h4 className="font-display text-base font-bold text-gold-300">
                ২. 22K 916 পিউরিটি
              </h4>
              <p className="text-xs text-cream-200/80 mt-1">
                {locale === "bn"
                  ? "২২ ক্যারেট সোনায় ৯১.৬% খাঁটি সোনার স্পষ্ট খোদাইকৃত প্রমাণ।"
                  : "Laser engraved guarantee of 91.6% pure gold content."}
              </p>
            </div>

            {/* Symbol 3: 6-Digit HUID Code */}
            <div className="rounded-2xl border border-gold-500/30 bg-maroon-950/60 p-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/40 mb-3">
                <Fingerprint className="h-7 w-7 text-gold-400" />
              </div>
              <h4 className="font-display text-base font-bold text-gold-300">
                ৩. ৬-সংখ্যার ইউনিক HUID
              </h4>
              <p className="text-xs text-cream-200/80 mt-1">
                {locale === "bn"
                  ? "BIS Care অ্যাপে সরাসরি যাচাইযোগ্য অনন্য কোড।"
                  : "Unique tracking code verifiable on official BIS Care app."}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hallmarkPillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-lux"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-700 transition group-hover:bg-maroon-900 group-hover:text-gold-300">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 bg-cream-100 rounded-full px-2.5 py-0.5">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-maroon-950 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-soft leading-5">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
