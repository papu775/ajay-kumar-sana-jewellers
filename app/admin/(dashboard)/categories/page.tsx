import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import {
  Gem,
  Info,
  Link2,
  Package,
  Tags,
} from "lucide-react";

import { CategoryAddForm } from "@/components/admin/CategoryAddForm";
import { CategoryRowActions } from "@/components/admin/CategoryRowActions";
import {
  getAdminCategories,
  getAdminCategoryCounts,
} from "@/lib/data/admin";
import { toBengaliDigits } from "@/lib/utils";

export const instant = false;

export const metadata: Metadata = {
  title: "ক্যাটাগরি ব্যবস্থাপনা",
  robots: { index: false, follow: false },
};

export default async function AdminCategoriesPage() {
  await connection();

  const [categories, counts] = await Promise.all([
    getAdminCategories(),
    getAdminCategoryCounts(),
  ]);

  const activeCount = categories.filter((category) => category.is_active).length;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
          অ্যাডমিন
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
          ক্যাটাগরি ব্যবস্থাপনা
        </h1>
        <p className="mt-1 text-xs text-ink-soft">
          {toBengaliDigits(categories.length)}টি ক্যাটাগরি •{" "}
          {toBengaliDigits(activeCount)}টি ওয়েবসাইটে দৃশ্যমান
        </p>
      </div>

      <CategoryAddForm />

      <div className="flex items-start gap-2 rounded-xl border border-gold-500/25 bg-cream-100/70 px-3.5 py-3 text-[11px] leading-5 text-ink-soft">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
        <span>
          <span className="font-semibold text-maroon-900">টিপস:</span> তীর চিহ্ন
          দিয়ে ক্যাটাগরির ক্রম বদলান। লুকানো ক্যাটাগরি ওয়েবসাইটের নেভিগেশন ও
          ফিল্টারে দেখাবে না, তবে পুরনো লিংক কাজ করবে। হোমপেজের ৬টি প্রধান
          কার্ডে{" "}
          <span className="font-mono text-[10px]">
            necklace, bala, earrings, rings, churi, mangalsutra
          </span>{" "}
          স্লাগগুলো অগ্রাধিকার পায়।
        </span>
      </div>

      {categories.length === 0 ? (
        <div className="admin-card flex flex-col items-center justify-center px-6 py-14 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
            <Tags className="h-7 w-7 text-gold-600" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-maroon-900">
            এখনো কোনো ক্যাটাগরি নেই
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            উপরের ফর্ম থেকে প্রথম ক্যাটাগরি যোগ করুন। যেমন: নেকলেস, বালা, কানের
            দুল, আংটি, চুড়ি বা মঙ্গলসূত্র।
          </p>
        </div>
      ) : (
        <>
          <div className="admin-card hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="table-lux">
                <thead>
                  <tr>
                    <th scope="col">ক্রম</th>
                    <th scope="col">ক্যাটাগরি</th>
                    <th scope="col">স্লাগ</th>
                    <th scope="col">পণ্য</th>
                    <th scope="col">অবস্থা</th>
                    <th scope="col" className="text-right">
                      অ্যাকশন
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category, index) => (
                    <tr key={category.id}>
                      <td className="text-xs font-semibold text-ink-soft">
                        {toBengaliDigits(index + 1)}
                      </td>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/25 bg-cream-100 text-gold-700">
                            <Gem className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-semibold text-maroon-900">
                            {category.name}
                          </span>
                        </div>
                      </td>
                      <td className="font-mono text-[11px] text-ink-soft">
                        {category.slug}
                      </td>
                      <td className="text-xs text-ink-soft">
                        {toBengaliDigits(counts[category.id] ?? 0)}টি
                      </td>
                      <td>
                        <span
                          className={
                            category.is_active ? "badge-green" : "badge-muted"
                          }
                        >
                          {category.is_active ? "দৃশ্যমান" : "লুকানো"}
                        </span>
                      </td>
                      <td>
                        <div className="flex justify-end">
                          <CategoryRowActions
                            categoryId={category.id}
                            categoryName={category.name}
                            isActive={category.is_active}
                            productCount={counts[category.id] ?? 0}
                            isFirst={index === 0}
                            isLast={index === categories.length - 1}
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
            {categories.map((category, index) => (
              <article key={category.id} className="admin-card p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/25 bg-cream-100 text-gold-700">
                      <Gem className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-maroon-900">
                        {category.name}
                      </p>
                      <p className="font-mono text-[10px] text-ink-soft">
                        {toBengaliDigits(index + 1)} • {category.slug}
                      </p>
                    </div>
                  </div>
                  <span
                    className={
                      category.is_active ? "badge-green" : "badge-muted"
                    }
                  >
                    {category.is_active ? "দৃশ্যমান" : "লুকানো"}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-maroon-900/10 pt-2.5">
                  <span className="inline-flex items-center gap-1 text-[11px] text-ink-soft">
                    <Package className="h-3.5 w-3.5" aria-hidden="true" />
                    {toBengaliDigits(counts[category.id] ?? 0)}টি পণ্য
                  </span>
                  <CategoryRowActions
                    categoryId={category.id}
                    categoryName={category.name}
                    isActive={category.is_active}
                    productCount={counts[category.id] ?? 0}
                    isFirst={index === 0}
                    isLast={index === categories.length - 1}
                  />
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-soft">
        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
        ক্যাটাগরির লিংক:{" "}
        <Link href="/products" className="font-semibold text-maroon-800">
          /products?category=স্লাগ
        </Link>
      </p>
    </div>
  );
}
