import type { Metadata } from "next";
import { connection } from "next/server";

import { OfferManager } from "@/components/admin/OfferManager";
import { getAdminOffers } from "@/lib/data/admin";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminOffers.title"),
    robots: { index: false, follow: false },
  };
}

export default async function AdminOffersPage() {
  await connection();

  const [offers, locale] = await Promise.all([
    getAdminOffers(),
    getLocale(),
  ]);

  return <OfferManager offers={offers} locale={locale} />;
}
