"use client";

import { useState } from "react";
import {
  Calculator,
  ChevronRight,
  Info,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";

import { useLocale, useT } from "@/lib/i18n/client";
import { formatNumber } from "@/lib/i18n/dictionary";
import type { GoldRatesConfig } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// Standard benchmark gold rates for West Bengal (Hooghly region)
export const GOLD_RATES = {
  "24k": { rate: 7850, labelBn: "২৪ ক্যারেট সোনা (৯৯.৯%)", labelEn: "24K Fine Gold (99.9%)", purity: "99.9%" },
  "22k": { rate: 7250, labelBn: "২২ ক্যারেট হলমার্ক (৯১.৬%)", labelEn: "22K BIS Hallmark (91.6%)", purity: "91.6%" },
  "18k": { rate: 5980, labelBn: "১৮ ক্যারেট সোনা (৭৫.০%)", labelEn: "18K Gold (75.0%)", purity: "75.0%" },
  silver: { rate: 94, labelBn: "খাঁটি রুপো (প্রতি গ্রাম)", labelEn: "Fine Silver (per gram)", purity: "99.9%" },
} as const;

export function GoldPriceCalculator({
  isOpen,
  onClose,
  whatsappNumber,
  customRates,
}: {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber: string;
  customRates?: GoldRatesConfig;
}) {
  const t = useT();
  const { locale } = useLocale();

  const [karat, setKarat] = useState<"22k" | "24k" | "18k">("22k");
  const [weight, setWeight] = useState<number>(8); // default to 8 grams (1 bhari approx)
  const [makingRatePercent, setMakingRatePercent] = useState<number>(10); // 10% making

  if (!isOpen) return null;

  const currentRate = customRates ? customRates[karat] : GOLD_RATES[karat].rate;
  const goldValue = Math.round(weight * currentRate);
  const makingCharges = Math.round(goldValue * (makingRatePercent / 100));
  const subtotal = goldValue + makingCharges;
  const gst = Math.round(subtotal * 0.03); // 3% GST on jewellery in India
  const grandTotal = subtotal + gst;

  const karatLabel =
    locale === "bn"
      ? GOLD_RATES[karat].labelBn
      : GOLD_RATES[karat].labelEn;

  const waText =
    locale === "bn"
      ? `নমস্কার, আমি অজয় কুমার সানা জুয়েলার্স ওয়েবসাইট থেকে সোনার আনুমানিক হিসাব করেছি:\n- ক্যারেট: ${karatLabel}\n- ওজন: ${weight} গ্রাম\n- আনুমানিক মেকিং: ${makingRatePercent}%\n- মোট আনুমানিক মূল্য: ₹${grandTotal.toLocaleString("en-IN")}\nএই ধরনের গয়নার ডিজাইন ও সঠিক মূল্য জানতে চাই।`
      : `Hello, I estimated gold jewellery price on your website:\n- Karat: ${karatLabel}\n- Weight: ${weight}g\n- Making: ${makingRatePercent}%\n- Estimated Total: ₹${grandTotal.toLocaleString("en-IN")}\nI would like to inquire about designs and final quotes.`;

  const waHref = buildWhatsAppUrl(whatsappNumber, waText);

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-maroon-950/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="calc-title"
        className="relative z-10 w-full max-w-lg min-w-0 overflow-hidden rounded-3xl border border-gold-500/40 bg-cream-50 shadow-2xl animate-fade-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gold-500/30 bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 px-6 py-4 text-cream-50">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/30">
              <Calculator className="h-5 w-5" />
            </span>
            <div>
              <h2 id="calc-title" className="font-display text-lg font-bold text-gold-300">
                {t("calc.modalTitle")}
              </h2>
              <p className="text-[11px] text-cream-200/70">
                {t("calc.subtitle")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-gold-300/80 hover:bg-gold-500/10 hover:text-gold-200 transition"
            aria-label={t("common.close")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Karat Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-maroon-950 mb-2">
              {t("calc.selectKarat")}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["22k", "24k", "18k"] as const).map((k) => {
                const isSelected = karat === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKarat(k)}
                    className={`flex flex-col items-center justify-center rounded-2xl border p-2.5 text-center transition ${
                      isSelected
                        ? "border-gold-500 bg-maroon-950 text-gold-300 shadow-md ring-2 ring-gold-400/30"
                        : "border-maroon-900/15 bg-white text-maroon-900 hover:border-gold-500/40 hover:bg-cream-100"
                    }`}
                  >
                    <span className="font-display text-sm font-bold uppercase">
                      {k.toUpperCase()} {k === "22k" ? "★ Hallmark" : ""}
                    </span>
                    <span className="text-[11px] mt-0.5 opacity-90">
                      ₹{(customRates ? customRates[k] : GOLD_RATES[k].rate).toLocaleString("en-IN")}/g
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weight Slider & Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-maroon-950">
                {t("calc.weightLabel")}
              </label>
              <span className="font-display text-base font-bold text-maroon-900">
                {formatNumber(weight, locale)} {locale === "bn" ? "গ্রাম" : "g"}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={80}
              step={0.5}
              value={weight}
              onChange={(e) => setWeight(parseFloat(e.target.value) || 1)}
              className="w-full accent-gold-600 cursor-pointer"
            />
            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {[2, 4, 8, 11.66, 16, 25, 40].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setWeight(preset)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border transition ${
                    weight === preset
                      ? "bg-maroon-900 text-gold-300 border-maroon-900"
                      : "bg-white text-maroon-900 border-maroon-900/15 hover:border-gold-400"
                  }`}
                >
                  {formatNumber(preset, locale)}g
                  {preset === 11.66 ? ` (${locale === "bn" ? "১ ভরি" : "1 Bhari"})` : ""}
                </button>
              ))}
            </div>
          </div>

          {/* Making Charges Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-maroon-950">
                {t("calc.makingCharge")}
              </label>
              <span className="text-xs font-bold text-maroon-900">
                {formatNumber(makingRatePercent, locale)}%
              </span>
            </div>
            <input
              type="range"
              min={6}
              max={18}
              step={1}
              value={makingRatePercent}
              onChange={(e) => setMakingRatePercent(parseInt(e.target.value, 10))}
              className="w-full accent-gold-600 cursor-pointer"
            />
          </div>

          {/* Breakdown Card */}
          <div className="rounded-2xl border border-gold-500/35 bg-white p-4 shadow-sm space-y-2 text-xs">
            <div className="flex justify-between text-ink-soft">
              <span>{t("calc.goldValue")} ({formatNumber(weight, locale)}g × ₹{currentRate.toLocaleString("en-IN")})</span>
              <span className="font-semibold text-maroon-950">₹{goldValue.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>{t("calc.makingValue")} ({formatNumber(makingRatePercent, locale)}%)</span>
              <span className="font-semibold text-maroon-950">₹{makingCharges.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>{t("calc.gstValue")}</span>
              <span className="font-semibold text-maroon-950">₹{gst.toLocaleString("en-IN")}</span>
            </div>
            <div className="border-t border-gold-500/25 pt-2 flex justify-between items-center text-sm font-bold text-maroon-950">
              <span className="font-display text-base text-maroon-900">{t("calc.estTotal")}</span>
              <span className="font-display text-lg text-gold-700 font-extrabold">
                ₹{grandTotal.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="flex items-start gap-1.5 text-[11px] leading-4 text-ink-soft/80">
            <Info className="h-3.5 w-3.5 shrink-0 text-gold-600 mt-0.5" />
            <span>{t("calc.disclaimer")}</span>
          </p>

          {/* WhatsApp CTA */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold w-full text-center flex items-center justify-center gap-2 py-3 shadow-lg"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t("calc.inquireWhatsApp")}</span>
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
