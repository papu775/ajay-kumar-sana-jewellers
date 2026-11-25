import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import {
  CATEGORY_IMAGE_FALLBACK,
  HOME_CATEGORY_SLUGS,
  STORE_FALLBACKS,
} from "@/lib/constants";
import { createPublicClient } from "@/lib/supabase/public";
import { getDefaultWhatsApp } from "@/lib/supabase/env";
import { isLightweightProduct } from "@/lib/lightweight";
import type {
  Category,
  CategorySummary,
  HeroSlide,
  HeroSlideRow,
  Product,
  ProductFilters,
  ProductWithCategory,
  StoreSettings,
  StoreSettingsRow,
} from "@/lib/types";
import { sanitizeSearchTerm } from "@/lib/utils";

type CategoryRowLike = {
  id: string;
  name: string;
  slug: string;
  display_order: number | null;
  is_active: boolean | null;
  created_at: string | null;
};

type ProductRowLike = {
  id: string;
  title: string;
  code: string;
  category_id: string | null;
  description: string | null;
  weight_or_spec: string | null;
  price_note: string | null;
  image_url: string;
  is_available: boolean | null;
  is_featured: boolean | null;
  created_at: string | null;
  category?: CategorySummary | CategorySummary[] | null;
};

function toCategory(row: CategoryRowLike): Category {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    display_order: row.display_order ?? 0,
    is_active: row.is_active ?? true,
    created_at: row.created_at,
  };
}

function toProduct(row: ProductRowLike): ProductWithCategory {
  const category = Array.isArray(row.category)
    ? (row.category[0] ?? null)
    : (row.category ?? null);

  const product: Product = {
    id: row.id,
    title: row.title,
    code: row.code,
    category_id: row.category_id,
    description: row.description,
    weight_or_spec: row.weight_or_spec,
    price_note: row.price_note,
    image_url: row.image_url || CATEGORY_IMAGE_FALLBACK,
    is_available: row.is_available ?? true,
    is_featured: row.is_featured ?? false,
    created_at: row.created_at,
  };

  return { ...product, category };
}

export function toStoreSettings(
  row: StoreSettingsRow | null,
): StoreSettings {
  return {
    id: 1,
    storeName: row?.store_name?.trim() || STORE_FALLBACKS.storeName,
    whatsappNumber:
      row?.whatsapp_number?.replace(/\D/g, "") || getDefaultWhatsApp(),
    logoUrl: row?.logo_url?.trim() || null,
    offerText: row?.offer_text || STORE_FALLBACKS.offerText,
    openingHours:
      row?.opening_hours?.trim() || STORE_FALLBACKS.openingHours,
    address: row?.address?.trim() || STORE_FALLBACKS.address,
    updatedAt: row?.updated_at ?? null,
  };
}

export function toHeroSlide(row: HeroSlideRow): HeroSlide {
  return {
    id: row.id,
    imageUrl: row.image_url,
    href: row.href,
    eyebrowBn: row.eyebrow_bn,
    eyebrowEn: row.eyebrow_en,
    title1Bn: row.title1_bn,
    title1En: row.title1_en,
    title2Bn: row.title2_bn,
    title2En: row.title2_en,
    taglineBn: row.tagline_bn,
    taglineEn: row.tagline_en,
    descriptionBn: row.description_bn,
    descriptionEn: row.description_en,
    badgeBn: row.badge_bn,
    badgeEn: row.badge_en,
    ctaLabelBn: row.cta_label_bn,
    ctaLabelEn: row.cta_label_en,
    displayOrder: row.display_order,
    isActive: row.is_active,
  };
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  "use cache";
  cacheTag("hero-slides");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("hero_slides")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getHeroSlides:", error.message);
    return [];
  }

  return (data ?? []).map(toHeroSlide);
}

export async function getStoreSettings(): Promise<StoreSettings> {
  "use cache";
  cacheTag("store-settings");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("store_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    console.error("getStoreSettings:", error.message);
    return toStoreSettings(null);
  }

  return toStoreSettings(data);
}

export async function getActiveCategories(): Promise<Category[]> {
  "use cache";
  cacheTag("categories");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("getActiveCategories:", error.message);
    return [];
  }

  return (data ?? []).map(toCategory);
}

export async function getSitemapProducts(): Promise<
  Array<{ id: string; created_at: string | null }>
> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, created_at")
    .eq("is_available", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getSitemapProducts:", error.message);
    return [];
  }

  return data ?? [];
}

