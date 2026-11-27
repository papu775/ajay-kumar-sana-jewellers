"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Flame, Loader2, Save, Sparkles } from "lucide-react";

import { updateGoldRatesAction } from "@/app/admin/(dashboard)/settings/actions";
import { AdminSwitch } from "@/components/admin/AdminSwitch";
import { useT } from "@/lib/i18n/client";
import type { GoldRatesConfig } from "@/lib/types";

export function GoldRatesManager({
  initialShow,
  initialRates,
}: {
  initialShow?: boolean;
  initialRates?: GoldRatesConfig;
}) {
  const t = useT();
  const [isPending, startTransition] = useTransition();
  const [showGoldRates, setShowGoldRates] = useState(initialShow !== false);
  const [rates, setRates] = useState<GoldRatesConfig>({
    "24k": initialRates?.["24k"] || 7850,
    "22k": initialRates?.["22k"] || 7250,
    "18k": initialRates?.["18k"] || 5980,
    silver: initialRates?.silver || 94,
  });
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSave = () => {
    setFeedback(null);
    startTransition(async () => {
      const res = await updateGoldRatesAction({
        showGoldRates,
        goldRates: rates,
      });
      if (res.success) {
        setFeedback(res.message || t("adminGoldRates.saved"));
      } else {
        setFeedback(res.message || "Failed to save gold rates.");
      }
    });
  };

  return (
    <section className="admin-card p-4 sm:p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-maroon-900/10 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/20 text-gold-700">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("adminGoldRates.title")}
            </h2>
            <p className="text-xs text-ink-soft">
              {t("adminGoldRates.subtitle")}
            </p>
          </div>
        </div>

        {/* Visibility Toggle */}
        <div className="flex items-center gap-3 self-end sm:self-center">
          <span className="text-xs font-semibold text-maroon-900">
            {t("adminGoldRates.showToggle")}
          </span>
          <AdminSwitch
            checked={showGoldRates}
            onChange={(checked) => setShowGoldRates(checked)}
            label={t("adminGoldRates.showToggle")}
          />
        </div>
      </div>

      {feedback && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Form Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 22K Rate */}
        <div className="rounded-xl border border-gold-500/30 bg-cream-50/60 p-3.5 ring-1 ring-gold-400/20">
          <label className="block text-xs font-bold text-maroon-900 mb-1">
            {t("adminGoldRates.rate22k")} (₹/g)
          </label>
          <input
            type="number"
            value={rates["22k"]}
            onChange={(e) =>
              setRates((prev) => ({
                ...prev,
                "22k": parseFloat(e.target.value) || 0,
              }))
            }
            className="input-lux text-base font-bold text-maroon-950"
          />
          <span className="block text-[10px] text-gold-700 mt-1">
            *হলমার্ক ৯১.৬% সোনার বেঞ্চমার্ক দর
          </span>
        </div>

        {/* 24K Rate */}
        <div className="rounded-xl border border-maroon-900/10 bg-white p-3.5">
          <label className="block text-xs font-bold text-maroon-900 mb-1">
            {t("adminGoldRates.rate24k")} (₹/g)
          </label>
          <input
            type="number"
            value={rates["24k"]}
            onChange={(e) =>
              setRates((prev) => ({
                ...prev,
                "24k": parseFloat(e.target.value) || 0,
              }))
            }
            className="input-lux text-base font-bold text-maroon-950"
          />
          <span className="block text-[10px] text-ink-soft mt-1">
            খাঁটি ৯৯.৯% গোল্ড বার / কয়েন দর
          </span>
        </div>

        {/* 18K Rate */}
        <div className="rounded-xl border border-maroon-900/10 bg-white p-3.5">
          <label className="block text-xs font-bold text-maroon-900 mb-1">
            {t("adminGoldRates.rate18k")} (₹/g)
          </label>
          <input
            type="number"
            value={rates["18k"]}
            onChange={(e) =>
              setRates((prev) => ({
                ...prev,
                "18k": parseFloat(e.target.value) || 0,
              }))
            }
            className="input-lux text-base font-bold text-maroon-950"
          />
          <span className="block text-[10px] text-ink-soft mt-1">
            ১৮ ক্যারেট ৭৫.০% স্টাডেড জুয়েলারি দর
          </span>
        </div>

        {/* Silver Rate */}
        <div className="rounded-xl border border-maroon-900/10 bg-white p-3.5">
          <label className="block text-xs font-bold text-maroon-900 mb-1">
            {t("adminGoldRates.rateSilver")} (₹/g)
          </label>
          <input
            type="number"
            value={rates.silver}
            onChange={(e) =>
              setRates((prev) => ({
                ...prev,
                silver: parseFloat(e.target.value) || 0,
              }))
            }
            className="input-lux text-base font-bold text-maroon-950"
          />
          <span className="block text-[10px] text-ink-soft mt-1">
            রুপোর প্রতি গ্রাম দর (১০০ গ্রাম = ₹{(rates.silver * 100).toLocaleString()})
          </span>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          className="btn-gold"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>{isPending ? t("common.saving") : t("common.save")}</span>
        </button>
      </div>
    </section>
  );
}
