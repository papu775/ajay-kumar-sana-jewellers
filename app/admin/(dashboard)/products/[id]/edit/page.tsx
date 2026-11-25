import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminCategories, getAdminProduct } from "@/lib/data/admin";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";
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

  const [product, categories] = await Promise.all([
    getAdminProduct(id),
    getAdminCategories(),
  ]);

  if (!product) notFound();

  return (
    <ProductForm
      categories={categories}
      initialProduct={product}
      mode="edit"
    />
  );
}
