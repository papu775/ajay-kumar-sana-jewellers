import {
  categoryLabel,
  createTranslator,
  DEFAULT_LOCALE,
  formatNumber,
  productPriceNote,
  productSpec,
  productTitle,
  type Locale,
} from "@/lib/i18n/dictionary";
import type {
  ProductWithCategory,
  ShortlistItem,
  StoreSettings,
} from "@/lib/types";
import { normalizePhoneDigits } from "@/lib/utils";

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
  locale = DEFAULT_LOCALE,
}: {
  product: ProductWithCategory;
  settings: StoreSettings;
  siteUrl: string;
  locale?: Locale;
}): string {
  const t = createTranslator(locale);

  const title = productTitle(product, locale) || product.title;
  const spec = productSpec(product, locale);
  const price = productPriceNote(product, locale);

  const lines = [
    t("whatsapp.greeting", { store: settings.storeName }),
    "",
    t("whatsapp.productIntro"),
    "",
    t("whatsapp.product", { title }),
    t("whatsapp.code", { code: product.code }),
  ];

  const categoryName = categoryLabel(product.category, locale);
  if (categoryName) {
    lines.push(t("whatsapp.category", { category: categoryName }));
  }

  if (spec) {
    lines.push(t("whatsapp.spec", { spec }));
  }

  if (price) {
    lines.push(t("whatsapp.price", { price }));
  }

  lines.push(
    t("whatsapp.link", { url: `${siteUrl}/products/${product.id}` }),
    "",
    t("whatsapp.productFooter"),
  );

  return lines.join("\n");
}

export function buildShortlistInquiry({
  items,
  settings,
  siteUrl,
  locale = DEFAULT_LOCALE,
}: {
  items: ShortlistItem[];
  settings: StoreSettings;
  siteUrl: string;
  locale?: Locale;
}): string {
  const t = createTranslator(locale);

  const lines = [
    t("whatsapp.greeting", { store: settings.storeName }),
    "",
    t("whatsapp.shortlistIntro", {
      count: formatNumber(items.length, locale),
    }),
    "",
  ];

  items.forEach((item, index) => {
    lines.push(
      t("whatsapp.shortlistItem", {
        index: formatNumber(index + 1, locale),
        title: item.title,
        code: item.code,
      }),
    );

    if (item.weightOrSpec) {
      lines.push(t("whatsapp.shortlistSpec", { spec: item.weightOrSpec }));
    }

    if (item.priceNote) {
      lines.push(t("whatsapp.shortlistPrice", { price: item.priceNote }));
    }

    lines.push(
      t("whatsapp.shortlistLink", {
        url: `${siteUrl}/products/${item.id}`,
      }),
    );
    lines.push("");
  });

  lines.push(t("whatsapp.shortlistFooter"));

  return lines.join("\n");
}

export function buildGeneralInquiry({
  name,
  phone,
  message,
  settings,
  locale = DEFAULT_LOCALE,
}: {
  name: string;
  phone: string;
  message: string;
  settings: StoreSettings;
  locale?: Locale;
}): string {
  const t = createTranslator(locale);

  return [
    t("whatsapp.greeting", { store: settings.storeName }),
    "",
    t("whatsapp.generalName", { name }),
    t("whatsapp.generalPhone", { phone }),
    "",
    message,
    "",
    t("whatsapp.generalFooter"),
  ].join("\n");
}
