import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { CmsPageForm } from "@/components/admin/CmsPageForm";
import { getAdminCmsPage } from "@/lib/data/admin";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { isValidUuid } from "@/lib/utils";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminPages.editTitle"),
    robots: { index: false, follow: false },
  };
}

export default async function EditCmsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await connection();

  const [{ id }, query] = await Promise.all([params, searchParams]);

  if (!isValidUuid(id)) notFound();

  const [page, locale] = await Promise.all([
    getAdminCmsPage(id),
    getLocale(),
  ]);

  if (!page) notFound();

  return (
    <CmsPageForm page={page} locale={locale} saved={query.saved === "1"} />
  );
}
