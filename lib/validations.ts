import { z } from "zod";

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
    weight_or_spec: optionalText(200, t("validation.product.specMax")),
    price_note: optionalText(120, t("validation.product.priceMax")),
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
    slug: z
      .string()
      .trim()
      .min(2, t("validation.category.slugMin"))
      .max(60, t("validation.category.slugMax"))
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, t("validation.category.slugFormat")),
    display_order: z
      .number({ error: t("validation.category.orderNumber") })
      .int(t("validation.category.orderInt"))
      .min(0, t("validation.category.orderMin"))
      .max(999, t("validation.category.orderMax"))
      .optional(),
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
    hero_banner_url: optionalText(
      1000,
      t("validation.settings.bannerUrlInvalid"),
    ),
    logo_url: optionalText(1000, t("validation.settings.logoUrlInvalid")),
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

const defaultTranslator = createTranslator("bn");

/** Default Bengali schemas, kept for type inference and non-UI usage. */
export const productSchema = createProductSchema(defaultTranslator);
export const categorySchema = createCategorySchema(defaultTranslator);
export const settingsSchema = createSettingsSchema(defaultTranslator);
export const loginSchema = createLoginSchema(defaultTranslator);
export const inquirySchema = createInquirySchema(defaultTranslator);

export type ProductInput = z.infer<typeof productSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
