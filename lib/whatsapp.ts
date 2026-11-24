import type {
  ProductWithCategory,
  ShortlistItem,
  StoreSettings,
} from "@/lib/types";
import { normalizePhoneDigits, toBengaliDigits } from "@/lib/utils";

export function normalizeWhatsAppNumber(value: string): string {
  let digits = normalizePhoneDigits(value);

  if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  if (digits.length === 10) {
    digits = `91${digits}`;
  }

  return digits;
}

export function buildWhatsAppUrl(
  number: string,
  message: string,
): string {
  return `https://wa.me/${normalizeWhatsAppNumber(number)}?text=${encodeURIComponent(
    message,
  )}`;
}

export function buildProductInquiry({
  product,
  settings,
  siteUrl,
}: {
  product: ProductWithCategory;
  settings: StoreSettings;
  siteUrl: string;
}): string {
  const lines = [
    `নমস্কার ${settings.storeName},`,
    "",
    "আমি এই গয়নাটি সম্পর্কে জানতে চাই:",
    "",
    `গয়না: ${product.title}`,
    `কোড: ${product.code}`,
  ];

  if (product.category?.name) {
    lines.push(`ক্যাটাগরি: ${product.category.name}`);
  }

  if (product.weight_or_spec) {
    lines.push(`স্পেসিফিকেশন: ${product.weight_or_spec}`);
  }

  if (product.price_note) {
    lines.push(`মূল্য: ${product.price_note}`);
  }

  lines.push(
    `লিংক: ${siteUrl}/products/${product.id}`,
    "",
    "অনুগ্রহ করে বিস্তারিত ও বুকিংয়ের তথ্য জানাবেন।",
  );

  return lines.join("\n");
}

export function buildShortlistInquiry({
  items,
  settings,
  siteUrl,
}: {
  items: ShortlistItem[];
  settings: StoreSettings;
  siteUrl: string;
}): string {
  const lines = [
    `নমস্কার ${settings.storeName},`,
    "",
    `আমি নিচের ${toBengaliDigits(items.length)}টি গয়না সম্পর্কে জানতে চাই:`,
    "",
  ];

  items.forEach((item, index) => {
    lines.push(`${toBengaliDigits(index + 1)}. ${item.title} (${item.code})`);

    if (item.weightOrSpec) {
      lines.push(`   স্পেসিফিকেশন: ${item.weightOrSpec}`);
    }

    if (item.priceNote) {
      lines.push(`   মূল্য: ${item.priceNote}`);
    }

    lines.push(`   লিংক: ${siteUrl}/products/${item.id}`);
    lines.push("");
  });

  lines.push("অনুগ্রহ করে উপরের গয়নাগুলোর বিস্তারিত ও বুকিংয়ের তথ্য জানাবেন।");

  return lines.join("\n");
}

export function buildGeneralInquiry({
  name,
  phone,
  message,
  settings,
}: {
  name: string;
  phone: string;
  message: string;
  settings: StoreSettings;
}): string {
  return [
    `নমস্কার ${settings.storeName},`,
    "",
    `আমার নাম: ${name}`,
    `ফোন: ${phone}`,
    "",
    message,
    "",
    "অনুগ্রহ করে আমাকে বিস্তারিত জানাবেন।",
  ].join("\n");
}
