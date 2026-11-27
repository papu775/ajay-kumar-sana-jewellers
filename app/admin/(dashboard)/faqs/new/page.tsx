import type { Metadata } from "next";
import { connection } from "next/server";

import { FaqForm } from "@/components/admin/FaqForm";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminFaqs.createTitle"),
    robots: { index: false, follow: false },
  };
}

export default async function NewFaqPage() {
  await connection();

  return <FaqForm />;
}
