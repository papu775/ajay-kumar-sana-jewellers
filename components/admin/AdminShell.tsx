"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BadgePercent,
  FileText,
  Gem,
  HelpCircle,
  Menu,
  Package,
  QrCode,
  Settings,
  Sparkles,
  Star,
  Tags,
  X,
} from "lucide-react";


import { StoreLogo } from "@/components/brand/StoreLogo";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ADMIN_NAV } from "@/lib/constants";
import { useT } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

const ICONS = {
  package: Package,
  tags: Tags,
  tag: BadgePercent,
  pages: FileText,
  faq: HelpCircle,
  star: Star,
  about: Sparkles,
  settings: Settings,
} as const;

export function AdminShell({
  children,
  userEmail,
  storeName,
  logoUrl,
}: {
  children: React.ReactNode;
  userEmail: string;
  storeName: string;
  logoUrl?: string | null;
}) {
  const pathname = usePathname();
  const t = useT();
  const [menuState, setMenuState] = useState({
    open: false,
    path: pathname,
  });

  // Close the drawer automatically after route changes without an effect.
  const mobileOpen = menuState.open && menuState.path === pathname;
  const setMobileOpen = (value: boolean) =>
    setMenuState({ open: value, path: pathname });

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const sidebar = (
    <div className="flex h-full flex-col bg-maroon-motif text-cream-50">
      <div className="border-b border-gold-500/20 px-4 py-5">
        <Link href="/admin/products" className="flex items-center gap-3">
          <StoreLogo
            logoUrl={logoUrl}
            storeName={storeName}
            id="admin-shell"
            className="h-12 w-12"
          />
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-bold text-gold-300">
              {storeName}
            </span>
            <span className="mt-0.5 block text-[10px] tracking-wide text-cream-200/55">
              {t("admin.panel")}
            </span>
          </span>
        </Link>
      </div>

      <nav
        className="flex-1 space-y-1 px-3 py-4"
        aria-label={t("admin.navAria")}
      >
        {ADMIN_NAV.map((item) => {
          const Icon = ICONS[item.icon];
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "border border-gold-500/30 bg-gold-500/12 text-gold-300"
                  : "text-cream-100/75 hover:bg-cream-100/5 hover:text-gold-300",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {t(item.labelKey)}
            </Link>
          );
        })}

        <div className="my-3 h-px bg-gold-500/15" />

        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-cream-100/60 transition hover:bg-cream-100/5 hover:text-gold-300"
        >
          <span className="flex items-center gap-3">
            <Gem className="h-4 w-4" aria-hidden="true" />
            {t("admin.viewSite")}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <Link
          href="/qr"
          target="_blank"
          className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-cream-100/60 transition hover:bg-cream-100/5 hover:text-gold-300"
        >
          <span className="flex items-center gap-3">
            <QrCode className="h-4 w-4" aria-hidden="true" />
            {t("admin.qr")}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </nav>

      <div className="border-t border-gold-500/15 p-3">
        <div className="mb-2 rounded-xl border border-cream-200/10 bg-cream-100/5 px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-cream-200/45">
                {t("admin.loggedIn")}
              </p>
              <p className="mt-0.5 truncate text-xs font-medium text-cream-100/80">
                {userEmail || "Admin"}
              </p>
            </div>
            <LanguageSwitcher variant="dark" showLabel={false} />
          </div>
        </div>
        <LogoutButton />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-100">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        {sidebar}
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-maroon-950/65 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-label={t("admin.menuClose")}
          />
          <div className="absolute left-0 top-0 h-full w-[82%] max-w-xs">
            {sidebar}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute -right-12 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/30 bg-maroon-950/70 text-gold-300"
              aria-label={t("common.close")}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-maroon-900/10 bg-cream-50/95 px-4 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-maroon-900/15 bg-white text-maroon-900"
            aria-label={t("admin.menuOpen")}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="font-display text-sm font-bold text-maroon-900">
            {t("admin.panel")}
          </span>
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-maroon-900/15 bg-white text-maroon-900"
            aria-label={t("admin.viewSite")}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
