import type { Database } from "@/lib/database.types";

export type CategoryRow =
  Database["public"]["Tables"]["categories"]["Row"];
export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type StoreSettingsRow =
  Database["public"]["Tables"]["store_settings"]["Row"];
export type HeroSlideRow =
  Database["public"]["Tables"]["hero_slides"]["Row"];

export type Category = {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  is_active: boolean;
  created_at: string | null;
};

export type Product = {
  id: string;
  title: string;
  code: string;
  category_id: string | null;
  description: string | null;
  weight_or_spec: string | null;
  price_note: string | null;
  image_url: string;
  is_available: boolean;
  is_featured: boolean;
  created_at: string | null;
};

export type CategorySummary = Pick<Category, "id" | "name" | "slug">;

export type ProductWithCategory = Product & {
  category: CategorySummary | null;
};

export type StoreSettings = {
  id: number;
  storeName: string;
  whatsappNumber: string;
  logoUrl?: string | null;
  offerText: string | null;
  openingHours: string;
  address: string;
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

export type ProductFilters = {
  categoryId?: string | null;
  query?: string;
  /** Extra search terms (for example a Banglish → Bengali expansion). */
  queries?: string[];
  featured?: boolean;
  dailyWear?: boolean;
  sort?: "new" | "featured";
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
  fieldErrors?: Record<string, string[]>;
};
