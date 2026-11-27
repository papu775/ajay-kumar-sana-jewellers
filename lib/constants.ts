import type { TranslationKey } from "@/lib/i18n/dictionary";
import type { NavItem } from "@/lib/types";

export const STORE_FALLBACKS = {
  storeName: "অজয় কুমার সানা জুয়েলার্স",
  whatsappNumber: "919732457348",
  openingHours: "প্রতিদিন খোলা: সকাল ১০টা – রাত ৮টা",
  address: "রাজবলহাট, হুগলি, পশ্চিমবঙ্গ",
  offerText: "নতুন সংগ্রহে বিশেষ ছাড় ও পুরাতন সোনা বদলের সুবিধা",
} as const;

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { id: "home", href: "/", labelBn: "হোম", labelEn: "Home", isVisible: true },
  { id: "collection", href: "/products", labelBn: "গয়নার সম্ভার", labelEn: "Jewellery Collection", isVisible: true, hasDropdown: true },
  { id: "bridal", href: "/products?category=bridal", labelBn: "বিয়ের গয়না", labelEn: "Bridal Collection", isVisible: true },
  { id: "puja", href: "/products?category=puja", labelBn: "পূজা কালেকশন", labelEn: "Puja Collection", isVisible: true },
  { id: "new", href: "/products?sort=new", labelBn: "নতুন ডিজাইন", labelEn: "New Designs", isVisible: true },
  { id: "offer", href: "/#offer", labelBn: "অফার", labelEn: "Special Offers", isVisible: true },
  { id: "about", href: "/about", labelBn: "আমাদের কথা", labelEn: "About Us", isVisible: true },
  { id: "faq", href: "/faq", labelBn: "প্রশ্নোত্তর", labelEn: "FAQ", isVisible: true },
  { id: "contact", href: "/contact", labelBn: "যোগাযোগ", labelEn: "Contact", isVisible: true },
];

export const NAV_LINKS = [
  { key: "nav.home", href: "/" },
  { key: "nav.collection", href: "/products", hasDropdown: true },
  { key: "nav.bridal", href: "/products?category=bridal" },
  { key: "nav.puja", href: "/products?category=puja" },
  { key: "nav.new", href: "/products?sort=new" },
  { key: "nav.offer", href: "/#offer" },
  { key: "nav.about", href: "/about" },
  { key: "nav.faq", href: "/faq" },
  { key: "nav.contact", href: "/contact" },
] as const satisfies ReadonlyArray<{
  key: TranslationKey;
  href: string;
  hasDropdown?: boolean;
}>;

export const TRUST_ITEMS = [
  {
    titleKey: "trust.purity.title",
    subtitleKey: "trust.purity.subtitle",
    icon: "shield",
  },
  {
    titleKey: "trust.design.title",
    subtitleKey: "trust.design.subtitle",
    icon: "gem",
  },
  {
    titleKey: "trust.exchange.title",
    subtitleKey: "trust.exchange.subtitle",
    icon: "refresh",
  },
  {
    titleKey: "trust.emi.title",
    subtitleKey: "trust.emi.subtitle",
    icon: "card",
  },
  {
    titleKey: "trust.delivery.title",
    subtitleKey: "trust.delivery.subtitle",
    icon: "truck",
  },
] as const satisfies ReadonlyArray<{
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  icon: string;
}>;

export const SERVICE_HIGHLIGHTS = [
  {
    titleKey: "services.exchange.title",
    descriptionKey: "services.exchange.description",
    icon: "refresh",
  },
  {
    titleKey: "services.custom.title",
    descriptionKey: "services.custom.description",
    icon: "scissors",
  },
  {
    titleKey: "services.booking.title",
    descriptionKey: "services.booking.description",
    icon: "calendar",
  },
  {
    titleKey: "services.emi.title",
    descriptionKey: "services.emi.description",
    icon: "card",
  },
] as const satisfies ReadonlyArray<{
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: string;
}>;

export const TRUST_STATS = [
  { valueKey: "stats.customers.value", labelKey: "stats.customers.label", icon: "gem" },
  { valueKey: "stats.years.value", labelKey: "stats.years.label", icon: "crown" },
  { valueKey: "stats.designs.value", labelKey: "stats.designs.label", icon: "sparkles" },
  { valueKey: "stats.offers.value", labelKey: "stats.offers.label", icon: "users" },
] as const satisfies ReadonlyArray<{
  valueKey: TranslationKey;
  labelKey: TranslationKey;
  icon: string;
}>;

export const HOME_CATEGORY_SLUGS = [
  "necklace",
  "bala",
  "earrings",
  "rings",
  "churi",
  "mangalsutra",
] as const;

export const COLLECTION_SLUGS = ["bridal", "puja"] as const;

export const ADMIN_NAV = [
  { labelKey: "adminProducts.title", href: "/admin/products", icon: "package" },
  { labelKey: "adminCategories.title", href: "/admin/categories", icon: "tags" },
  { labelKey: "adminOffers.title", href: "/admin/offers", icon: "tag" },
  { labelKey: "adminPages.title", href: "/admin/pages", icon: "pages" },
  { labelKey: "adminFaqs.title", href: "/admin/faqs", icon: "faq" },
  { labelKey: "adminSettings.title", href: "/admin/settings", icon: "settings" },
] as const satisfies ReadonlyArray<{
  labelKey: TranslationKey;
  href: string;
  icon: string;
}>;

/**
 * Slugs that already belong to a real route. A CMS page with one of these
 * slugs would be shadowed by the static route and become unreachable.
 */
export const RESERVED_CMS_SLUGS = [
  "about",
  "admin",
  "api",
  "contact",
  "error",
  "favicon.ico",
  "faq",
  "icon.svg",
  "images",
  "login",
  "not-found",
  "p",
  "pages",
  "products",
  "qr",
  "robots.txt",
  "sitemap.xml",
] as const;

export const CATEGORY_ICON: Record<string, string> = {
  necklace: "necklace",
  bala: "bangle",
  earrings: "earrings",
  rings: "ring",
  churi: "bangle",
  mangalsutra: "mangalsutra",
  bridal: "crown",
  puja: "sparkles",
};

export const PRODUCT_IMAGE_FALLBACK = "/images/categories/necklace.webp";
export const CATEGORY_IMAGE_FALLBACK = "/images/categories/necklace.webp";
