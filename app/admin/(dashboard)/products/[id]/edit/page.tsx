import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminCategories, getAdminProduct } from "@/lib/data/admin";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
import type { Product } from "@/lib/types";
import { isValidUuid } from "@/lib/utils";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "productForm.editTitle"),
    robots: { index: false, follow: false },
  };
}

type EditProductParams = Promise<{ id: string }>;

export default async function EditProductPage({
  params,
}: {
  params: EditProductParams;
}) {
  await connection();

  const { id } = await params;

  if (!isValidUuid(id)) notFound();

  const [row, categories] = await Promise.all([
    getAdminProduct(id),
    getAdminCategories(),
  ]);

  if (!row) notFound();

  const product: Product = {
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
  };

  return (
    <ProductForm
      categories={categories}
      initialProduct={product}
      mode="edit"
    />
  );
}
