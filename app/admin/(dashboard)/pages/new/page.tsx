import type { Metadata } from "next";
import { connection } from "next/server";

import { CmsPageForm } from "@/components/admin/CmsPageForm";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminPages.createTitle"),
    robots: { index: false, follow: false },
  };
}

export default async function NewCmsPage() {
  await connection();

  const locale = await getLocale();

  return <CmsPageForm locale={locale} />;
}
