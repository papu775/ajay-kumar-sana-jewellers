import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { AlertCircle } from "lucide-react";

import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminCategories } from "@/lib/data/admin";

export const instant = false;

export const metadata: Metadata = {
  title: "নতুন পণ্য",
  robots: { index: false, follow: false },
};

export default async function NewProductPage() {
  await connection();

  const categories = await getAdminCategories();

  if (categories.length === 0) {
    return (
      <div className="admin-card mx-auto max-w-xl p-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-700">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-xl font-bold text-maroon-900">
          আগে একটি ক্যাটাগরি যোগ করুন
        </h1>
        <p className="mt-2 text-sm leading-6 text-ink-soft">
          নতুন পণ্য যোগ করার জন্য কমপক্ষে একটি সক্রিয় ক্যাটাগরি থাকতে হবে।
        </p>
        <Link href="/admin/categories" className="btn-maroon mt-5">
          ক্যাটাগরি ব্যবস্থাপনায় যান
        </Link>
      </div>
    );
  }

  return <ProductForm categories={categories} mode="create" />;
}
