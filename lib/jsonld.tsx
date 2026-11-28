import {
  categoryLabel,
  DEFAULT_LOCALE,
  productDescription,
  productPriceNote,
  productSpec,
  productTitle,
  type Locale,
} from "@/lib/i18n/dictionary";
import type { ProductWithCategory, StoreSettings } from "@/lib/types";

function formatTelephone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "+910000000000";
  if (digits.startsWith("91")) return `+${digits}`;
  if (digits.length === 10) return `+91${digits}`;
  return digits.startsWith("+") ? digits : `+${digits}`;
}

function ensureAbsoluteUrl(url: string | null | undefined, siteUrl: string, fallback: string): string {
  if (!url) return `${siteUrl}${fallback}`;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${siteUrl}${path}`;
}

function extractNumericPrice(priceNote: string | null | undefined): string | null {
  if (!priceNote) return null;
  const bengaliMap: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  };
  const normalized = priceNote
    .replace(/[০-৯]/g, (digit) => bengaliMap[digit] ?? digit)
    .replace(/,/g, "");
  const match = normalized.match(/\d+(\.\d+)?/);
  return match ? match[0] : null;
}

export function getStoreJsonLd(
  settings: StoreSettings,
  siteUrl: string,
  heroImageUrl?: string | null,
) {
  const telephone = formatTelephone(settings.whatsappNumber);
  const heroImage = ensureAbsoluteUrl(
    heroImageUrl,
    siteUrl,
    "/images/hero.webp",
  );
  const logoImage = `${siteUrl}/icon.svg`;

  return {
    "@context": "https://schema.org",
    "@type": ["JewelryStore", "LocalBusiness"],
    "@id": `${siteUrl}/#store`,
    name: settings.storeName,
    alternateName: [
      "Ajay Kumar Sana Jewellers",
      "অজয় কুমার সানা জুয়েলার্স",
      "AKSJ",
    ],
    description:
      "রাজবলহাট, হুগলির বিশ্বস্ত সোনার গয়নার প্রতিষ্ঠান। ১০০% হলমার্ক সোনার নেকলেস, বালা, কানের দুল, আংটি, চুড়ি ও ব্রাইডাল গয়নার সংগ্রহ। পুরাতন সোনা বদল, কাস্টম কারিগরি এবং জিরো-পেমেন্ট হোয়াটসঅ্যাপ ইনকোয়ারি ও বুকিং সুবিধা।",
    url: siteUrl,
    telephone,
    image: [heroImage],
    logo: logoImage,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Credit Card, Debit Card, EMI, Old Gold Exchange",
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: "Rajbalhat",
      addressRegion: "West Bengal",
      postalCode: "712408",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.7548,
      longitude: 88.0264,
    },
    openingHours: settings.openingHours,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Rajbalhat",
      },
      {
        "@type": "AdministrativeArea",
        name: "Hooghly",
      },
      {
        "@type": "AdministrativeArea",
        name: "West Bengal",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone,
      contactType: "customer service",
      contactOption: "WhatsApp",
      availableLanguage: ["Bengali", "English"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Jewellery Collections & Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "100% BIS Hallmarked Gold Jewellery",
            description:
              "Authentic hallmarked gold ornaments with guaranteed purity.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Old Gold Exchange",
            description:
              "Exchange old gold jewellery for new hallmarked designs with accurate transparent valuation.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Bespoke Orders",
            description:
              "Handcrafted bridal and customized Bengali traditional jewellery made to customer preferences.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Zero-Payment WhatsApp Inquiry & Booking",
            description:
              "Direct WhatsApp consultation with zero upfront payment to check daily gold rates and reserve in-store viewing.",
          },
        },
      ],
    },
  };
}

export function getWebsiteJsonLd(settings: StoreSettings, siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: settings.storeName,
    alternateName: "Ajay Kumar Sana Jewellers",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getProductJsonLd({
  product,
  settings,
  siteUrl,
  locale,
}: {
  product: ProductWithCategory;
  settings: StoreSettings;
  siteUrl: string;
  locale?: Locale;
}) {
  const telephone = formatTelephone(settings.whatsappNumber);
  const title = productTitle(product, locale ?? DEFAULT_LOCALE) || product.title;
  const spec = productSpec(product, locale ?? DEFAULT_LOCALE);
  const priceNote = productPriceNote(product, locale ?? DEFAULT_LOCALE);
  const description = productDescription(product, locale ?? DEFAULT_LOCALE);

  const galleryImages = [
    product.image_url,
    ...(product.gallery ?? []).map((image) => image.imageUrl),
  ]
    .filter(Boolean)
    .map((url) =>
      ensureAbsoluteUrl(url, siteUrl, "/images/categories/necklace.webp"),
    );

  const imageUrl =
    galleryImages[0] ??
    ensureAbsoluteUrl(null, siteUrl, "/images/categories/necklace.webp");
  const numericPrice = extractNumericPrice(priceNote);

  const fallbackDescription = `${title} (${product.code}) — ${
    spec || "২২ ক্যারেট হলমার্ক সোনা"
  }. ${
    priceNote || "বর্তমান সোনার দর ও মজুরি জানতে যোগাযোগ করুন"
  }। অজয় কুমার সানা জুয়েলার্স, রাজবলহাট, হুগলি।`;

  const additionalProperty: Array<{
    "@type": "PropertyValue";
    name: string;
    value: string;
  }> = [
    {
      "@type": "PropertyValue",
      name: "Product Code",
      value: product.code,
    },
    {
      "@type": "PropertyValue",
      name: "Purity & Certification",
      value: "100% BIS Hallmarked Gold",
    },
    {
      "@type": "PropertyValue",
      name: "Inquiry Model",
      value: "Zero-Payment WhatsApp Inquiry & Showroom Reservation",
    },
    {
      "@type": "PropertyValue",
      name: "Store Location",
      value: "Rajbalhat, Hooghly, West Bengal",
    },
  ];

  if (spec) {
    additionalProperty.unshift({
      "@type": "PropertyValue",
      name: "Specification / Weight",
      value: spec,
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteUrl}/products/${product.id}#product`,
    name: title,
    sku: product.code,
    mpn: product.code,
    image: galleryImages.length > 0 ? galleryImages : [imageUrl],
    description: description || fallbackDescription,
    category:
      categoryLabel(product.category, locale ?? DEFAULT_LOCALE) || "Jewellery",
    brand: {
      "@type": "Brand",
      name: settings.storeName,
    },
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/products/${product.id}`,
      priceCurrency: "INR",
      price: numericPrice ?? "0",
      priceValidUntil: "2027-12-31",
      availability: product.is_available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "JewelryStore",
        name: settings.storeName,
        telephone,
        url: siteUrl,
      },
      description:
        priceNote ||
        "Zero-payment inquiry: Contact on WhatsApp for today's gold rate and making charges. No upfront online payment required.",
    },
    additionalProperty,
  };
}

export function getBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
