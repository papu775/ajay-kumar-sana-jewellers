import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { FaqForm } from "@/components/admin/FaqForm";
import { getAdminFaq } from "@/lib/data/admin";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import { isValidUuid } from "@/lib/utils";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminFaqs.editTitle"),
    robots: { index: false, follow: false },
  };
}

export default async function EditFaqPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await connection();

  const [{ id }, query] = await Promise.all([params, searchParams]);

  if (!isValidUuid(id)) notFound();

  const faq = await getAdminFaq(id);

  if (!faq) notFound();

  return <FaqForm faq={faq} saved={query.saved === "1"} />;
}
