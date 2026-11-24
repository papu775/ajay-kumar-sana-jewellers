import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { AlertCircle } from "lucide-react";

import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminCategories } from "@/lib/data/admin";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "productForm.createTitle"),
    robots: { index: false, follow: false },
  };
}

export default async function NewProductPage() {
  await connection();

  const [categories, locale] = await Promise.all([
    getAdminCategories(),
    getLocale(),
  ]);

  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  if (categories.length === 0) {
    return (
      <div className="admin-card mx-auto max-w-xl p-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-700">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-xl font-bold text-maroon-900">
          {t("adminActions.categoryRequired")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-ink-soft">
          {t("adminActions.categoryRequiredHint")}
        </p>
        <Link href="/admin/categories" className="btn-maroon mt-5">
          {t("adminActions.goToCategories")}
        </Link>
      </div>
    );
  }

  return <ProductForm categories={categories} mode="create" />;
}
