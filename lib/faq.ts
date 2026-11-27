import type { Locale } from "@/lib/i18n/dictionary";
import type { Faq } from "@/lib/types";

export function faqQuestion(
  faq: Pick<Faq, "questionBn" | "questionEn">,
  locale: Locale,
): string {
  return locale === "en"
    ? faq.questionEn?.trim() || faq.questionBn
    : faq.questionBn;
}

export function faqAnswer(
  faq: Pick<Faq, "answerBn" | "answerEn">,
  locale: Locale,
): string {
  return locale === "en"
    ? faq.answerEn?.trim() || faq.answerBn
    : faq.answerBn;
}

/**
 * Visitor-facing search checks both languages, so a question can be found
 * whichever language the customer types in, regardless of the active locale.
 */
export function faqMatches(faq: Faq, term: string): boolean {
  const needle = term.trim().toLowerCase();
  if (!needle) return true;

  return [
    faq.questionBn,
    faq.questionEn,
    faq.answerBn,
    faq.answerEn,
  ].some((value) => value?.toLowerCase().includes(needle));
}
