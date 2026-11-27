import { z } from "zod";

import { isCmsTextEmpty } from "@/lib/cms";
import { RESERVED_CMS_SLUGS } from "@/lib/constants";
import {
  createTranslator,
  type Translator,
} from "@/lib/i18n/dictionary";
import { normalizePhoneDigits } from "@/lib/utils";

const optionalText = (
  max: number,
  message: string,
) =>
  z
    .string()
    .trim()
    .max(max, message)
    .optional()
    .transform((value) => value || "");

export function createProductSchema(t: Translator) {
  return z.object({
    title: z
      .string()
      .trim()
      .min(2, t("validation.product.titleMin"))
      .max(160, t("validation.product.titleMax")),
    title_en: z
      .string()
      .trim()
      .min(2, t("validation.product.titleEnMin"))
      .max(160, t("validation.product.titleEnMax")),
    code: z
      .string()
      .trim()
      .min(2, t("validation.product.codeMin"))
      .max(40, t("validation.product.codeMax"))
      .regex(/^[A-Za-z0-9-]+$/, t("validation.product.codeFormat"))
      .transform((value) => value.toUpperCase()),
    category_id: z.string().uuid(t("validation.product.categoryRequired")),
    description: optionalText(
      2000,
      t("validation.product.descriptionMax"),
    ),
    description_en: optionalText(
      2000,
      t("validation.product.descriptionMax"),
    ),
    weight_or_spec: optionalText(200, t("validation.product.specMax")),
    weight_or_spec_en: optionalText(200, t("validation.product.specMax")),
    price_note: optionalText(120, t("validation.product.priceMax")),
    price_note_en: optionalText(120, t("validation.product.priceMax")),
    image_url: z
      .string()
      .trim()
      .min(1, t("validation.product.imageRequired"))
      .max(1000, t("validation.product.imageInvalid")),
    is_available: z.boolean(),
    is_featured: z.boolean(),
  });
}

export function createCategorySchema(t: Translator) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, t("validation.category.nameMin"))
      .max(60, t("validation.category.nameMax")),
    name_en: z
      .string()
      .trim()
      .min(2, t("validation.category.nameEnMin"))
      .max(60, t("validation.category.nameEnMax")),
    slug: z
      .string()
      .trim()
      .min(2, t("validation.category.slugMin"))
      .max(60, t("validation.category.slugMax"))
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, t("validation.category.slugFormat")),
  });
}

export function createSettingsSchema(t: Translator) {
  return z.object({
    store_name: z
      .string()
      .trim()
      .min(2, t("validation.settings.storeNameMin"))
      .max(120, t("validation.settings.storeNameMax")),
    whatsapp_number: z
      .string()
      .trim()
      .transform(normalizePhoneDigits)
      .refine(
        (value) => value.length >= 10 && value.length <= 15,
        t("validation.settings.whatsappInvalid"),
      ),
    opening_hours: z
      .string()
      .trim()
      .min(2, t("validation.settings.hoursRequired"))
      .max(120, t("validation.settings.hoursMax")),
    address: z
      .string()
      .trim()
      .min(2, t("validation.settings.addressRequired"))
      .max(300, t("validation.settings.addressMax")),
    offer_text: optionalText(220, t("validation.settings.offerMax")),
    logo_url: optionalText(1000, t("validation.settings.logoUrlInvalid")),
  });
}

export function createHeroSlideSchema(t: Translator) {
  return z.object({
    image_url: z
      .string()
      .trim()
      .min(1, t("validation.heroSlide.imageRequired"))
      .max(1000, t("validation.heroSlide.imageInvalid")),
    href: z
      .string()
      .trim()
      .min(1, t("validation.heroSlide.hrefRequired"))
      .max(500, t("validation.heroSlide.hrefInvalid")),
    eyebrow_bn: optionalText(80, t("validation.heroSlide.eyebrowMax")),
    eyebrow_en: optionalText(80, t("validation.heroSlide.eyebrowMax")),
    title1_bn: z
      .string()
      .trim()
      .min(1, t("validation.heroSlide.titleRequired"))
      .max(80, t("validation.heroSlide.titleMax")),
    title1_en: optionalText(80, t("validation.heroSlide.titleMax")),
    title2_bn: optionalText(80, t("validation.heroSlide.titleMax")),
    title2_en: optionalText(80, t("validation.heroSlide.titleMax")),
    tagline_bn: optionalText(140, t("validation.heroSlide.taglineMax")),
    tagline_en: optionalText(140, t("validation.heroSlide.taglineMax")),
    description_bn: optionalText(400, t("validation.heroSlide.descriptionMax")),
    description_en: optionalText(400, t("validation.heroSlide.descriptionMax")),
    badge_bn: optionalText(200, t("validation.heroSlide.badgeMax")),
    badge_en: optionalText(200, t("validation.heroSlide.badgeMax")),
    cta_label_bn: optionalText(60, t("validation.heroSlide.ctaMax")),
    cta_label_en: optionalText(60, t("validation.heroSlide.ctaMax")),
  });
}

