import "server-only";

import {
  toCmsPage,
  toFaq,
  toHeroSlide,
  toOffer,
  toProduct,
} from "@/lib/data/public";
import { extractPriceNumber, matchPriceRange } from "@/lib/price";
import { createClient } from "@/lib/supabase/server";
import type {
  AboutSettingsRow,
  Category,
  CmsPage,
  CustomerReview,
  Faq,
  HeroSlide,
  Offer,
  ProductImageRow,
  ProductWithCategory,
  StoreSettingsRow,
} from "@/lib/types";
import { sanitizeSearchTerm } from "@/lib/utils";

type AdminCategoryRow = {
  id: string;
  name: string;
  name_en: string | null;
  slug: string;
  display_order: number | null;
  is_active: boolean | null;
  created_at: string | null;
};

export async function getAdminCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("getAdminCategories:", error.message);
    return [];
  }

  return ((data ?? []) as AdminCategoryRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    name_en: row.name_en,
    slug: row.slug,
    display_order: row.display_order ?? 0,
    is_active: row.is_active ?? true,
    created_at: row.created_at,
  }));
}

export type AdminProductFilters = {
  search?: string;
  categoryId?: string | null;
  stock?: string | null;
  price?: string | null;
};

export async function getAdminProducts(
  filtersOrSearch: string | AdminProductFilters = "",
): Promise<ProductWithCategory[]> {
  const options: AdminProductFilters =
    typeof filtersOrSearch === "string"
      ? { search: filtersOrSearch }
      : filtersOrSearch;

  const supabase = await createClient();
  const term = sanitizeSearchTerm(options.search ?? "");

  let query = supabase
    .from("products")
    .select("*, category:categories(id,name,name_en,slug), product_images(*)")
    .order("created_at", { ascending: false })
    .limit(500);

  if (term) {
    query = query.or(
      `title.ilike.%${term}%,title_en.ilike.%${term}%,code.ilike.%${term}%`,
    );
  }

  if (options.categoryId) {
    query = query.eq("category_id", options.categoryId);
  }

  if (options.stock === "in_stock") {
    query = query.eq("is_available", true);
  } else if (options.stock === "out_of_stock") {
    query = query.eq("is_available", false);
  }

  const { data, error } = await query;

  if (error) {
    console.error("getAdminProducts:", error.message);
    return [];
  }

  let products = (data ?? []).map((row) =>
    toProduct(row as Parameters<typeof toProduct>[0]),
  );

  if (options.price) {
    if (
      options.price === "under-25k" ||
      options.price === "25k-50k" ||
      options.price === "50k-100k" ||
      options.price === "above-100k"
    ) {
      products = products.filter((p) =>
        matchPriceRange(extractPriceNumber(p.price_note), options.price),
      );
    } else if (options.price === "low-to-high") {
      products = products.slice().sort((a, b) => {
        const pa = extractPriceNumber(a.price_note) ?? Number.MAX_SAFE_INTEGER;
        const pb = extractPriceNumber(b.price_note) ?? Number.MAX_SAFE_INTEGER;
        return pa - pb;
      });
    } else if (options.price === "high-to-low") {
      products = products.slice().sort((a, b) => {
        const pa = extractPriceNumber(a.price_note) ?? -1;
        const pb = extractPriceNumber(b.price_note) ?? -1;
        return pb - pa;
      });
    }
  }

  return products;
}

export async function getAdminProduct(
  id: string,
): Promise<ProductWithCategory | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(id,name,name_en,slug), product_images(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getAdminProduct:", error.message);
    return null;
  }

  return data ? toProduct(data as Parameters<typeof toProduct>[0]) : null;
}

export async function getAdminProductImages(
  productId: string,
): Promise<ProductImageRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("product_images")
    .select("*")
    .eq("product_id", productId)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getAdminProductImages:", error.message);
    return [];
  }

  return data ?? [];
}

export async function getAdminCategoryCounts(): Promise<
  Record<string, number>
> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("category_id")
    .limit(2000); // Guardrail: cap scan to protect free-tier egress

  if (error) {
    console.error("getAdminCategoryCounts:", error.message);
    return {};
  }

  return (data ?? []).reduce<Record<string, number>>((counts, row) => {
    if (!row.category_id) return counts;
    counts[row.category_id] = (counts[row.category_id] ?? 0) + 1;
    return counts;
  }, {});
}

export async function getAdminSettings(): Promise<StoreSettingsRow | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("store_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    console.error("getAdminSettings:", error.message);
    return null;
  }

  return data;
}

export async function getAdminHeroSlides(): Promise<HeroSlide[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("hero_slides")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getAdminHeroSlides:", error.message);
    return [];
  }

  return (data ?? []).map(toHeroSlide);
}

export async function getAdminCmsPages(): Promise<CmsPage[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cms_pages")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getAdminCmsPages:", error.message);
    return [];
  }

  return (data ?? []).map(toCmsPage);
}

export async function getAdminCmsPage(id: string): Promise<CmsPage | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cms_pages")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getAdminCmsPage:", error.message);
    return null;
  }

  return data ? toCmsPage(data) : null;
}

export async function getAdminFaqs(): Promise<Faq[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getAdminFaqs:", error.message);
    return [];
  }

  return (data ?? []).map(toFaq);
}

export async function getAdminFaq(id: string): Promise<Faq | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getAdminFaq:", error.message);
    return null;
  }

  return data ? toFaq(data) : null;
}

export async function getAdminOffers(): Promise<Offer[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("offers")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("getAdminOffers:", error.message);
    return [];
  }

  return (data ?? []).map(toOffer);
}

export async function getAdminStats() {
  const supabase = await createClient();

  const [products, categories, unavailable] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("categories").select("*", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("is_available", false),
  ]);

  return {
    products: products.count ?? 0,
    categories: categories.count ?? 0,
    unavailable: unavailable.count ?? 0,
  };
}

export async function getAdminAboutSettings(): Promise<AboutSettingsRow | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("about_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    console.error("getAdminAboutSettings:", error.message);
    return null;
  }

  return data;
}

export async function getAdminCustomerReviews(): Promise<CustomerReview[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("customer_reviews")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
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
