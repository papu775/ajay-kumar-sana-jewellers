import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { ArrowLeft } from "lucide-react";

import { QrStandee } from "@/components/qr/QrStandee";
import { getStoreSettings } from "@/lib/data/public";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { getSiteUrl } from "@/lib/supabase/env";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "qr.pageTitle"),
    description: translate(locale, "qr.pageDescription"),
    alternates: { canonical: "/qr" },
    robots: { index: false, follow: false },
  };
}

function firstHeaderValue(value: string | null): string | null {
  if (!value) return null;
  return value.split(",")[0]?.trim() || null;
}

export default async function QrPage() {
  const [settings, headerList, locale] = await Promise.all([
    getStoreSettings(),
    headers(),
    getLocale(),
  ]);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  // Prefer the host the visitor actually used so the printed QR always points
  // at the live storefront, even when NEXT_PUBLIC_SITE_URL is not configured.
  const host = firstHeaderValue(
    headerList.get("x-forwarded-host") ?? headerList.get("host"),
  );
  const forwardedProto = firstHeaderValue(
    headerList.get("x-forwarded-proto"),
  );
  const isLocalHost =
    !host ||
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("[::1]");
  const protocol = forwardedProto ?? (isLocalHost ? "http" : "https");
  const initialUrl = host ? `${protocol}://${host}/` : `${getSiteUrl()}/`;

  return (
    <main className="qr-page flex min-h-screen flex-col items-center justify-center bg-cream-motif px-4 py-10">
      <QrStandee
        storeName={settings.storeName}
        address={settings.address}
        openingHours={settings.openingHours}
        whatsappNumber={settings.whatsappNumber}
        initialUrl={initialUrl}
      />

      <div className="no-print mt-6 w-full max-w-md rounded-2xl border border-gold-500/25 bg-cream-50 p-4 text-center text-[11px] leading-5 text-ink-soft">
        <p className="font-semibold text-maroon-900">{t("qr.howTitle")}</p>
        <p className="mt-1">{t("qr.how")}</p>
        <Link
          href="/"
          className="link-underline mt-3 inline-flex text-xs font-semibold"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {t("qr.back")}
        </Link>
      </div>
    </main>
  );
}
