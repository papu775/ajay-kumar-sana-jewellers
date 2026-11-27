import type { Locale } from "@/lib/i18n/dictionary";
import type { CmsPage } from "@/lib/types";
import { truncate } from "@/lib/utils";

type CmsPageText = Pick<
  CmsPage,
  "titleBn" | "titleEn" | "contentBn" | "contentEn"
>;

export function cmsPageTitle(
  page: Pick<CmsPage, "titleBn" | "titleEn">,
  locale: Locale,
): string {
  return locale === "en"
    ? page.titleEn?.trim() || page.titleBn
    : page.titleBn;
}

export function cmsPageContent(
  page: Pick<CmsPage, "contentBn" | "contentEn">,
  locale: Locale,
): string {
  return locale === "en"
    ? page.contentEn?.trim() || page.contentBn
    : page.contentBn;
}

export function cmsPageMetaDescription(
  page: Pick<
    CmsPage,
    "metaDescriptionBn" | "metaDescriptionEn" | "contentBn" | "contentEn"
  >,
  locale: Locale,
): string {
  const description =
    locale === "en"
      ? page.metaDescriptionEn?.trim() || page.metaDescriptionBn?.trim()
      : page.metaDescriptionBn?.trim() || page.metaDescriptionEn?.trim();

  if (description) return description;

  return truncate(plainTextFromHtml(cmsPageContent(page, locale)), 160);
}

/** Strips editor markup so it can be reused in metadata and list previews. */
export function plainTextFromHtml(html: string | null | undefined): string {
  if (!html) return "";

  return html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|h[1-6]|li|tr|div|blockquote)>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function isCmsTextEmpty(value: string | null | undefined): boolean {
  return plainTextFromHtml(value).length === 0;
}

export type { CmsPageText };
