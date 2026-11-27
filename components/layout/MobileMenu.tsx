"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";

import { StoreLogo } from "@/components/brand/StoreLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { DEFAULT_NAV_ITEMS } from "@/lib/constants";
import { useLocale, useT } from "@/lib/i18n/client";
import {
  categoryLabel,
  localizeStoreText,
} from "@/lib/i18n/dictionary";
import type { Category, StoreSettings } from "@/lib/types";
import { cn, formatPhoneDisplay } from "@/lib/utils";

/**
 * Mobile browsers can deliver the click for the opening tap *after* the panel
 * has mounted. Because the close button renders in the same screen position as
 * the hamburger, that delayed click used to land on the close button and shut
 * the drawer immediately. Any close request inside this window is ignored.
 */
const OPEN_GUARD_MS = 400;

/** A finger that moved more than this was scrolling, not tapping. */
const TAP_SLOP_PX = 12;

export function MobileMenu({
  categories,
  settings,
}: {
  categories: Category[];
  settings: StoreSettings;
}) {
  const [open, setOpen] = useState(false);
  // `false` during SSR, `true` after hydration, without a setState-in-effect.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const openedAtRef = useRef(0);
  const closedAtRef = useRef(0);
  const openRef = useRef(false);
  const pressStartRef = useRef<{ x: number; y: number } | null>(null);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = useLocale().locale;
  const t = useT();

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
        if (pathname !== "/products") return false;
        if (categoryParam) return searchParams.get("category") === categoryParam;
        if (sortParam) return searchParams.get("sort") === sortParam;
        return false;
      }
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

  const openMenu = useCallback(() => {
    // A touch fires pointerup and then click. The second call must not move the
    // guard window forward, otherwise the close button stays unresponsive.
    if (openRef.current) return;
    if (Date.now() - closedAtRef.current < OPEN_GUARD_MS) return;
    openRef.current = true;
    openedAtRef.current = Date.now();
    setOpen(true);
  }, []);

  const closeNow = useCallback(() => {
    openRef.current = false;
    closedAtRef.current = Date.now();
    setOpen(false);
  }, []);

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    if (Date.now() - openedAtRef.current < OPEN_GUARD_MS) return;
    closeNow();
  }, [closeNow]);

  /*
   * On touch devices the browser fires a compatibility click roughly 300ms
   * after touchend. If the panel opens or closes in the meantime, that click
   * lands on whatever is now under the finger (the close button, or the
   * hamburger once the panel has gone). Cancelling touchend stops that ghost
   * click while still allowing mouse and keyboard users to use onClick.
   */
  function handleTriggerTouchEnd(event: React.TouchEvent<HTMLButtonElement>) {
    event.preventDefault();
    openMenu();
  }

  function handleCloseTouchEnd(event: React.TouchEvent<HTMLElement>) {
    event.preventDefault();
    closeMenu();
  }

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const trigger = triggerRef.current;
    const previousOverflow = root.style.overflow;
    const previousOverscroll = root.style.overscrollBehavior;

    /*
     * Lock the document scroller rather than <body>. Setting `overflow` on the
     * body makes it a scroll container, which makes the sticky header jump off
     * screen when the page is already scrolled.
     */
    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 80);

    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeNow();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    }

    function onDesktop(event: MediaQueryListEvent) {
      if (event.matches) closeNow();
    }

    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onDesktop);

    return () => {
      window.clearTimeout(focusTimer);
      root.style.overflow = previousOverflow;
      root.style.overscrollBehavior = previousOverscroll;
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onDesktop);
      trigger?.focus({ preventScroll: true });
    };
  }, [closeNow, open]);

  function onTriggerPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    pressStartRef.current = { x: event.clientX, y: event.clientY };
  }

  function onTriggerPointerUp(event: React.PointerEvent<HTMLButtonElement>) {
    const start = pressStartRef.current;
    pressStartRef.current = null;
    if (!start) return;
    if (
      Math.hypot(event.clientX - start.x, event.clientY - start.y) >
      TAP_SLOP_PX
    ) {
      return;
    }
    openMenu();
  }

  function onTriggerPointerCancel() {
    pressStartRef.current = null;
  }

  const drawer = mounted
    ? createPortal(
        <div
          className={cn(
            "fixed inset-0 z-50 overflow-hidden lg:hidden",
            open ? "pointer-events-auto" : "pointer-events-none",
          )}
          inert={!open}
        >
          <button
            type="button"
            tabIndex={-1}
            onClick={closeMenu}
            onPointerUp={closeMenu}
            onTouchEnd={handleCloseTouchEnd}
            aria-label={t("nav.closeMenu")}
            className={cn(
              "absolute inset-0 h-full w-full bg-maroon-950/65 backdrop-blur-sm transition-opacity duration-300",
              open ? "opacity-100" : "opacity-0",
            )}
          />

          <div
            ref={panelRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.mobileAria")}
            className={cn(
              "absolute inset-y-0 right-0 flex h-dvh w-[calc(100%-2.5rem)] max-w-sm flex-col overflow-hidden bg-cream-50 shadow-2xl transition-transform duration-300 ease-out will-change-transform",
              open ? "translate-x-0" : "translate-x-full",
            )}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gold-500/30 bg-gradient-to-r from-maroon-900 via-maroon-800 to-maroon-950 px-4 py-3.5 text-cream-50">
              <div className="flex min-w-0 items-center gap-3">
                <StoreLogo
                  logoUrl={settings.logoUrl}
                  storeName={settings.storeName}
                  id="mobile-menu"
                  className="h-11 w-11 shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold text-gold-300">
                    {settings.storeName}
                  </p>
                  <p className="truncate text-[10px] text-cream-200/70">
                    {t("footer.tagline")}
                  </p>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                onPointerUp={closeMenu}
                onTouchEnd={handleCloseTouchEnd}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/30 text-gold-300 transition hover:bg-gold-500/10 active:scale-95"
                aria-label={t("nav.closeMenu")}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-3 py-4 sm:px-4">
              <div className="mb-4 flex min-w-0 items-center justify-between gap-2 rounded-xl border border-gold-500/20 bg-white/60 px-3 py-2">
                <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                  {t("language.label")}
                </span>
                <LanguageSwitcher className="min-w-0 max-w-full shrink-0" />
              </div>

              <nav aria-label={t("nav.mobileAria")} className="min-w-0">
                <ul className="space-y-1">
                  {(
                    settings.headerNav && settings.headerNav.length > 0
                      ? settings.headerNav
                      : DEFAULT_NAV_ITEMS
                  )
                    .filter(
                      (item) =>
                        item.isVisible !== false &&
                        !item.hasDropdown &&
                        item.id !== "collection",
                    )
                    .map((link) => {
                      const active = isLinkActive(link.href);
                      const label =
                        locale === "bn"
                          ? link.labelBn
                          : link.labelEn || link.labelBn;

                      return (
                        <li key={link.id}>
                          <Link
                            href={link.href}
                            onClick={closeNow}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "flex min-h-11 min-w-0 items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition active:scale-[0.99]",
                              active
                                ? "border border-gold-500/40 bg-gold-500/15 font-semibold text-maroon-950"
                                : "text-maroon-900 hover:bg-cream-200/70",
                            )}
                          >
                            <span className="min-w-0 truncate">
                              {label}
                            </span>
                            <ChevronRight
                              className={cn(
                                "h-4 w-4 shrink-0",
                                active ? "text-maroon-900" : "text-gold-600",
                              )}
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </nav>

              <div className="mt-5 min-w-0 rounded-2xl border border-gold-500/25 bg-white/70 p-3">
                <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-widest text-gold-700">
                  {t("nav.collection")}
                </p>
                <ul className="grid grid-cols-2 gap-1">
                  {categories.map((category) => {
                    const categoryHref = `/products?category=${category.slug}`;
                    const active = isLinkActive(categoryHref);

                    return (
                      <li key={category.id} className="min-w-0">
                        <Link
                          href={categoryHref}
                          onClick={closeNow}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-10 items-center truncate rounded-lg px-2.5 py-2 text-xs font-medium transition",
                            active
                              ? "bg-maroon-900 font-semibold text-gold-300"
                              : "text-maroon-900 hover:bg-cream-200/70",
                          )}
                        >
                          {categoryLabel(category, locale)}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-5 min-w-0 space-y-2 rounded-2xl border border-gold-500/25 bg-cream-100 p-4 text-xs text-ink-soft">
                <p className="flex min-w-0 items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">
                    {localizeStoreText(settings.address, locale)}
                  </span>
                </p>
                <p className="flex min-w-0 items-start gap-2">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">
                    {localizeStoreText(settings.openingHours, locale)}
                  </span>
                </p>
                <p className="flex min-w-0 items-start gap-2">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:+${settings.whatsappNumber}`}
                    className="min-w-0 break-words font-semibold text-maroon-900"
                  >
                    {formatPhoneDisplay(settings.whatsappNumber)}
                  </a>
                </p>
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-gold-500/25 bg-cream-100 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4">
              <a
                href={`tel:+${settings.whatsappNumber}`}
                className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-full border border-maroon-900/15 bg-white px-3 py-2.5 text-sm font-semibold text-maroon-900 transition active:scale-95"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 truncate whitespace-nowrap">
                  {t("common.call")}
                </span>
              </a>
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-full bg-maroon-900 px-3 py-2.5 text-sm font-semibold text-gold-300 transition active:scale-95"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="min-w-0 truncate whitespace-nowrap">
                  {t("topbar.whatsapp")}
                </span>
              </a>
            </div>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onPointerDown={onTriggerPointerDown}
        onPointerUp={onTriggerPointerUp}
        onPointerCancel={onTriggerPointerCancel}
        onTouchEnd={handleTriggerTouchEnd}
        onClick={openMenu}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-maroon-900/15 bg-white/70 text-maroon-900 transition hover:border-gold-500/50 hover:bg-cream-100 active:scale-95 lg:hidden"
        aria-label={t("nav.openMenu")}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="mobile-navigation-drawer"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {drawer}
    </>
  );
}
