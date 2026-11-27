"use client";

import { useState } from "react";
import {
  Calculator,
  Flame,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { GoldPriceCalculator, GOLD_RATES } from "@/components/home/GoldPriceCalculator";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatNumber } from "@/lib/i18n/dictionary";
import type { StoreSettings } from "@/lib/types";

export function GoldRateTicker({
  settings,
}: {
  settings: StoreSettings;
}) {
  const t = useT();
  const { locale } = useLocale();
  const [isCalcOpen, setIsCalcOpen] = useState(false);

  if (settings.showGoldRates === false) {
    return null;
  }

  const rates = settings.goldRates || {
    "24k": GOLD_RATES["24k"].rate,
    "22k": GOLD_RATES["22k"].rate,
    "18k": GOLD_RATES["18k"].rate,
    silver: GOLD_RATES["silver"].rate,
  };

  return (
    <>
      <div className="w-full border-b border-gold-500/25 bg-gradient-to-r from-maroon-950 via-[#36050e] to-maroon-950 text-cream-100 py-1.5 px-3">
        <div className="container-lux flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Left: Live benchmark status */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-display font-semibold tracking-wide text-gold-300 text-[11px] sm:text-xs">
              {t("goldRate.title")}
            </span>
            <span className="hidden sm:inline-block text-gold-400/40">•</span>
            <span className="hidden sm:inline-block text-[10px] text-cream-200/70">
              {t("goldRate.updated")}
            </span>
          </div>

          {/* Center: Rates List */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] sm:text-xs">
            {/* 22K Hallmark Rate (Primary highlight) */}
            <div className="flex items-center gap-1.5 rounded-full bg-gold-500/15 border border-gold-400/40 px-2.5 py-0.5">
              <Sparkles className="h-3 w-3 text-gold-300" />
              <span className="font-bold text-gold-200">
                22K 916: ₹{rates["22k"].toLocaleString("en-IN")}/g
              </span>
            </div>

            {/* 24K Pure Rate */}
            <div className="hidden md:flex items-center gap-1 text-cream-200/90">
              <span className="text-cream-200/60">24K:</span>
              <span className="font-semibold text-gold-300">
                ₹{rates["24k"].toLocaleString("en-IN")}/g
              </span>
            </div>

            {/* 18K Rate */}
            <div className="hidden lg:flex items-center gap-1 text-cream-200/90">
              <span className="text-cream-200/60">18K:</span>
              <span className="font-semibold text-gold-300">
                ₹{rates["18k"].toLocaleString("en-IN")}/g
              </span>
            </div>

            {/* Silver Rate */}
            <div className="hidden xl:flex items-center gap-1 text-cream-200/90">
              <span className="text-cream-200/60">Silver:</span>
              <span className="font-semibold text-cream-100">
                ₹{(rates.silver * 10).toLocaleString("en-IN")}/10g
              </span>
            </div>
          </div>

          {/* Right: Calculator Action Button */}
          <button
            type="button"
            onClick={() => setIsCalcOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/60 bg-gold-500/20 px-3 py-1 text-[11px] font-bold text-gold-200 shadow-sm transition hover:bg-gold-500/35 hover:text-gold-100 active:scale-95 ml-auto sm:ml-0"
          >
            <Calculator className="h-3.5 w-3.5 text-gold-300" />
            <span>{t("goldRate.calculatorBtn")}</span>
          </button>
        </div>
      </div>

      {/* Estimator Modal */}
      <GoldPriceCalculator
        isOpen={isCalcOpen}
        onClose={() => setIsCalcOpen(false)}
        whatsappNumber={settings.whatsappNumber}
        customRates={rates}
      />
    </>
  );
}
