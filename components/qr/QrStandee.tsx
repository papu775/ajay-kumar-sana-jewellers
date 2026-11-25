"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Clock,
  Copy,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";
import { useLocale, useT } from "@/lib/i18n/client";
import { localizeStoreText } from "@/lib/i18n/dictionary";
import { formatPhoneDisplay } from "@/lib/utils";

function subscribe() {
  return () => {};
}

function getClientUrl() {
  return `${window.location.origin}/`;
}

export function QrStandee({
  storeName,
  address,
  openingHours,
  whatsappNumber,
  initialUrl,
}: {
  storeName: string;
  address: string;
  openingHours: string;
  whatsappNumber: string;
  initialUrl: string;
}) {
  const t = useT();
  const locale = useLocale().locale;
  // The live origin is read after hydration so the QR always points at the
  // domain the customer is actually viewing (and never a hard-coded preview
  // URL). The server-provided URL keeps the page useful without JS.
  const url = useSyncExternalStore(subscribe, getClientUrl, () => initialUrl);
  const displayUrl = url.replace(/\/+$/, "");

  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(displayUrl);
    } catch {
      const field = document.createElement("textarea");
      field.value = displayUrl;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();

      try {
        document.execCommand("copy");
      } catch {
        // Nothing else to try; the URL stays visible on the standee.
      }

      document.body.removeChild(field);
    }

    setCopied(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div className="qr-standee w-full max-w-md overflow-hidden rounded-[26px] border-2 border-gold-500/70 bg-cream-50 shadow-lux">
      <div className="relative overflow-hidden bg-maroon-radial px-6 pb-6 pt-7 text-center text-cream-50">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full border border-gold-500/15"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-14 -right-8 h-36 w-36 rounded-full border border-gold-500/15"
        />

        <Emblem id="qr-standee" className="mx-auto h-16 w-16" />
        <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.24em] text-gold-400">
          {t("qr.storeSince")}
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold leading-tight text-gold-300">
          {storeName}
        </h1>
        <p className="mt-1 text-[11px] tracking-wide text-cream-100/80">
          {t("qr.tagline")}
        </p>
      </div>

      <div className="px-6 pb-6 pt-5 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-700">
          {t("qr.scan")}
        </p>
        <h2 className="mt-1 font-display text-lg font-bold text-maroon-900">
          {t("qr.collection")}
        </h2>

        <div className="mx-auto mt-4 w-fit rounded-2xl border border-gold-500/40 bg-white p-3 shadow-[0_14px_34px_-24px_rgba(38,4,9,0.55)]">
          <QRCodeSVG
            value={displayUrl}
            size={200}
            level="M"
            marginSize={1}
            bgColor="#ffffff"
            fgColor="#4a0404"
            title={`${storeName} — ${displayUrl}`}
            className="h-auto w-full max-w-[200px]"
          />
        </div>

        <p className="mt-3 text-[11px] text-ink-soft">
          {t("qr.scanHint")}
        </p>
        <p className="mt-1 break-all font-mono text-[10px] text-maroon-800">
          {displayUrl}
        </p>

        <noscript>
          <p className="mt-2 rounded-lg border border-gold-500/30 bg-cream-100 px-2 py-1.5 text-[10px] text-ink-soft">
            {t("qr.noJs", { url: displayUrl })}
          </p>
        </noscript>

        <div className="mt-5 grid gap-2 border-t border-gold-500/20 pt-4 text-left text-xs leading-5 text-ink-soft">
          <p className="flex items-start gap-2">
            <MapPin
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700"
              aria-hidden="true"
            />
            {localizeStoreText(address, locale)}
          </p>
          <p className="flex items-start gap-2">
            <Clock
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700"
              aria-hidden="true"
            />
            {localizeStoreText(openingHours, locale)}
          </p>
          <p className="flex items-start gap-2">
            <Phone
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700"
              aria-hidden="true"
            />
            <a
              href={`tel:+${whatsappNumber}`}
              className="transition hover:text-maroon-800"
            >
              {formatPhoneDisplay(whatsappNumber)}
            </a>
          </p>
        </div>
      </div>

      <div className="no-print grid gap-2 border-t border-gold-500/25 bg-cream-100 px-5 py-4 sm:grid-cols-2">
        <button type="button" onClick={copyLink} className="btn-ghost">
          {copied ? (
            <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          {copied ? t("qr.copied") : t("qr.copy")}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-maroon"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          {t("qr.print")}
        </button>
      </div>

      <p className="no-print bg-cream-100 px-5 pb-4 text-center text-[10px] leading-4 text-ink-soft">
        {t("qr.printHint")}
      </p>
    </div>
  );
}
