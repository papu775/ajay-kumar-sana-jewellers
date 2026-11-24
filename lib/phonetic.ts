import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/dictionary";

/**
 * Banglish → Bengali lexicon for the jewellery vocabulary used in the store.
 * Keys are lowercase ASCII tokens (no spaces). The search expansion only runs
 * in Bengali mode, so English typing keeps matching literally.
 */
const LEXICON: Record<string, string> = {
  // Bangles / bracelets
  bala: "বালা",
  balaa: "বালা",
  bangles: "বালা",
  bangle: "বালা",
  churi: "চুড়ি",
  chudi: "চুড়ি",
  churis: "চুড়ি",
  bracelet: "চুড়ি",
  bracelets: "চুড়ি",
  kada: "কাঁড়া",
  kangan: "কঙ্কণ",

  // Rings
  angti: "আংটি",
  angthi: "আংটি",
  angtiya: "আংটি",
  ring: "আংটি",
  rings: "আংটি",

  // Necklaces
  har: "হার",
  haar: "হার",
  necklace: "নেকলেস",
  necklaces: "নেকলেস",
  chain: "চেন",
  chen: "চেন",
  mala: "মালা",
  choker: "চোকার",
  locket: "লকেট",
  pendant: "পেনডেন্ট",
  mangalsutra: "মঙ্গলসূত্র",
  mangal: "মঙ্গল",
  sutra: "সূত্র",
  tabiz: "তাবিজ",

  // Earrings / nose
  kan: "কান",
  kaan: "কান",
  kaner: "কানের",
  kaaner: "কানের",
  dul: "দুল",
  dulh: "দুল",
  earring: "কানের দুল",
  earrings: "কানের দুল",
  jhumka: "ঝুমকা",
  jhumko: "ঝুমকা",
  nath: "নথ",
  nakchabi: "নাকছাবি",
  nosepin: "নাকছাবি",

  // Anklets
  payal: "পায়েল",
  paayal: "পায়েল",
  payel: "পায়েল",
  anklet: "পায়েল",
  nupur: "নূপুর",

  // Head / wedding
  tikli: "টিকলি",
  tiara: "টিয়ারা",
  matha: "মাথা",
  sindoor: "সিঁদুর",
  sankha: "শাঁখা",
  biye: "বিয়ে",
  biyer: "বিয়ের",
  bridal: "বিয়ের",
  puja: "পূজা",
  pujo: "পূজা",
  set: "সেট",

  // Materials / adjectives
  sona: "সোনা",
  sonar: "সোনার",
  suna: "সোনা",
  gold: "সোনা",
  halka: "হালকা",
  halkaa: "হালকা",
  light: "হালকা",
  lightweight: "হালকা",
  daily: "প্রতিদিনের",
  notun: "নতুন",
  new: "নতুন",
};

/** Multi-word phrases that should not be assembled token by token. */
const PHRASES: Record<string, string> = {
  "kaner dul": "কানের দুল",
  "kaaner dul": "কানের দুল",
  "sonar har": "সোনার হার",
  "sonar bala": "সোনার বালা",
  "sonar churi": "সোনার চুড়ি",
  "sonar angti": "সোনার আংটি",
  "sonar necklace": "সোনার নেকলেস",
  "biyer gahana": "বিয়ের গহনা",
  "biyer gahona": "বিয়ের গহনা",
  "biyer har": "বিয়ের হার",
  "biyer bala": "বিয়ের বালা",
  "notun collection": "নতুন সংগ্রহ",
};

function normalizeLatin(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export type PhoneticMatch = {
  /** The raw query as typed. */
  original: string;
  /** Best Bengali rendering of the query, or null when unavailable. */
  bengali: string | null;
};

/**
 * Returns a Bengali rendering for a Latin (Banglish) query when one can be
 * resolved. Bengali input and English mode return null because no assistance
 * is needed there.
 */
export function getPhoneticMatch(
  query: string,
  locale: Locale = DEFAULT_LOCALE,
): PhoneticMatch | null {
  const original = query.trim();

  if (!original || locale !== "bn") return null;
  if (/[\u0980-\u09FF]/.test(original)) return null;

  const normalized = normalizeLatin(original);
  if (!normalized) return null;

  const phrase = PHRASES[normalized];
  if (phrase) {
    return { original, bengali: phrase };
  }

  const joined = normalized.replace(/\s+/g, "");
  const direct = LEXICON[normalized] ?? LEXICON[joined];
  if (direct) {
    return { original, bengali: direct };
  }

  const tokens = normalized.split(" ");
  const mapped = tokens.map((token) => LEXICON[token] ?? null);

  if (mapped.every((token): token is string => Boolean(token))) {
    return { original, bengali: mapped.join(" ") };
  }

  return null;
}

/**
 * Search terms used for the PostgREST `or(...)` filter. Bengali mode adds a
 * Bengali alternative for Banglish input, while the literal query is always
 * kept so codes and English titles still match.
 */
export function expandSearchQuery(
  query: string,
  locale: Locale = DEFAULT_LOCALE,
): string[] {
  const original = query.trim();
  if (!original) return [];

  const match = getPhoneticMatch(original, locale);
  return Array.from(
    new Set([original, ...(match?.bengali ? [match.bengali] : [])]),
  );
}
