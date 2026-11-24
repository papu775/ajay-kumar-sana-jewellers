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
import { getStoreSettings } from "@/lib/data/public";
import { getCurrentYear } from "@/lib/data/time";
import { formatNumber, translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "adminLogin.title"),
    robots: { index: false, follow: false },
  };
}

export default async function AdminLoginPage() {
  await connection();

  const [user, year, locale, settings] = await Promise.all([
    getAdminUser(),
    getCurrentYear(),
    getLocale(),
    getStoreSettings(),
  ]);

  if (user) redirect("/admin/products");

  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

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
                {settings.storeName}
              </span>
              <span className="mt-0.5 block text-[10px] tracking-wide text-cream-200/65">
                {t("hero.tagline")}
              </span>
            </span>
          </Link>
        </div>

        <div className="relative max-w-md">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1.5 text-[11px] font-semibold text-gold-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t("adminLogin.storeManagement")}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-gold-300 xl:text-4xl">
            {t("adminLogin.heroTitle")}
          </h1>
          <p className="mt-3 text-sm leading-7 text-cream-200/75">
            {t("adminLogin.heroDescription")}
          </p>

          <ul className="mt-6 space-y-3 text-sm text-cream-100/80">
            <li className="flex items-center gap-2.5">
              <BadgeCheck
                className="h-4 w-4 text-gold-400"
                aria-hidden="true"
              />
              {t("adminLogin.featureProducts")}
            </li>
            <li className="flex items-center gap-2.5">
              <Gem className="h-4 w-4 text-gold-400" aria-hidden="true" />
              {t("adminLogin.featureImages")}
            </li>
            <li className="flex items-center gap-2.5">
              <LockKeyhole
                className="h-4 w-4 text-gold-400"
                aria-hidden="true"
              />
              {t("adminLogin.featureAuth")}
            </li>
          </ul>
        </div>

        <p className="relative text-[11px] text-cream-200/45">
          © {formatNumber(year, locale)} {settings.storeName}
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
              {t("adminLogin.backToSite")}
            </Link>
          </div>

          <div className="rounded-2xl border border-gold-500/25 bg-white p-5 shadow-lux sm:p-7">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700">
              <LockKeyhole className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-maroon-900">
              {t("adminLogin.title")}
            </h2>
            <p className="mt-1 text-xs leading-5 text-ink-soft">
              {t("adminLogin.description")}
            </p>

            <div className="mt-6">
              <LoginForm />
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] text-ink-soft">
            {t("adminLogin.forgot")}
          </p>
          <div className="mt-3 text-center lg:hidden">
            <Link
              href="/"
              className="text-xs font-semibold text-maroon-800 underline decoration-gold-500/50 underline-offset-4"
            >
              {t("adminLogin.website")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
