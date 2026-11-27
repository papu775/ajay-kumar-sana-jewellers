import type { TranslationKey } from "@/lib/i18n/dictionary";
import type { AboutSettings, ContactSettingsConfig, GoldRatesConfig, NavItem } from "@/lib/types";

export const STORE_FALLBACKS = {
  storeName: "অজয় কুমার সানা জুয়েলার্স",
  whatsappNumber: "919732457348",
  openingHours: "প্রতিদিন খোলা: সকাল ১০টা – রাত ৮টা",
  address: "রাজবলহাট, হুগলি, পশ্চিমবঙ্গ",
  offerText: "নতুন সংগ্রহে বিশেষ ছাড় ও পুরাতন সোনা বদলের সুবিধা",
} as const;

export const DEFAULT_GOLD_RATES: GoldRatesConfig = {
  "24k": 7850,
  "22k": 7250,
  "18k": 5980,
  silver: 94,
};

export const DEFAULT_CONTACT_SETTINGS: ContactSettingsConfig = {
  headingBn: "যোগাযোগ করুন",
  headingEn: "Contact Us",
  descriptionBn: "যেকোনো গয়না, কাস্টম অর্ডার বা পরামর্শের জন্য আমাদের সাথে কথা বলুন।",
  descriptionEn: "Reach out to us for hallmark jewellery inquiries, custom design orders or store visits.",
  secondaryPhone: "",
  email: "ajaykumarsanajewellers@gmail.com",
  googleMapsEmbed: "",
};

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
  { labelKey: "adminReviews.title", href: "/admin/reviews", icon: "star" },
  { labelKey: "adminAbout.title", href: "/admin/about", icon: "about" },
  { labelKey: "adminSettings.title", href: "/admin/settings", icon: "settings" },
] as const satisfies ReadonlyArray<{
  labelKey: TranslationKey;
  href: string;
  icon: string;
}>;

