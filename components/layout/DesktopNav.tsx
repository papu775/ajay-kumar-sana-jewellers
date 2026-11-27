"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Gem } from "lucide-react";

import { DEFAULT_NAV_ITEMS } from "@/lib/constants";
import { useLocale, useT } from "@/lib/i18n/client";
import { categoryLabel } from "@/lib/i18n/dictionary";
import type { Category, NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DesktopNav({
  categories,
  headerNav,
}: {
  categories: Category[];
  headerNav?: NavItem[] | null;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = useLocale().locale;
  const t = useT();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  function isLinkActive(href: string): boolean {
    const [basePath, queryString] = href.split("?");

    if (basePath === "/") {
      if (queryString) return false;
      return pathname === "/";
    }

    if (basePath === "/products") {
      if (queryString) {
        const linkParams = new URLSearchParams(queryString);
        const categoryParam = linkParams.get("category");
        const sortParam = linkParams.get("sort");
        const featuredParam = linkParams.get("featured");
        const dailyParam = linkParams.get("daily");

        if (pathname !== "/products") return false;
        if (categoryParam) return searchParams.get("category") === categoryParam;
        if (sortParam) return searchParams.get("sort") === sortParam;
        if (featuredParam) return searchParams.get("featured") === featuredParam;
        if (dailyParam) return searchParams.get("daily") === dailyParam;
        return false;
      }

      // Default Collection link
      if (pathname.startsWith("/products/")) return true;
      if (pathname === "/products") {
        const currentCategory = searchParams.get("category");
        const currentSort = searchParams.get("sort");
        if (
          currentCategory === "bridal" ||
          currentCategory === "puja" ||
          currentSort === "new"
        ) {
          return false;
        }
        return true;
      }
      return false;
    }

    return pathname === basePath;
  }

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setDropdownOpen(false);
    }

    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const navItems = (
    headerNav && headerNav.length > 0 ? headerNav : DEFAULT_NAV_ITEMS
  ).filter((item) => item.isVisible !== false);

  return (
    <nav
      aria-label={t("nav.mainAria")}
      className="hidden border-y border-gold-500/40 bg-gradient-to-r from-maroon-900 via-maroon-800 to-maroon-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:block"
    >
      <div className="container-lux flex h-[3.15rem] items-center justify-between gap-4">
        <ul className="flex items-center gap-0.5">
          {navItems.map((link) => {
            const isCollectionLink = Boolean(
              link.hasDropdown || link.id === "collection",
            );
            const isActive = isLinkActive(link.href);
            const label =
              locale === "bn"
                ? link.labelBn
                : link.labelEn || link.labelBn;

            return (
              <li
                key={link.id}
                className={cn("relative", isCollectionLink && "group")}
                ref={isCollectionLink ? dropdownRef : undefined}
              >
                {isCollectionLink ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((open) => !open)}
                      onMouseEnter={() => setDropdownOpen(true)}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      className={cn(
                        "relative inline-flex h-12 items-center gap-1 px-3 text-[13px] font-medium tracking-wide transition after:absolute after:bottom-2 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-gold-400 after:transition hover:text-gold-300 hover:after:scale-x-100",
                        isActive
                          ? "text-gold-300 font-semibold after:scale-x-100"
                          : "text-cream-100/90 hover:text-gold-300",
                      )}
                    >
                      {label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition",
                          dropdownOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={cn(
                        "absolute left-0 top-full z-50 w-64 origin-top-left overflow-hidden rounded-b-2xl border border-gold-500/30 border-t-0 bg-cream-50 shadow-2xl transition duration-150",
                        dropdownOpen
                          ? "visible translate-y-0 opacity-100"
                          : "invisible -translate-y-1 opacity-0",
                      )}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <div className="border-b border-gold-500/20 bg-cream-100/80 px-4 py-2.5">
                        <p className="text-[11px] font-bold uppercase tracking-widest text-gold-700">
                          {t("nav.jewelryTypes")}
                        </p>
                      </div>
                      <ul className="py-1.5">
                        <li>
                          <Link
                            href="/products"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-maroon-900 transition hover:bg-cream-200/60"
                          >
                            <Gem
                              className="h-4 w-4 text-gold-600"
                              aria-hidden="true"
                            />
                            {t("nav.allJewelry")}
                          </Link>
                        </li>
                        {categories.map((category) => (
                          <li key={category.id}>
                            <Link
                              href={`/products?category=${category.slug}`}
                              onClick={() => setDropdownOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-maroon-900 transition hover:bg-cream-200/60"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                              {categoryLabel(category, locale)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-12 items-center px-3 text-[13px] font-medium tracking-wide transition after:absolute after:bottom-2 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-gold-400 after:transition hover:text-gold-300 hover:after:scale-x-100",
                      isActive
                        ? "text-gold-300 after:scale-x-100"
                        : "text-cream-100/90",
                    )}
                  >
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <span className="hidden items-center gap-2 text-[11px] font-medium tracking-wide text-gold-300/85 xl:flex">
          <Gem className="h-3.5 w-3.5" aria-hidden="true" />
          {t("nav.hallmark")}
        </span>
      </div>
    </nav>
  );
}
