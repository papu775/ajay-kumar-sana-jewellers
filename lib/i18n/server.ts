import "server-only";

import { cookies } from "next/headers";

import {
  LOCALE_COOKIE,
  createTranslator,
  normalizeLocale,
  type Locale,
} from "@/lib/i18n/dictionary";

/**
 * Reads the persisted locale from the request cookie. Using a cookie (rather
 * than localStorage or an Accept-Language guess) keeps the first server render
 * and the client hydration in sync, which avoids language flicker and
 * hydration mismatches.
 */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  return normalizeLocale(store.get(LOCALE_COOKIE)?.value);
}

export async function getTranslator(): Promise<{
  locale: Locale;
  t: ReturnType<typeof createTranslator>;
}> {
  const locale = await getLocale();
  return { locale, t: createTranslator(locale) };
}
