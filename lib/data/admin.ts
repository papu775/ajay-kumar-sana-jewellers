import "server-only";

import {
  toCmsPage,
  toFaq,
  toHeroSlide,
  toOffer,
  toProduct,
} from "@/lib/data/public";
import { createClient } from "@/lib/supabase/server";
import type {
  Category,
  CmsPage,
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

export async function getAdminProducts(
  search = "",
): Promise<ProductWithCategory[]> {
  const supabase = await createClient();
  const term = sanitizeSearchTerm(search);

  let query = supabase
    .from("products")
    .select("*, category:categories(id,name,name_en,slug), product_images(*)")
    .order("created_at", { ascending: false })
    .limit(200);

  if (term) {
    query = query.or(
      `title.ilike.%${term}%,title_en.ilike.%${term}%,code.ilike.%${term}%`,
    );
  }

  const { data, error } = await query;

  if (error) {
    console.error("getAdminProducts:", error.message);
    return [];
  }

  return (data ?? []).map((row) =>
    toProduct(row as Parameters<typeof toProduct>[0]),
  );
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
    .select("category_id");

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
