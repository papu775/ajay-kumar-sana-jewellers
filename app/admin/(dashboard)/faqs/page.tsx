import type { Metadata } from "next";
import { connection } from "next/server";

import { FaqList } from "@/components/admin/FaqList";
import { getAdminFaqs } from "@/lib/data/admin";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminFaqs.title"),
    robots: { index: false, follow: false },
  };
}

export default async function AdminFaqsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await connection();

  const [faqs, locale, params] = await Promise.all([
    getAdminFaqs(),
    getLocale(),
    searchParams,
  ]);

  return (
    <FaqList faqs={faqs} locale={locale} saved={params.saved === "1"} />
  );
}
