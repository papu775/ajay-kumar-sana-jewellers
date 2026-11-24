import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import {
  ArrowLeft,
  BadgeCheck,
  Gem,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminUser } from "@/lib/auth";
import { getCurrentYear } from "@/lib/data/time";
import { toBengaliDigits } from "@/lib/utils";

export const instant = false;

export const metadata: Metadata = {
  title: "অ্যাডমিন লগইন",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  await connection();

  const [user, year] = await Promise.all([
    getAdminUser(),
    getCurrentYear(),
  ]);

  if (user) redirect("/admin/products");

  return (
    <main className="grid min-h-screen bg-cream-50 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-maroon-radial p-10 text-cream-50 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.2),transparent_35%)]" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full border border-gold-500/15" />
        <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full border border-gold-500/10" />

        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-3">
            <Emblem id="admin-login" className="h-14 w-14" />
            <span>
              <span className="block font-display text-xl font-bold text-gold-300">
                অজয় কুমার সানা জুয়েলার্স
              </span>
              <span className="mt-0.5 block text-[10px] tracking-wide text-cream-200/65">
                বিশ্বাসের গয়না, প্রজন্মের সঙ্গী
              </span>
            </span>
          </Link>
        </div>

        <div className="relative max-w-md">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1.5 text-[11px] font-semibold text-gold-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            স্টোর ম্যানেজমেন্ট
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-gold-300 xl:text-4xl">
            আপনার গয়নার সংগ্রহ, আপনার নিয়ন্ত্রণে
          </h1>
          <p className="mt-3 text-sm leading-7 text-cream-200/75">
            পণ্য যোগ করুন, ছবি আপলোড করুন, স্টক আপডেট করুন এবং দোকানের তথ্য
            পরিচালনা করুন—সব এক জায়গা থেকে।
          </p>

          <ul className="mt-6 space-y-3 text-sm text-cream-100/80">
            <li className="flex items-center gap-2.5">
              <BadgeCheck
                className="h-4 w-4 text-gold-400"
                aria-hidden="true"
              />
              সহজ প্রোডাক্ট ম্যানেজমেন্ট
            </li>
            <li className="flex items-center gap-2.5">
              <Gem className="h-4 w-4 text-gold-400" aria-hidden="true" />
              স্বয়ংক্রিয় ছবি অপ্টিমাইজেশন
            </li>
            <li className="flex items-center gap-2.5">
              <LockKeyhole
                className="h-4 w-4 text-gold-400"
                aria-hidden="true"
              />
              সুরক্ষিত Supabase অথেন্টিকেশন
            </li>
          </ul>
        </div>

        <p className="relative text-[11px] text-cream-200/45">
          © {toBengaliDigits(year)} অজয় কুমার সানা জুয়েলার্স
        </p>
      </section>

      <section className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Emblem id="admin-login-mobile" className="h-12 w-12" />
              <span className="font-display text-lg font-bold text-maroon-900">
                AKSJ
              </span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-semibold text-maroon-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              সাইটে ফিরুন
            </Link>
          </div>

          <div className="rounded-2xl border border-gold-500/25 bg-white p-5 shadow-lux sm:p-7">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700">
              <LockKeyhole className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-maroon-900">
              অ্যাডমিন লগইন
            </h2>
            <p className="mt-1 text-xs leading-5 text-ink-soft">
              স্টোর পরিচালনা করতে আপনার Supabase অ্যাডমিন অ্যাকাউন্ট দিয়ে
              লগইন করুন।
            </p>

            <div className="mt-6">
              <LoginForm />
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] text-ink-soft">
            পাসওয়ার্ড ভুলে গেছেন? Supabase ড্যাশবোর্ড থেকে রিসেট করুন।
          </p>
          <div className="mt-3 text-center lg:hidden">
            <Link
              href="/"
              className="text-xs font-semibold text-maroon-800 underline decoration-gold-500/50 underline-offset-4"
            >
              ওয়েবসাইটে ফিরে যান
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
