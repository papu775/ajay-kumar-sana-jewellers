"use client";

import { useEffect, useRef, useState } from "react";
import {
  Calculator,
  ChevronRight,
  Crown,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

import { GoldPriceCalculator } from "@/components/home/GoldPriceCalculator";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatNumber } from "@/lib/i18n/dictionary";
import type { StoreSettings } from "@/lib/types";
import { formatPhoneDisplay } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useShortlistStore } from "@/store/useShortlistStore";

export function VipConcierge({ settings }: { settings: StoreSettings }) {
  const t = useT();
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const shortlistItems = useShortlistStore((state) => state.items);
  const openShortlist = useShortlistStore((state) => state.openDrawer);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const waHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    locale === "bn"
      ? "নমস্কার, আমি অজয় কুমার সানা জুয়েলার্স ওয়েবসাইট থেকে ভিআইপি সহায়তার জন্য মেসেজ করছি। গয়না সম্পর্কে জানতে চাই।"
      : "Hello, I am contacting Ajay Kumar Sana Jewellers for VIP concierge assistance regarding jewellery.",
  );

  return (
    <>
      <div ref={menuRef} className="fixed bottom-6 right-5 z-[80] flex flex-col items-end">
        {/* Popover Card */}
        {isOpen && (
          <div className="mb-3 w-80 max-w-[92vw] overflow-hidden rounded-3xl border border-gold-500/40 bg-maroon-950/95 text-cream-50 shadow-2xl backdrop-blur-md animate-fade-up">
            {/* Header */}
            <div className="border-b border-gold-500/25 bg-gradient-to-r from-maroon-950 via-[#42060e] to-maroon-950 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/30">
                    <Crown className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-gold-300">
                      {t("concierge.title")}
                    </h3>
                    <p className="text-[10px] text-gold-400/80">
                      {settings.storeName}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-1 text-cream-200/70 hover:bg-gold-500/10 hover:text-gold-200 transition"
                  aria-label={t("common.close")}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-xs text-cream-100/90 leading-relaxed">
                {t("concierge.greeting")}
              </p>
            </div>

            {/* Quick Action Links */}
            <div className="p-3 space-y-1.5 text-xs">
              {/* WhatsApp Live Consult */}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-2.5 text-emerald-200 transition hover:bg-emerald-900/40 hover:border-emerald-400"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span className="font-semibold">{t("concierge.chatExpert")}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-emerald-400" />
              </a>

              {/* Direct Phone Call */}
              <a
                href={`tel:+${settings.whatsappNumber}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-xl border border-gold-500/25 bg-maroon-900/50 p-2.5 text-cream-100 transition hover:bg-gold-500/15 hover:border-gold-400/60"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500/20 text-gold-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="font-semibold block">{t("concierge.callStore")}</span>
                    <span className="text-[10px] text-gold-300/80">{formatPhoneDisplay(settings.whatsappNumber)}</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-gold-400" />
              </a>

              {/* Gold Rate & Calculator */}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsCalcOpen(true);
                }}
                className="w-full flex items-center justify-between rounded-xl border border-gold-500/25 bg-maroon-900/50 p-2.5 text-cream-100 transition hover:bg-gold-500/15 hover:border-gold-400/60"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500/20 text-gold-300">
                    <Calculator className="h-4 w-4" />
                  </span>
                  <span className="font-semibold">{t("concierge.checkRate")}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gold-400" />
              </button>

              {/* View Shortlist */}
              {shortlistItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    openShortlist();
                  }}
                  className="w-full flex items-center justify-between rounded-xl border border-gold-500/30 bg-gold-500/15 p-2.5 text-gold-200 transition hover:bg-gold-500/25"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500/30 text-gold-300">
                      <Heart className="h-4 w-4 fill-gold-300" />
                    </span>
                    <span className="font-semibold">
                      {t("concierge.viewSaved")} ({formatNumber(shortlistItems.length, locale)})
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gold-400" />
                </button>
              )}

              {/* Store Directions */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${settings.storeName} ${settings.address}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-xl border border-gold-500/20 bg-maroon-900/30 p-2.5 text-cream-200/80 transition hover:bg-gold-500/10"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream-100/10 text-gold-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="font-medium">{t("concierge.storeVisit")}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gold-400/60" />
              </a>
            </div>
          </div>
        )}

        {/* Floating Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={t("concierge.btnLabel")}
          className="group relative flex items-center gap-2.5 rounded-full border border-gold-400/70 bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 px-4 py-3 text-gold-300 shadow-gold transition-all duration-300 hover:scale-105 active:scale-95 animate-pulse-gold"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
          </span>
          <Crown className="h-5 w-5 text-gold-300 transition-transform group-hover:rotate-12" />
          <span className="hidden sm:inline font-display text-xs font-bold tracking-wider uppercase text-gold-200">
            {t("concierge.btnLabel")}
          </span>
        </button>
      </div>

      {/* Standalone Calculator Modal Triggered from Concierge */}
      <GoldPriceCalculator
        isOpen={isCalcOpen}
        onClose={() => setIsCalcOpen(false)}
        whatsappNumber={settings.whatsappNumber}
      />
    </>
  );
}
