import "server-only";

import { toHeroSlide } from "@/lib/data/public";
import { createClient } from "@/lib/supabase/server";
import type {
  Category,
  HeroSlide,
  ProductWithCategory,
  StoreSettingsRow,
} from "@/lib/types";
import { sanitizeSearchTerm } from "@/lib/utils";

type AdminCategoryRow = {
  id: string;
  name: string;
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
    .select("*, category:categories(id,name,slug)")
    .order("created_at", { ascending: false })
    .limit(200);

  if (term) {
    query = query.or(`title.ilike.%${term}%,code.ilike.%${term}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error("getAdminProducts:", error.message);
    return [];
  }

  return (data ?? []).map((row) => {
    const category = Array.isArray(row.category)
      ? (row.category[0] ?? null)
      : (row.category ?? null);

    return {
      id: row.id,
      title: row.title,
      code: row.code,
      category_id: row.category_id,
      description: row.description,
      weight_or_spec: row.weight_or_spec,
      price_note: row.price_note,
      image_url: row.image_url,
      is_available: row.is_available ?? true,
      is_featured: row.is_featured ?? false,
      created_at: row.created_at,
      category,
    };
  });
}

export async function getAdminProduct(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getAdminProduct:", error.message);
    return null;
  }

  return data;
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