export const DEFAULT_ABOUT_SETTINGS: AboutSettings = {
  id: 1,
  eyebrowBn: "আমাদের পরিচয়",
  eyebrowEn: "Our Story",
  titleBn: "আমাদের সম্পর্কে",
  titleEn: "About Us",
  descriptionBn:
    "বিশ্বাস, ঐতিহ্য ও কারিগরির এক অনন্য মেলবন্ধন—রাজবলহাটের বুকে তিন দশকেরও বেশি সময় ধরে আপনার পাশে।",
  descriptionEn:
    "A unique blend of trust, heritage and craftsmanship—proudly serving families in Rajbalhat for over three decades.",

  imageUrl: "/images/storefront.webp",
  imageAltBn: "অজয় কুমার সানা জুয়েলার্সের দোকানের দৃশ্য",
  imageAltEn: "Ajay Kumar Sana Jewellers Storefront",
  yearsBadgeBn: "৩০+",
  yearsBadgeEn: "30+",
  yearsLabelBn: "বছরের ঐতিহ্য",
  yearsLabelEn: "Years of Heritage",
  storyHeadingBn: "বিশ্বাসের গয়না, প্রজন্মের সঙ্গী",
  storyHeadingEn: "Jewellery of Trust, Companion of Generations",
  storyP1Bn:
    "শুধু একটি গয়নার দোকান নয়—এটি রাজবলহাটের বহু পরিবারের বিশেষ মুহূর্তের সঙ্গী। বিয়ে, অন্নপ্রাশন, পূজা বা উপহার—প্রতিটি অনুষ্ঠানে আমাদের গয়না জড়িয়ে আছে ভালোবাসার স্মৃতিতে।",
  storyP1En:
    "More than just a jewellery store—we are part of special moments for countless families across Rajbalhat. From weddings and pujas to celebrations and heirloom gifts, our jewellery is woven with treasured memories.",
  storyP2Bn:
    "আমরা বিশ্বাস করি, গয়না কেনা মানে শুধু সোনা কেনা নয়; এটি একটি আবেগ, একটি সম্পর্ক এবং প্রজন্ম থেকে প্রজন্মে হস্তান্তরিত ঐতিহ্য। তাই প্রতিটি গ্রাহককে পরিবারের সদস্যের মতো যত্ন দিই।",
  storyP2En:
    "We believe purchasing jewellery is not simply buying gold; it is an emotion, a relationship, and a timeless tradition passed from generation to generation.",
  storyP3Bn:
    "হলমার্ক সোনা, স্বচ্ছ মূল্য, দক্ষ কারিগরি এবং আন্তরিক সেবা—এই চারটি স্তম্ভের উপর দাঁড়িয়ে আমাদের পথচলা।",
  storyP3En:
    "Hallmark purity, transparent pricing, skilled craftsmanship and heartfelt service—these four pillars guide everything we do.",

  stat1ValueBn: "১০,০০০+",
  stat1ValueEn: "10,000+",
  stat1LabelBn: "সুখী গ্রাহক",
  stat1LabelEn: "Happy Customers",
  stat2ValueBn: "৫,০০০+",
  stat2ValueEn: "5,000+",
  stat2LabelBn: "ডিজাইনের সংগ্রহ",
  stat2LabelEn: "Design Collection",

  valuesTitleBn: "আমাদের মূল্যবোধ",
  valuesTitleEn: "Our Core Values",
  valuesSubtitleBn: "প্রতিটি গয়না তৈরি হয় যত্নে, প্রতিটি সম্পর্ক গড়ে ওঠে বিশ্বাসে।",
  valuesSubtitleEn: "Every piece made with care, every relationship built on trust.",
  values: [
    {
      id: "purity",
      icon: "shield",
      titleBn: "বিশুদ্ধতা",
      titleEn: "Purity",
      descriptionBn:
        "প্রতিটি গয়না হলমার্ক যাচাইকৃত সোনা দিয়ে তৈরি। গ্রাহকের আস্থাই আমাদের সবচেয়ে বড় সম্পদ।",
      descriptionEn:
        "Every piece is crafted from hallmark certified gold. Customer trust is our greatest asset.",
    },
    {
      id: "craft",
      icon: "scissors",
      titleBn: "কারিগরি",
      titleEn: "Craftsmanship",
      descriptionBn:
        "দক্ষ কারিগরদের নিখুঁত হাতের কাজে ফুটে ওঠে বাংলার ঐতিহ্যবাহী নকশা ও আধুনিক ডিজাইন।",
      descriptionEn:
        "Skilled artisans blend traditional Bengali motifs with contemporary design elegance.",
    },
    {
      id: "heritage",
      icon: "award",
      titleBn: "ঐতিহ্য",
      titleEn: "Heritage",
      descriptionBn:
        "তিন দশকেরও বেশি সময় ধরে রাজবলহাটের পরিবারগুলো তাদের বিশেষ দিনে আমাদের উপর আস্থা রাখছে।",
      descriptionEn:
        "For more than three decades, families in Rajbalhat have trusted us for their special celebrations.",
    },
    {
      id: "service",
      icon: "heart",
      titleBn: "সেবা",
      titleEn: "Service",
      descriptionBn:
        "পুরাতন সোনা বদল, কাস্টম ডিজাইন, বুকিং ও সহজ কিস্তির সুবিধা—সবই এক ছাদের নিচে।",
      descriptionEn:
        "Old gold exchange, custom orders, booking and easy assistance—all under one roof.",
    },
  ],

  journeyTitleBn: "আমাদের পথচলা",
  journeyTitleEn: "Our Journey",
  journeySubtitleBn: "তিন দশকের যাত্রায় বিশ্বাস, পরিশ্রম ও ভালোবাসার গল্প।",
  journeySubtitleEn: "A three-decade journey of trust, dedication and craftsmanship.",
  journey: [
    {
      id: "start",
      yearBn: "শুরু",
      yearEn: "Start",
      titleBn: "রাজবলহাটে যাত্রা",
      titleEn: "Journey in Rajbalhat",
      descriptionBn:
        "ছোট পরিসরে শুরু হয়েছিল আমাদের যাত্রা। স্থানীয় পরিবারগুলোর বিশ্বাস ও ভালোবাসায় পথচলা এগিয়ে চলে।",
      descriptionEn:
        "Our journey began on a modest scale, driven forward by the trust and love of local families.",
    },
    {
      id: "grow",
      yearBn: "বিস্তার",
      yearEn: "Growth",
      titleBn: "নতুন ডিজাইনের সংগ্রহ",
      titleEn: "Expanding Collections",
      descriptionBn:
        "ঐতিহ্যবাহী বাংলার গয়নার পাশাপাশি আধুনিক ডিজাইন যুক্ত করে সংগ্রহকে আরও সমৃদ্ধ করা হয়।",
      descriptionEn:
        "Enriching our collection by introducing contemporary designs alongside traditional Bengal ornaments.",
    },
    {
      id: "today",
      yearBn: "আজ",
      yearEn: "Today",
      titleBn: "প্রজন্মের বিশ্বাস",
      titleEn: "Generations of Trust",
      descriptionBn:
        "১০,০০০+ সুখী গ্রাহক, ৫,০০০+ ডিজাইন এবং তিন দশকের আস্থা নিয়ে আমরা আপনাদের পাশে আছি।",
      descriptionEn:
        "Standing beside you with 10,000+ happy customers, 5,000+ designs, and three decades of heritage.",
    },
  ],

  ctaTitleBn: "আপনার বিশেষ দিনটি আমাদের দায়িত্ব",
  ctaTitleEn: "Your Special Day Is Our Privilege",
  ctaDescriptionBn:
    "বিয়ের গয়না, পূজার গয়না বা কাস্টম ডিজাইন—আপনার পছন্দের গয়না নিয়ে আমাদের সাথে কথা বলুন। আমরা আপনাকে সেরা পরামর্শ দিতে প্রস্তুত।",
  ctaDescriptionEn:
    "Bridal jewellery, puja ornaments or custom designs—talk to us about your choices. We are ready to assist you.",

  updatedAt: null,
};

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
