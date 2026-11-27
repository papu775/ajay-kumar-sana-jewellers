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

export type StoreSettings = {
  id: number;
  storeName: string;
  whatsappNumber: string;
  logoUrl?: string | null;
  offerText: string | null;
  openingHours: string;
  address: string;
  headerNav?: NavItem[] | null;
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
