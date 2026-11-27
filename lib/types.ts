import type { Database } from "@/lib/database.types";

export type CategoryRow =
  Database["public"]["Tables"]["categories"]["Row"];
export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type StoreSettingsRow =
  Database["public"]["Tables"]["store_settings"]["Row"];
export type HeroSlideRow =
  Database["public"]["Tables"]["hero_slides"]["Row"];
export type ProductImageRow =
  Database["public"]["Tables"]["product_images"]["Row"];
export type OfferRow = Database["public"]["Tables"]["offers"]["Row"];
export type CmsPageRow = Database["public"]["Tables"]["cms_pages"]["Row"];
export type FaqRow = Database["public"]["Tables"]["faqs"]["Row"];
export type AboutSettingsRow =
  Database["public"]["Tables"]["about_settings"]["Row"];

export type Category = {
  id: string;
  name: string;
  name_en: string | null;
  slug: string;
  display_order: number;
  is_active: boolean;
  created_at: string | null;
};

export type Product = {
  id: string;
  title: string;
  title_en: string | null;
  code: string;
  category_id: string | null;
  description: string | null;
  description_en: string | null;
  weight_or_spec: string | null;
  weight_or_spec_en: string | null;
  price_note: string | null;
  price_note_en: string | null;
  image_url: string;
  is_available: boolean;
  is_featured: boolean;
  created_at: string | null;
};

export type CategorySummary = Pick<Category, "id" | "name" | "name_en" | "slug">;

export type ProductImage = {
  id: string;
  productId: string;
  imageUrl: string;
  displayOrder: number;
};

export type ProductWithCategory = Product & {
  category: CategorySummary | null;
  gallery?: ProductImage[];
};

export type NavItem = {
  id: string;
  href: string;
  labelBn: string;
  labelEn: string;
  isVisible: boolean;
  hasDropdown?: boolean;
};

export type GoldRatesConfig = {
  "24k": number;
  "22k": number;
  "18k": number;
  silver: number;
};

export type ContactSettingsConfig = {
  headingBn: string;
  headingEn: string | null;
  descriptionBn: string;
  descriptionEn: string | null;
  secondaryPhone: string | null;
  email: string | null;
  googleMapsEmbed: string | null;
};

export type CustomerReview = {
  id: string;
  name: string;
  location: string | null;
  purchase: string | null;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
};

export type StoreSettings = {
  id: number;
  storeName: string;
  whatsappNumber: string;
  logoUrl?: string | null;
  offerText: string | null;
  openingHours: string;
  address: string;
  headerNav?: NavItem[] | null;
  showGoldRates?: boolean;
  goldRates?: GoldRatesConfig;
  showReviews?: boolean;
  contactSettings?: ContactSettingsConfig;
  updatedAt: string | null;
};

export type HeroSlide = {
  id: string;
  imageUrl: string;
  href: string;
  eyebrowBn: string | null;
  eyebrowEn: string | null;
  title1Bn: string;
  title1En: string | null;
  title2Bn: string | null;
  title2En: string | null;
  taglineBn: string | null;
  taglineEn: string | null;
  descriptionBn: string | null;
  descriptionEn: string | null;
  badgeBn: string | null;
  badgeEn: string | null;
  ctaLabelBn: string | null;
  ctaLabelEn: string | null;
  displayOrder: number;
  isActive: boolean;
};

export type Offer = {
  id: string;
  titleBn: string;
  titleEn: string | null;
  descriptionBn: string | null;
  descriptionEn: string | null;
  imageUrl: string | null;
  href: string | null;
  isActive: boolean;
  displayOrder: number;
  createdAt: string | null;
  updatedAt: string | null;
};

export type CmsPage = {
  id: string;
  slug: string;
  titleBn: string;
  titleEn: string | null;
  contentBn: string;
  contentEn: string | null;
  metaDescriptionBn: string | null;
  metaDescriptionEn: string | null;
  isPublished: boolean;
  showInFooter: boolean;
  displayOrder: number;
  createdAt: string | null;
  updatedAt: string | null;
};

export type Faq = {
  id: string;
  questionBn: string;
  questionEn: string | null;
  answerBn: string;
  answerEn: string | null;
  displayOrder: number;
  isActive: boolean;
  createdAt: string | null;
  updatedAt: string | null;
};

export type AboutValueItem = {
  id: string;
  icon: string;
  titleBn: string;
  titleEn: string | null;
  descriptionBn: string;
  descriptionEn: string | null;
};

export type AboutJourneyItem = {
  id: string;
  yearBn: string;
  yearEn: string | null;
  titleBn: string;
  titleEn: string | null;
  descriptionBn: string;
  descriptionEn: string | null;
};

export type AboutSettings = {
  id: number;
  eyebrowBn: string;
  eyebrowEn: string | null;
  titleBn: string;
  titleEn: string | null;
  descriptionBn: string;
  descriptionEn: string | null;

  imageUrl: string;
  imageAltBn: string | null;
  imageAltEn: string | null;
  yearsBadgeBn: string;
  yearsBadgeEn: string;
  yearsLabelBn: string;
  yearsLabelEn: string;
  storyHeadingBn: string;
  storyHeadingEn: string;
  storyP1Bn: string;
  storyP1En: string | null;
  storyP2Bn: string;
  storyP2En: string | null;
  storyP3Bn: string;
  storyP3En: string | null;

  stat1ValueBn: string | null;
  stat1ValueEn: string | null;
  stat1LabelBn: string | null;
  stat1LabelEn: string | null;
  stat2ValueBn: string | null;
  stat2ValueEn: string | null;
  stat2LabelBn: string | null;
  stat2LabelEn: string | null;

  valuesTitleBn: string | null;
  valuesTitleEn: string | null;
  valuesSubtitleBn: string | null;
  valuesSubtitleEn: string | null;
  values: AboutValueItem[];

  journeyTitleBn: string | null;
  journeyTitleEn: string | null;
  journeySubtitleBn: string | null;
  journeySubtitleEn: string | null;
  journey: AboutJourneyItem[];

  ctaTitleBn: string | null;
  ctaTitleEn: string | null;
  ctaDescriptionBn: string | null;
  ctaDescriptionEn: string | null;

  updatedAt: string | null;
};

export type ProductFilters = {
  categoryId?: string | null;
  query?: string;
  /** Extra search terms (for example a Banglish → Bengali expansion). */
  queries?: string[];
  featured?: boolean;
  dailyWear?: boolean;
  priceRange?: string | null;
  sort?: "new" | "featured" | "price-asc" | "price-desc";
  limit?: number;
};

export type ShortlistItem = {
  id: string;
  title: string;
  code: string;
  imageUrl: string;
  priceNote: string | null;
  weightOrSpec: string | null;
  categoryName: string | null;
};

export type ActionResult = {
  success: boolean;
  message?: string;
  id?: string;
  fieldErrors?: Record<string, string[]>;
};
