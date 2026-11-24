/**
 * "হালকা ওজন" (daily wear) classification without changing the database.
 *
 * A product is treated as lightweight when either:
 *  - its title/description/spec mentions everyday or lightweight wording, or
 *  - a gram weight can be parsed from `weight_or_spec` and is at or below the
 *    threshold below.
 *
 * Gram matching is deliberately used as a weight signal (not a keyword), so
 * heavy bridal sets never leak into the daily-wear filter just because their
 * spec contains the word "গ্রাম".
 */

const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";

export const LIGHTWEIGHT_MAX_GRAMS = 18;

const LIGHTWEIGHT_KEYWORDS = [
  "হালকা",
  "প্রতিদিন",
  "উপহার",
  "daily",
  "lightweight",
  "light weight",
  "light-weight",
  "everyday",
  "gift",
] as const;

function fromBengaliDigits(value: string): string {
  return value.replace(/[০-৯]/g, (digit) =>
    String(BENGALI_DIGITS.indexOf(digit)),
  );
}

export function hasLightweightKeyword(
  value: string | null | undefined,
): boolean {
  if (!value) return false;

  const text = value.toLowerCase();
  return LIGHTWEIGHT_KEYWORDS.some((keyword) => text.includes(keyword));
}

/**
 * Returns the heaviest gram value found in a spec string, or null when the
 * string has no parseable weight. Supports Bengali and ASCII digits.
 */
export function parseWeightGrams(
  value: string | null | undefined,
): number | null {
  if (!value) return null;

  const text = fromBengaliDigits(value).toLowerCase();
  const matches: number[] = [];

  for (const match of text.matchAll(/(\d+(?:\.\d+)?)\s*গ্রাম/g)) {
    const grams = Number.parseFloat(match[1]);
    if (Number.isFinite(grams)) matches.push(grams);
  }

  for (const match of text.matchAll(
    /(\d+(?:\.\d+)?)\s*(?:grams?|gms?|g)\b/g,
  )) {
    const grams = Number.parseFloat(match[1]);
    if (Number.isFinite(grams)) matches.push(grams);
  }

  if (matches.length === 0) return null;

  // Sets can list several weights; use the heaviest piece so a heavy set is
  // never mislabelled as lightweight.
  return Math.max(...matches);
}

type LightweightCandidate = {
  title: string;
  description?: string | null;
  weight_or_spec?: string | null;
};

export function isLightweightProduct(
  product: LightweightCandidate,
): boolean {
  const text = [product.title, product.description, product.weight_or_spec]
    .filter(Boolean)
    .join(" ");

  if (hasLightweightKeyword(text)) return true;

  const grams = parseWeightGrams(product.weight_or_spec);
  return grams !== null && grams <= LIGHTWEIGHT_MAX_GRAMS;
}
