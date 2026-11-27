import type { Metadata } from "next";
import { connection } from "next/server";

import { CmsPageList } from "@/components/admin/CmsPageList";
import { getAdminCmsPages } from "@/lib/data/admin";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminPages.title"),
    robots: { index: false, follow: false },
  };
}

export default async function AdminPagesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await connection();

  const [pages, locale, params] = await Promise.all([
    getAdminCmsPages(),
    getLocale(),
    searchParams,
  ]);

  return (
    <CmsPageList
      pages={pages}
      locale={locale}
      saved={params.saved === "1"}
    />
  );
}