export async function getProducts(
  filters: ProductFilters = {},
): Promise<ProductWithCategory[]> {
  "use cache";
  cacheTag("products");
  cacheLife("minutes");

  const supabase = createPublicClient();
  const limit = Math.min(Math.max(filters.limit ?? 60, 1), 100);
  // Daily-wear matching needs a wider candidate set because the weight
  // heuristic runs in application code, not in Postgres.
  const fetchLimit = filters.dailyWear ? 100 : limit;

  let query = supabase
    .from("products")
    .select("*, category:categories(id,name,slug)")
    .eq("is_available", true)
    .limit(fetchLimit);

  if (filters.categoryId) {
    query = query.eq("category_id", filters.categoryId);
  }

  if (filters.featured) {
    query = query.eq("is_featured", true);
  }

  const rawTerms =
    filters.queries && filters.queries.length > 0
      ? filters.queries
      : [filters.query ?? ""];
  const terms = Array.from(
    new Set(rawTerms.map(sanitizeSearchTerm).filter(Boolean)),
  ).slice(0, 6);

  if (terms.length > 0) {
    query = query.or(
      terms
        .flatMap((term) => [
          `title.ilike.%${term}%`,
          `code.ilike.%${term}%`,
        ])
        .join(","),
    );
  }

  if (filters.sort === "featured") {
    query = query
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data, error } = await query;

  if (error) {
    console.error("getProducts:", error.message);
    return [];
  }

  const products = ((data ?? []) as ProductRowLike[]).map(toProduct);

  if (filters.dailyWear) {
    return products.filter(isLightweightProduct).slice(0, limit);
  }

  return products;
}

export async function getProductById(
  id: string,
): Promise<ProductWithCategory | null> {
  "use cache";
  cacheTag("products", `product:${id}`);
  cacheLife("minutes");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(id,name,slug)")
    .eq("id", id)
    .eq("is_available", true)
    .maybeSingle();

  if (error) {
    console.error("getProductById:", error.message);
    return null;
  }

  return data ? toProduct(data as ProductRowLike) : null;
}

export async function getRelatedProducts(
  categoryId: string | null,
  excludeId: string,
  limit = 4,
): Promise<ProductWithCategory[]> {
  "use cache";
  cacheTag("products");
  cacheLife("minutes");

  if (!categoryId) return [];

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(id,name,slug)")
    .eq("is_available", true)
    .eq("category_id", categoryId)
    .neq("id", excludeId)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("getRelatedProducts:", error.message);
    return [];
  }

  return ((data ?? []) as ProductRowLike[]).map(toProduct);
}

export type CategoryShowcase = Category & { image_url: string };

export async function getCategoryShowcase(): Promise<CategoryShowcase[]> {
  "use cache";
  cacheTag("categories", "products");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data: categories, error: categoryError } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (categoryError) {
    console.error("getCategoryShowcase categories:", categoryError.message);
    return [];
  }

  const { data: products, error: productError } = await supabase
    .from("products")
    .select("category_id,image_url,is_featured,created_at")
    .eq("is_available", true)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (productError) {
    console.error("getCategoryShowcase products:", productError.message);
  }

  const imageByCategory = new Map<string, string>();
  (products ?? []).forEach((product) => {
    if (product.category_id && product.image_url) {
      imageByCategory.set(product.category_id, product.image_url);
    }
  });

  const allCategories = (categories ?? []).map(toCategory);

  return allCategories
    .map((category) => ({
      ...category,
      image_url:
        imageByCategory.get(category.id) || CATEGORY_IMAGE_FALLBACK,
    }))
    .sort((a, b) => {
      const aIndex = HOME_CATEGORY_SLUGS.indexOf(
        a.slug as (typeof HOME_CATEGORY_SLUGS)[number],
      );
      const bIndex = HOME_CATEGORY_SLUGS.indexOf(
        b.slug as (typeof HOME_CATEGORY_SLUGS)[number],
      );

      if (aIndex === -1 && bIndex === -1) {
        return a.display_order - b.display_order;
      }
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });
}

export async function getHomepageData() {
  "use cache";
  cacheTag("products", "categories", "store-settings", "hero-slides");
  cacheLife("minutes");

  const [
    settings,
    categories,
    showcase,
    featured,
    newArrivals,
    dailyWear,
    heroSlides,
  ] = await Promise.all([
    getStoreSettings(),
    getActiveCategories(),
    getCategoryShowcase(),
    getProducts({ featured: true, limit: 8 }),
    getProducts({ sort: "new", limit: 8 }),
    getProducts({ dailyWear: true, sort: "featured", limit: 4 }),
    getHeroSlides(),
  ]);

  return {
    settings,
    categories,
    showcase,
    featured,
    newArrivals,
    dailyWear,
    heroSlides,
  };
}
