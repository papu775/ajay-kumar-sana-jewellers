import { z } from "zod";

import { normalizePhoneDigits } from "@/lib/utils";

const optionalText = (max: number, message: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .optional()
    .transform((value) => value || "");

export const productSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "গয়নার নাম কমপক্ষে ২ অক্ষরের হতে হবে")
    .max(160, "গয়নার নাম ১৬০ অক্ষরের মধ্যে হতে হবে"),
  code: z
    .string()
    .trim()
    .min(2, "প্রোডাক্ট কোড কমপক্ষে ২ অক্ষরের হতে হবে")
    .max(40, "প্রোডাক্ট কোড ৪০ অক্ষরের মধ্যে হতে হবে")
    .regex(
      /^[A-Za-z0-9-]+$/,
      "কোডে শুধু ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন",
    )
    .transform((value) => value.toUpperCase()),
  category_id: z.string().uuid("একটি ক্যাটাগরি নির্বাচন করুন"),
  description: optionalText(2000, "বিবরণ ২০০০ অক্ষরের মধ্যে হতে হবে"),
  weight_or_spec: optionalText(200, "স্পেসিফিকেশন ২০০ অক্ষরের মধ্যে হতে হবে"),
  price_note: optionalText(120, "মূল্য নোট ১২০ অক্ষরের মধ্যে হতে হবে"),
  image_url: z
    .string()
    .trim()
    .min(1, "গয়নার ছবি আপলোড করুন")
    .max(1000, "ছবির URL সঠিক নয়"),
  is_available: z.boolean(),
  is_featured: z.boolean(),
});

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "ক্যাটাগরির নাম কমপক্ষে ২ অক্ষরের হতে হবে")
    .max(60, "ক্যাটাগরির নাম ৬০ অক্ষরের মধ্যে হতে হবে"),
  slug: z
    .string()
    .trim()
    .min(2, "স্লাগ কমপক্ষে ২ অক্ষরের হতে হবে")
    .max(60, "স্লাগ ৬০ অক্ষরের মধ্যে হতে হবে")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "স্লাগে শুধু ছোট ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন",
    ),
  display_order: z
    .number({ error: "ক্রম একটি সংখ্যা হতে হবে" })
    .int("ক্রম পূর্ণসংখ্যা হতে হবে")
    .min(0, "ক্রম ০ বা তার বেশি হতে হবে")
    .max(999, "ক্রম ৯৯৯-এর মধ্যে হতে হবে")
    .optional(),
});

export const settingsSchema = z.object({
  store_name: z
    .string()
    .trim()
    .min(2, "দোকানের নাম কমপক্ষে ২ অক্ষরের হতে হবে")
    .max(120, "দোকানের নাম ১২০ অক্ষরের মধ্যে হতে হবে"),
  whatsapp_number: z
    .string()
    .trim()
    .transform(normalizePhoneDigits)
    .refine(
      (value) => value.length >= 10 && value.length <= 15,
      "সঠিক WhatsApp নম্বর দিন (১০–১৫ সংখ্যা)",
    ),
  opening_hours: z
    .string()
    .trim()
    .min(2, "খোলার সময় লিখুন")
    .max(120, "খোলার সময় ১২০ অক্ষরের মধ্যে হতে হবে"),
  address: z
    .string()
    .trim()
    .min(2, "ঠিকানা লিখুন")
    .max(300, "ঠিকানা ৩০০ অক্ষরের মধ্যে হতে হবে"),
  offer_text: optionalText(220, "অফারের লেখা ২২০ অক্ষরের মধ্যে হতে হবে"),
  hero_banner_url: optionalText(1000, "ব্যানার URL সঠিক নয়"),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "ইমেইল লিখুন")
    .email("সঠিক ইমেইল ঠিকানা দিন"),
  password: z.string().min(6, "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে"),
});

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "আপনার নাম কমপক্ষে ২ অক্ষরের হতে হবে")
    .max(80, "নাম ৮০ অক্ষরের মধ্যে হতে হবে"),
  phone: z
    .string()
    .trim()
    .transform(normalizePhoneDigits)
    .refine(
      (value) => value.length >= 10 && value.length <= 13,
      "সঠিক ফোন নম্বর দিন",
    ),
  message: z
    .string()
    .trim()
    .min(5, "আপনার প্রশ্ন বা বার্তা লিখুন")
    .max(800, "বার্তা ৮০০ অক্ষরের মধ্যে হতে হবে"),
});

export type ProductInput = z.infer<typeof productSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