export function createOfferSchema(t: Translator) {
  return z.object({
    title_bn: z
      .string()
      .trim()
      .min(2, t("validation.offer.titleMin"))
      .max(140, t("validation.offer.titleMax")),
    title_en: optionalText(140, t("validation.offer.titleMax")),
    description_bn: optionalText(300, t("validation.offer.descriptionMax")),
    description_en: optionalText(300, t("validation.offer.descriptionMax")),
    image_url: optionalText(1000, t("validation.offer.imageInvalid")),
    href: optionalText(500, t("validation.offer.hrefInvalid")),
  });
}

export function createCmsPageSchema(t: Translator) {
  return z.object({
    slug: z
      .string()
      .trim()
      .min(2, t("validation.cms.slugMin"))
      .max(80, t("validation.cms.slugMax"))
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        t("validation.cms.slugFormat"),
      )
      .refine(
        (value) =>
          !(RESERVED_CMS_SLUGS as readonly string[]).includes(value),
        t("validation.cms.slugReserved"),
      ),
    title_bn: z
      .string()
      .trim()
      .min(2, t("validation.cms.titleMin"))
      .max(160, t("validation.cms.titleMax")),
    title_en: optionalText(160, t("validation.cms.titleMax")),
    content_bn: z
      .string()
      .max(200_000, t("validation.cms.contentMax"))
      .refine(
        (value) => !isCmsTextEmpty(value),
        t("validation.cms.contentRequired"),
      ),
    content_en: optionalText(200_000, t("validation.cms.contentMax")),
    meta_description_bn: optionalText(300, t("validation.cms.metaMax")),
    meta_description_en: optionalText(300, t("validation.cms.metaMax")),
    is_published: z.boolean(),
    show_in_footer: z.boolean(),
  });
}

export function createFaqSchema(t: Translator) {
  return z.object({
    question_bn: z
      .string()
      .trim()
      .min(4, t("validation.faq.questionMin"))
      .max(300, t("validation.faq.questionMax")),
    question_en: optionalText(300, t("validation.faq.questionMax")),
    answer_bn: z
      .string()
      .trim()
      .min(2, t("validation.faq.answerMin"))
      .max(5000, t("validation.faq.answerMax")),
    answer_en: optionalText(5000, t("validation.faq.answerMax")),
    is_active: z.boolean(),
  });
}

export function createLoginSchema(t: Translator) {
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, t("validation.login.emailRequired"))
      .email(t("validation.login.emailInvalid")),
    password: z.string().min(6, t("validation.login.passwordMin")),
  });
}

export function createInquirySchema(t: Translator) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, t("validation.inquiry.nameMin"))
      .max(80, t("validation.inquiry.nameMax")),
    phone: z
      .string()
      .trim()
      .transform(normalizePhoneDigits)
      .refine(
        (value) => value.length >= 10 && value.length <= 13,
        t("validation.inquiry.phoneInvalid"),
      ),
    message: z
      .string()
      .trim()
      .min(5, t("validation.inquiry.messageMin"))
      .max(800, t("validation.inquiry.messageMax")),
  });
}

