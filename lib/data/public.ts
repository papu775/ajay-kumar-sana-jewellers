import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import {
  CATEGORY_IMAGE_FALLBACK,
  DEFAULT_ABOUT_SETTINGS,
  DEFAULT_CONTACT_SETTINGS,
  DEFAULT_GOLD_RATES,
  HOME_CATEGORY_SLUGS,
  STORE_FALLBACKS,
} from "@/lib/constants";
import { createPublicClient } from "@/lib/supabase/public";
import { getDefaultWhatsApp } from "@/lib/supabase/env";
import { isLightweightProduct } from "@/lib/lightweight";
import { extractPriceNumber, matchPriceRange } from "@/lib/price";
import type {
  AboutJourneyItem,
  AboutSettings,
  AboutSettingsRow,
  AboutValueItem,
  Category,
  CategorySummary,
  CmsPage,
  CmsPageRow,
  CustomerReview,
  Faq,
  FaqRow,
  HeroSlide,
  HeroSlideRow,
  NavItem,
  Offer,
  OfferRow,
  Product,
  ProductFilters,
  ProductImageRow,
  ProductWithCategory,
  StoreSettings,
  StoreSettingsRow,
} from "@/lib/types";
import { sanitizeSearchTerm } from "@/lib/utils";

type CategoryRowLike = {
  id: string;
  name: string;
  name_en: string | null;
  slug: string;
  display_order: number | null;
  is_active: boolean | null;
  created_at: string | null;
};

type ProductRowLike = {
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
  is_available: boolean | null;
  is_featured: boolean | null;
  created_at: string | null;
  category?: CategorySummary | CategorySummary[] | null;
  product_images?: ProductImageRow[] | null;
};

function toCategory(row: CategoryRowLike): Category {
  return {
    id: row.id,
    name: row.name,
    name_en: row.name_en,
    slug: row.slug,
    display_order: row.display_order ?? 0,
    is_active: row.is_active ?? true,
    created_at: row.created_at,
  };
}

export function toProduct(row: ProductRowLike): ProductWithCategory {
  const category = Array.isArray(row.category)
    ? (row.category[0] ?? null)
    : (row.category ?? null);

  const gallery = (row.product_images ?? [])
    .slice()
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
    .map((image) => ({
      id: image.id,
      productId: image.product_id,
      imageUrl: image.image_url,
      displayOrder: image.display_order ?? 0,
    }));

  const product: Product = {
    id: row.id,
    title: row.title,
    title_en: row.title_en,
    code: row.code,
    category_id: row.category_id,
    description: row.description,
    description_en: row.description_en,
    weight_or_spec: row.weight_or_spec,
    weight_or_spec_en: row.weight_or_spec_en,
    price_note: row.price_note,
    price_note_en: row.price_note_en,
    image_url: row.image_url || CATEGORY_IMAGE_FALLBACK,
    is_available: row.is_available ?? true,
    is_featured: row.is_featured ?? false,
    created_at: row.created_at,
  };

  return { ...product, category, gallery };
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
    headerNav: Array.isArray((row as unknown as { header_nav?: unknown })?.header_nav)
      ? ((row as unknown as { header_nav: NavItem[] }).header_nav)
      : null,
    showGoldRates: (row as unknown as { show_gold_rates?: boolean | null })?.show_gold_rates !== false,
    goldRates: (() => {
      const r = (row as unknown as { gold_rates?: unknown })?.gold_rates as Record<string, number> | undefined;
      if (r && typeof r === "object") {
        return {
          "24k": Number(r["24k"]) || DEFAULT_GOLD_RATES["24k"],
          "22k": Number(r["22k"]) || DEFAULT_GOLD_RATES["22k"],
          "18k": Number(r["18k"]) || DEFAULT_GOLD_RATES["18k"],
          silver: Number(r.silver) || DEFAULT_GOLD_RATES.silver,
        };
      }
      return DEFAULT_GOLD_RATES;
    })(),
    showReviews: (row as unknown as { show_reviews?: boolean | null })?.show_reviews !== false,
    contactSettings: (() => {
      const c = (row as unknown as { contact_settings?: unknown })?.contact_settings as Record<string, string> | undefined;
      if (c && typeof c === "object") {
        return {
          headingBn: c.heading_bn || DEFAULT_CONTACT_SETTINGS.headingBn,
          headingEn: c.heading_en || DEFAULT_CONTACT_SETTINGS.headingEn,
          descriptionBn: c.description_bn || DEFAULT_CONTACT_SETTINGS.descriptionBn,
          descriptionEn: c.description_en || DEFAULT_CONTACT_SETTINGS.descriptionEn,
          secondaryPhone: c.secondary_phone || null,
          email: c.email || DEFAULT_CONTACT_SETTINGS.email,
          googleMapsEmbed: c.google_maps_embed || null,
        };
      }
      return DEFAULT_CONTACT_SETTINGS;
    })(),
    updatedAt: row?.updated_at ?? null,
  };
}

