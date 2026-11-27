/**
 * Utility to extract numeric prices from price note strings
 * containing Bengali or English numerals (e.g. "₹১,২৫,০০০ (আনুমানিক)", "₹85,000").
 */
export function extractPriceNumber(
  priceNote: string | null | undefined,
): number | null {
  if (!priceNote) return null;
  const bengaliMap: Record<string, string> = {
    "০": "0",
    "১": "1",
    "২": "2",
    "৩": "3",
    "৪": "4",
    "৫": "5",
    "৬": "6",
    "৭": "7",
    "৮": "8",
    "৯": "9",
  };
  const normalized = priceNote
    .replace(/[০-৯]/g, (digit) => bengaliMap[digit] ?? digit)
    .replace(/,/g, "");
  const match = normalized.match(/\d+(\.\d+)?/);
  if (!match) return null;
  const num = parseFloat(match[0]);
  return Number.isNaN(num) ? null : num;
}

export type PriceRangeKey =
  | "all"
  | "under-25k"
  | "25k-50k"
  | "50k-100k"
  | "above-100k";

export function matchPriceRange(
  price: number | null,
  range: PriceRangeKey | string | null | undefined,
): boolean {
  if (!range || range === "all") return true;
  if (price === null) return false;

  switch (range) {
    case "under-25k":
      return price < 25000;
    case "25k-50k":
      return price >= 25000 && price <= 50000;
    case "50k-100k":
      return price >= 50000 && price <= 100000;
    case "above-100k":
      return price > 100000;
    default:
      return true;
  }
}