export function createAboutSettingsSchema(_t?: Translator) {
  return z.object({
    eyebrow_bn: z.string().trim().min(1, "Eyebrow is required").max(100),
    eyebrow_en: optionalText(100, "Maximum 100 characters"),
    title_bn: z.string().trim().min(1, "Title is required").max(160),
    title_en: optionalText(160, "Maximum 160 characters"),
    description_bn: z.string().trim().min(1, "Description is required").max(1000),
    description_en: optionalText(1000, "Maximum 1000 characters"),

    image_url: z.string().trim().min(1, "Image URL is required").max(1000),
    image_alt_bn: optionalText(140, "Maximum 140 characters"),
    image_alt_en: optionalText(140, "Maximum 140 characters"),
    years_badge_bn: z.string().trim().min(1, "Years badge is required").max(30),
    years_badge_en: z.string().trim().min(1, "Years badge is required").max(30),
    years_label_bn: z.string().trim().min(1, "Years label is required").max(80),
    years_label_en: z.string().trim().min(1, "Years label is required").max(80),
    story_heading_bn: z.string().trim().min(1, "Story heading is required").max(200),
    story_heading_en: optionalText(200, "Maximum 200 characters"),
    story_p1_bn: z.string().trim().min(1, "Paragraph 1 is required").max(3000),
    story_p1_en: optionalText(3000, "Maximum 3000 characters"),
    story_p2_bn: z.string().trim().min(1, "Paragraph 2 is required").max(3000),
    story_p2_en: optionalText(3000, "Maximum 3000 characters"),
    story_p3_bn: z.string().trim().min(1, "Paragraph 3 is required").max(3000),
    story_p3_en: optionalText(3000, "Maximum 3000 characters"),

    stat1_value_bn: optionalText(40, "Maximum 40 characters"),
    stat1_value_en: optionalText(40, "Maximum 40 characters"),
    stat1_label_bn: optionalText(80, "Maximum 80 characters"),
    stat1_label_en: optionalText(80, "Maximum 80 characters"),
    stat2_value_bn: optionalText(40, "Maximum 40 characters"),
    stat2_value_en: optionalText(40, "Maximum 40 characters"),
    stat2_label_bn: optionalText(80, "Maximum 80 characters"),
    stat2_label_en: optionalText(80, "Maximum 80 characters"),

    values_title_bn: optionalText(120, "Maximum 120 characters"),
    values_title_en: optionalText(120, "Maximum 120 characters"),
    values_subtitle_bn: optionalText(400, "Maximum 400 characters"),
    values_subtitle_en: optionalText(400, "Maximum 400 characters"),
    values: z
      .array(
        z.object({
          id: z.string(),
          icon: z.string().default("shield"),
          title_bn: z.string().trim().min(1, "Value title is required"),
          title_en: optionalText(120, "Maximum 120 characters"),
          description_bn: z.string().trim().min(1, "Value description is required"),
          description_en: optionalText(600, "Maximum 600 characters"),
        }),
      )
      .default([]),

    journey_title_bn: optionalText(120, "Maximum 120 characters"),
    journey_title_en: optionalText(120, "Maximum 120 characters"),
    journey_subtitle_bn: optionalText(400, "Maximum 400 characters"),
    journey_subtitle_en: optionalText(400, "Maximum 400 characters"),
    journey: z
      .array(
        z.object({
          id: z.string(),
          year_bn: z.string().trim().min(1, "Year is required"),
          year_en: optionalText(40, "Maximum 40 characters"),
          title_bn: z.string().trim().min(1, "Milestone title is required"),
          title_en: optionalText(140, "Maximum 140 characters"),
          description_bn: z.string().trim().min(1, "Milestone description is required"),
          description_en: optionalText(600, "Maximum 600 characters"),
        }),
      )
      .default([]),

    cta_title_bn: optionalText(200, "Maximum 200 characters"),
    cta_title_en: optionalText(200, "Maximum 200 characters"),
    cta_description_bn: optionalText(600, "Maximum 600 characters"),
    cta_description_en: optionalText(600, "Maximum 600 characters"),
  });
}

const defaultTranslator = createTranslator("bn");

/** Default Bengali schemas, kept for type inference and non-UI usage. */
export const productSchema = createProductSchema(defaultTranslator);
export const categorySchema = createCategorySchema(defaultTranslator);
export const settingsSchema = createSettingsSchema(defaultTranslator);
export const aboutSettingsSchema = createAboutSettingsSchema(defaultTranslator);
export const cmsPageSchema = createCmsPageSchema(defaultTranslator);
export const faqSchema = createFaqSchema(defaultTranslator);
export const loginSchema = createLoginSchema(defaultTranslator);
export const inquirySchema = createInquirySchema(defaultTranslator);

export type ProductInput = z.infer<typeof productSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type AboutSettingsInput = z.infer<typeof aboutSettingsSchema>;
export type CmsPageInput = z.infer<typeof cmsPageSchema>;
export type FaqInput = z.infer<typeof faqSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