export function toCmsPage(row: CmsPageRow): CmsPage {
  return {
    id: row.id,
    slug: row.slug,
    titleBn: row.title_bn,
    titleEn: row.title_en,
    contentBn: row.content_bn,
    contentEn: row.content_en,
    metaDescriptionBn: row.meta_description_bn,
    metaDescriptionEn: row.meta_description_en,
    isPublished: row.is_published,
    showInFooter: row.show_in_footer,
    displayOrder: row.display_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function toFaq(row: FaqRow): Faq {
  return {
    id: row.id,
    questionBn: row.question_bn,
    questionEn: row.question_en,
    answerBn: row.answer_bn,
    answerEn: row.answer_en,
    displayOrder: row.display_order,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function toAboutSettings(row: AboutSettingsRow | null): AboutSettings {
  if (!row) {
    return DEFAULT_ABOUT_SETTINGS;
  }

  const values: AboutValueItem[] = Array.isArray(row.values)
    ? (
        row.values as unknown as Array<{
          id?: string;
          icon?: string;
          title_bn?: string;
          title_en?: string;
          description_bn?: string;
          description_en?: string;
        }>
      ).map((v, i) => ({
        id: v.id || `value-${i}`,
        icon: v.icon || "shield",
        titleBn: v.title_bn || "",
        titleEn: v.title_en || null,
        descriptionBn: v.description_bn || "",
        descriptionEn: v.description_en || null,
      }))
    : DEFAULT_ABOUT_SETTINGS.values;

  const journey: AboutJourneyItem[] = Array.isArray(row.journey)
    ? (
        row.journey as unknown as Array<{
          id?: string;
          year_bn?: string;
          year_en?: string;
          title_bn?: string;
          title_en?: string;
          description_bn?: string;
          description_en?: string;
        }>
      ).map((j, i) => ({
        id: j.id || `journey-${i}`,
        yearBn: j.year_bn || "",
        yearEn: j.year_en || null,
        titleBn: j.title_bn || "",
        titleEn: j.title_en || null,
        descriptionBn: j.description_bn || "",
        descriptionEn: j.description_en || null,
      }))
    : DEFAULT_ABOUT_SETTINGS.journey;

  return {
    id: 1,
    eyebrowBn: row.eyebrow_bn || DEFAULT_ABOUT_SETTINGS.eyebrowBn,
    eyebrowEn: row.eyebrow_en ?? DEFAULT_ABOUT_SETTINGS.eyebrowEn,
    titleBn: row.title_bn || DEFAULT_ABOUT_SETTINGS.titleBn,
    titleEn: row.title_en ?? DEFAULT_ABOUT_SETTINGS.titleEn,
    descriptionBn: row.description_bn || DEFAULT_ABOUT_SETTINGS.descriptionBn,
    descriptionEn: row.description_en ?? DEFAULT_ABOUT_SETTINGS.descriptionEn,

    imageUrl: row.image_url || DEFAULT_ABOUT_SETTINGS.imageUrl,
    imageAltBn: row.image_alt_bn ?? DEFAULT_ABOUT_SETTINGS.imageAltBn,
    imageAltEn: row.image_alt_en ?? DEFAULT_ABOUT_SETTINGS.imageAltEn,
    yearsBadgeBn: row.years_badge_bn || DEFAULT_ABOUT_SETTINGS.yearsBadgeBn,
    yearsBadgeEn: row.years_badge_en || DEFAULT_ABOUT_SETTINGS.yearsBadgeEn,
    yearsLabelBn: row.years_label_bn || DEFAULT_ABOUT_SETTINGS.yearsLabelBn,
    yearsLabelEn: row.years_label_en || DEFAULT_ABOUT_SETTINGS.yearsLabelEn,
    storyHeadingBn:
      row.story_heading_bn || DEFAULT_ABOUT_SETTINGS.storyHeadingBn,
    storyHeadingEn:
      row.story_heading_en || DEFAULT_ABOUT_SETTINGS.storyHeadingEn,
    storyP1Bn: row.story_p1_bn || DEFAULT_ABOUT_SETTINGS.storyP1Bn,
    storyP1En: row.story_p1_en ?? DEFAULT_ABOUT_SETTINGS.storyP1En,
    storyP2Bn: row.story_p2_bn || DEFAULT_ABOUT_SETTINGS.storyP2Bn,
    storyP2En: row.story_p2_en ?? DEFAULT_ABOUT_SETTINGS.storyP2En,
    storyP3Bn: row.story_p3_bn || DEFAULT_ABOUT_SETTINGS.storyP3Bn,
    storyP3En: row.story_p3_en ?? DEFAULT_ABOUT_SETTINGS.storyP3En,

    stat1ValueBn: row.stat1_value_bn ?? DEFAULT_ABOUT_SETTINGS.stat1ValueBn,
    stat1ValueEn: row.stat1_value_en ?? DEFAULT_ABOUT_SETTINGS.stat1ValueEn,
    stat1LabelBn: row.stat1_label_bn ?? DEFAULT_ABOUT_SETTINGS.stat1LabelBn,
    stat1LabelEn: row.stat1_label_en ?? DEFAULT_ABOUT_SETTINGS.stat1LabelEn,
    stat2ValueBn: row.stat2_value_bn ?? DEFAULT_ABOUT_SETTINGS.stat2ValueBn,
    stat2ValueEn: row.stat2_value_en ?? DEFAULT_ABOUT_SETTINGS.stat2ValueEn,
    stat2LabelBn: row.stat2_label_bn ?? DEFAULT_ABOUT_SETTINGS.stat2LabelBn,
    stat2LabelEn: row.stat2_label_en ?? DEFAULT_ABOUT_SETTINGS.stat2LabelEn,

    valuesTitleBn: row.values_title_bn ?? DEFAULT_ABOUT_SETTINGS.valuesTitleBn,
    valuesTitleEn: row.values_title_en ?? DEFAULT_ABOUT_SETTINGS.valuesTitleEn,
    valuesSubtitleBn:
      row.values_subtitle_bn ?? DEFAULT_ABOUT_SETTINGS.valuesSubtitleBn,
    valuesSubtitleEn:
      row.values_subtitle_en ?? DEFAULT_ABOUT_SETTINGS.valuesSubtitleEn,
    values,

    journeyTitleBn:
      row.journey_title_bn ?? DEFAULT_ABOUT_SETTINGS.journeyTitleBn,
    journeyTitleEn:
      row.journey_title_en ?? DEFAULT_ABOUT_SETTINGS.journeyTitleEn,
    journeySubtitleBn:
      row.journey_subtitle_bn ?? DEFAULT_ABOUT_SETTINGS.journeySubtitleBn,
    journeySubtitleEn:
      row.journey_subtitle_en ?? DEFAULT_ABOUT_SETTINGS.journeySubtitleEn,
    journey,

    ctaTitleBn: row.cta_title_bn ?? DEFAULT_ABOUT_SETTINGS.ctaTitleBn,
    ctaTitleEn: row.cta_title_en ?? DEFAULT_ABOUT_SETTINGS.ctaTitleEn,
    ctaDescriptionBn:
      row.cta_description_bn ?? DEFAULT_ABOUT_SETTINGS.ctaDescriptionBn,
    ctaDescriptionEn:
      row.cta_description_en ?? DEFAULT_ABOUT_SETTINGS.ctaDescriptionEn,

    updatedAt: row.updated_at,
  };
}

export async function getAboutSettings(): Promise<AboutSettings> {
  "use cache";
  cacheTag("about-settings");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("about_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    console.error("getAboutSettings:", error.message);
    return DEFAULT_ABOUT_SETTINGS;
  }

  return toAboutSettings(data);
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

export async function getPublishedCmsPages(): Promise<CmsPage[]> {
  "use cache";
  cacheTag("cms-pages");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("cms_pages")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getPublishedCmsPages:", error.message);
    return [];
  }

  return (data ?? []).map(toCmsPage);
}

export async function getCmsPageBySlug(
  slug: string,
): Promise<CmsPage | null> {
  "use cache";
  cacheTag("cms-pages", `cms-page:${slug}`);
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("cms_pages")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error("getCmsPageBySlug:", error.message);
    return null;
  }

  return data ? toCmsPage(data) : null;
}

export async function getFaqs(): Promise<Faq[]> {
  "use cache";
  cacheTag("faqs");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getFaqs:", error.message);
    return [];
  }

  return (data ?? []).map(toFaq);
}

export function toOffer(row: OfferRow): Offer {
  return {
    id: row.id,
    titleBn: row.title_bn,
    titleEn: row.title_en,
    descriptionBn: row.description_bn,
    descriptionEn: row.description_en,
    imageUrl: row.image_url,
    href: row.href,
    isActive: row.is_active,
    displayOrder: row.display_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getActiveOffers(): Promise<Offer[]> {
  "use cache";
  cacheTag("offers");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("offers")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getActiveOffers:", error.message);
    return [];
  }

  return (data ?? []).map(toOffer);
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
    .order("created_at", { ascending: false })
    .limit(5000); // Guardrail: prevent unbounded transfer on free-tier while supporting large catalogs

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
    .select("*, category:categories(id,name,name_en,slug), product_images(*)")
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
    // Match both languages so a search works whichever language the customer
    // types in, regardless of the active site language.
    query = query.or(
      terms
        .flatMap((term) => [
          `title.ilike.%${term}%`,
          `title_en.ilike.%${term}%`,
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

  let products = ((data ?? []) as ProductRowLike[]).map(toProduct);

  if (filters.dailyWear) {
    products = products.filter(isLightweightProduct);
  }

  if (filters.priceRange && filters.priceRange !== "all") {
    products = products.filter((p) =>
      matchPriceRange(extractPriceNumber(p.price_note), filters.priceRange),
    );
  }

  if (filters.sort === "price-asc") {
    products = products.slice().sort((a, b) => {
      const pa = extractPriceNumber(a.price_note) ?? Number.MAX_SAFE_INTEGER;
      const pb = extractPriceNumber(b.price_note) ?? Number.MAX_SAFE_INTEGER;
      return pa - pb;
    });
  } else if (filters.sort === "price-desc") {
    products = products.slice().sort((a, b) => {
      const pa = extractPriceNumber(a.price_note) ?? -1;
      const pb = extractPriceNumber(b.price_note) ?? -1;
      return pb - pa;
    });
  }

  return products.slice(0, limit);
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
    .select("*, category:categories(id,name,name_en,slug), product_images(*)")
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
    .select("*, category:categories(id,name,name_en,slug), product_images(*)")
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

  // Guardrail: Bound product query to the top 100 featured/recent items to avoid
  // scanning the entire table on every cache regeneration while finding category representative images.
  const { data: products, error: productError } = await supabase
    .from("products")
    .select("category_id,image_url,is_featured,created_at")
    .eq("is_available", true)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(100);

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
  cacheTag(
    "products",
    "categories",
    "store-settings",
    "hero-slides",
    "offers",
  );
  cacheLife("minutes");

  const [
    settings,
    categories,
    showcase,
    featured,
    newArrivals,
    dailyWear,
    heroSlides,
    offers,
  ] = await Promise.all([
    getStoreSettings(),
    getActiveCategories(),
    getCategoryShowcase(),
    getProducts({ featured: true, limit: 8 }),
    getProducts({ sort: "new", limit: 8 }),
    getProducts({ dailyWear: true, sort: "featured", limit: 4 }),
    getHeroSlides(),
    getActiveOffers(),
  ]);

  return {
    settings,
    categories,
    showcase,
    featured,
    newArrivals,
    dailyWear,
    heroSlides,
    offers,
  };
}

export const DEFAULT_CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "review-1",
    name: "অর্পিতা ব্যানার্জী",
    location: "রাজবলহাট, হুগলি",
    purchase: "ব্রাইডাল নেকলেস ও কানবালা সেট",
    rating: 5,
    comment:
      "আমার বিয়ের সম্পূর্ণ গয়না অজয় কুমার সানা জুয়েলার্স থেকেই তৈরি করিয়েছি। নিখুঁত কারিগরি আর হলমার্কের নিশ্চয়তা সত্যিই প্রশংসনীয়। পরিবারের সবাই ডিজাইন দেখে মুগ্ধ হয়েছেন।",
    isApproved: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "review-2",
    name: "সৌমেন পাল",
    location: "তারকেশ্বর, হুগলি",
    purchase: "পুরাতন সোনা বদল ও সোনার বালা",
    rating: 5,
    comment:
      "পুরাতন সোনা বদলে নতুন বালা কিনেছি। ওজনে বা মূল্যে কোনো অস্বচ্ছতা ছিল না। ক্যারেটোমিটারে চোখের সামনে পরীক্ষা করে ন্যায্য দর দিয়েছেন। এরকম বিশ্বাসযোগ্য দোকান সচরাচর মেলে না।",
    isApproved: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "review-3",
    name: "মৌসুমী মুখার্জী",
    location: "শ্রীরামপুর, হুগলি",
    purchase: "ডেইলি ওয়্যার চেন ও আংটি",
    rating: 5,
    comment:
      "ওয়েবসাইটে ডিজাইন দেখে WhatsApp-এ কথা বলেছিলাম। ওনারা এত সুন্দরভাবে গাইড করেছেন এবং দ্রুত ডেলিভারির ব্যবস্থা করেছেন যা আমাকে মুগ্ধ করেছে। অবশ্যই আবার আসব।",
    isApproved: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "review-4",
    name: "দেবাশিস ঘোষাল",
    location: "হরিপাল, হুগলি",
    purchase: "মেয়ের অন্নপ্রাশনের সোনার হার ও চুড়ি",
    rating: 5,
    comment:
      "আমাদের পরিবারের তিন প্রজন্মের বিশ্বাস অজয় কুমার সানা জুয়েলার্স। যেকোনো শুভ অনুষ্ঠানে আমরা এদের কাছেই আসি। সোনার বিশুদ্ধতা ও ব্যবহার এক কথায় অসাধারণ।",
    isApproved: true,
    createdAt: new Date().toISOString(),
  },
];

export async function getCustomerReviews(): Promise<CustomerReview[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("customer-reviews");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("customer_reviews")
    .select("*")
    .eq("is_approved", true)
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return DEFAULT_CUSTOMER_REVIEWS;
  }

  return (
    data as Array<{
      id: string;
      name: string;
      location: string | null;
      purchase: string | null;
      rating: number;
      comment: string;
      is_approved: boolean;
      created_at: string;
    }>
  ).map((r) => ({
    id: r.id,
    name: r.name,
    location: r.location,
    purchase: r.purchase,
    rating: r.rating,
    comment: r.comment,
    isApproved: r.is_approved,
    createdAt: r.created_at,
  }));
}
