import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Package,
  Pencil,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

import { AvailabilityToggle } from "@/components/admin/AvailabilityToggle";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import {
  getAdminCategories,
  getAdminProducts,
  getAdminStats,
} from "@/lib/data/admin";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils";

export const instant = false;

export const metadata: Metadata = {
  title: "পণ্য ব্যবস্থাপনা",
  robots: { index: false, follow: false },
};

type AdminProductsSearchParams = Promise<{
  q?: string | string[];
  saved?: string | string[];
}>;

function readParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: AdminProductsSearchParams;
}) {
  await connection();

  return (
    <Suspense fallback={<AdminProductsLoading />}>
      <AdminProductsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function AdminProductsContent({
  searchParams,
}: {
  searchParams: AdminProductsSearchParams;
}) {
  const params = await searchParams;
  const query = readParam(params.q).trim();
  const saved = readParam(params.saved) === "1";

  const [products, categories, stats] = await Promise.all([
    getAdminProducts(query),
    getAdminCategories(),
    getAdminStats(),
  ]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
            অ্যাডমিন
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
            পণ্য ব্যবস্থাপনা
          </h1>
          <p className="mt-1 text-xs text-ink-soft">
            {toBengaliDigits(stats.products)}টি পণ্য • {toBengaliDigits(stats.categories)}টি
            ক্যাটাগরি • {toBengaliDigits(stats.unavailable)}টি স্টক আউট
          </p>
        </div>
        <Link href="/admin/products/new" className="btn-maroon shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          নতুন পণ্য যোগ করুন
        </Link>
      </div>

      {saved ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          পণ্যটি সফলভাবে সংরক্ষণ করা হয়েছে।
        </div>
      ) : null}

      <form
        method="get"
        className="admin-card flex flex-col gap-2 p-3 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60"
            aria-hidden="true"
          />
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="নাম বা কোড দিয়ে খুঁজুন..."
            className="input-lux pl-10"
            aria-label="পণ্য খুঁজুন"
          />
        </div>
        <div className="flex gap-2">
          <button type="submit" className="btn-ghost">
            খুঁজুন
          </button>
          {query ? (
            <Link href="/admin/products" className="btn-ghost">
              মুছুন
            </Link>
          ) : null}
        </div>
      </form>

      {categories.length === 0 ? (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-5 text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            এখনো কোনো ক্যাটাগরি নেই। নতুন পণ্য যোগ করার আগে{" "}
            <Link
              href="/admin/categories"
              className="font-semibold underline decoration-amber-500/50 underline-offset-4"
            >
              ক্যাটাগরি যোগ করুন
            </Link>
            ।
          </span>
        </div>
      ) : null}

      {products.length === 0 ? (
        <div className="admin-card flex flex-col items-center justify-center px-6 py-16 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
            <Package className="h-7 w-7 text-gold-600" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-maroon-900">
            {query ? "কোনো পণ্য পাওয়া যায়নি" : "এখনো কোনো পণ্য যোগ করা হয়নি"}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            {query
              ? "আপনার খোঁজা নাম বা কোডে কোনো পণ্য নেই। অন্য কিছু দিয়ে খুঁজুন।"
              : "প্রথম পণ্য যোগ করে আপনার অনলাইন সংগ্রহ শুরু করুন।"}
          </p>
          {query ? (
            <Link href="/admin/products" className="btn-ghost mt-5">
              সব পণ্য দেখুন
            </Link>
          ) : (
            <Link href="/admin/products/new" className="btn-maroon mt-5">
              <Plus className="h-4 w-4" aria-hidden="true" />
              নতুন পণ্য যোগ করুন
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="admin-card hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="table-lux">
                <thead>
                  <tr>
                    <th scope="col">পণ্য</th>
                    <th scope="col">ক্যাটাগরি</th>
                    <th scope="col">মূল্য</th>
                    <th scope="col">স্টক</th>
                    <th scope="col">যোগ করা হয়েছে</th>
                    <th scope="col" className="text-right">
                      অ্যাকশন
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-gold-500/20 bg-maroon-950">
                            <Image
                              src={product.image_url}
                              alt=""
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-maroon-900">
                              {product.is_featured ? (
                                <Sparkles
                                  className="h-3.5 w-3.5 shrink-0 text-gold-600"
                                  aria-label="বিশেষ"
                                />
                              ) : null}
                              {product.title}
                            </p>
                            <p className="text-[11px] text-ink-soft">
                              {product.code}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs text-ink-soft">
                        {product.category?.name ?? "—"}
                      </td>
                      <td className="text-xs font-medium text-maroon-800">
                        {product.price_note || "—"}
                      </td>
                      <td>
                        <AvailabilityToggle
                          productId={product.id}
                          initialValue={product.is_available}
                        />
                      </td>
                      <td className="text-[11px] text-ink-soft">
                        {formatBengaliDate(product.created_at)}
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800"
                            aria-label={`${product.title} সম্পাদনা করুন`}
                            title="সম্পাদনা"
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          <DeleteProductButton
                            productId={product.id}
                            productTitle={product.title}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-3 md:hidden">
            {products.map((product) => (
              <article
                key={product.id}
                className="admin-card flex gap-3 p-3"
              >
                <span className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-gold-500/20 bg-maroon-950">
                  <Image
                    src={product.image_url}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-maroon-900">
                    {product.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-soft">
                    {product.code}
                    {product.category?.name
                      ? ` • ${product.category.name}`
                      : ""}
                  </p>
                  <p className="mt-1 text-xs font-medium text-maroon-800">
                    {product.price_note || "মূল্য উল্লেখ নেই"}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <AvailabilityToggle
                      productId={product.id}
                      initialValue={product.is_available}
                    />
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800"
                        aria-label={`${product.title} সম্পাদনা করুন`}
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <DeleteProductButton
                        productId={product.id}
                        productTitle={product.title}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function AdminProductsLoading() {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="h-3 w-20 animate-shimmer rounded-full" />
        <div className="h-8 w-56 animate-shimmer rounded-xl" />
        <div className="h-3 w-40 animate-shimmer rounded-full" />
      </div>
      <div className="admin-card h-16 animate-shimmer" />
      <div className="admin-card space-y-3 p-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-14 animate-shimmer rounded-xl" />
        ))}
      </div>
    </div>
  );
}
