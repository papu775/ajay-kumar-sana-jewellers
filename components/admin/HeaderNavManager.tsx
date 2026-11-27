"use client";

import { useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Link as LinkIcon,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";

import { updateHeaderNavAction } from "@/app/admin/(dashboard)/settings/actions";
import { DEFAULT_NAV_ITEMS } from "@/lib/constants";
import { useT } from "@/lib/i18n/client";
import { formatNumber, type Locale } from "@/lib/i18n/dictionary";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function HeaderNavManager({
  initialNav,
  locale,
}: {
  initialNav: NavItem[] | null;
  locale: Locale;
}) {
  const t = useT();
  const [items, setItems] = useState<NavItem[]>(() => {
    if (initialNav && Array.isArray(initialNav) && initialNav.length > 0) {
      return initialNav;
    }
    return DEFAULT_NAV_ITEMS;
  });

  const [isPending, startTransition] = useTransition();
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLabelBn, setNewLabelBn] = useState("");
  const [newLabelEn, setNewLabelEn] = useState("");
  const [newHref, setNewHref] = useState("");

  const isBn = locale === "bn";
  const visibleCount = items.filter((item) => item.isVisible).length;

  function moveItem(index: number, direction: "up" | "down") {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    setItems((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
  }

  function toggleVisibility(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isVisible: !item.isVisible } : item,
      ),
    );
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleReset() {
    if (
      window.confirm(
        isBn
          ? "আপনি কি ডিফল্ট হেডার নেভিগেশন মেনু পুনরুদ্ধার করতে চান?"
          : "Are you sure you want to reset to default navigation?",
      )
    ) {
      setItems(DEFAULT_NAV_ITEMS);
    }
  }

  function handleAddCustomLink(e: React.FormEvent) {
    e.preventDefault();
    if (!newLabelBn.trim() || !newHref.trim()) return;

    const newItem: NavItem = {
      id: `custom-${Date.now()}`,
      labelBn: newLabelBn.trim(),
      labelEn: newLabelEn.trim() || newLabelBn.trim(),
      href: newHref.trim(),
      isVisible: true,
    };

    setItems((prev) => [...prev, newItem]);
    setNewLabelBn("");
    setNewLabelEn("");
    setNewHref("");
    setShowAddForm(false);
  }

  function handleSave() {
    setError(null);
    setNotice(null);

    startTransition(async () => {
      const result = await updateHeaderNavAction(items);
      if (result.success) {
        setNotice(
          isBn
            ? "হেডার নেভিগেশন সফলভাবে সংরক্ষিত হয়েছে।"
            : "Header navigation saved successfully.",
        );
      } else {
        setError(
          result.message ??
            (isBn
              ? "নেভিগেশন সংরক্ষণে ত্রুটি হয়েছে।"
              : "Failed to save navigation."),
        );
      }
    });
  }

  return (
    <section className="admin-card space-y-4 p-4 sm:p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-2">
            <LinkIcon className="h-4 w-4 text-gold-600" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-maroon-900">
              {isBn ? "হেডার মেনু ও নেভিগেশন পরিচালনা" : "Header Menu & Navigation"}
            </h2>
          </div>
          <p className="mt-1 text-xs text-ink-soft">
            {isBn
              ? "ইউজার প্যানেলে যে পেজ ও লিংকগুলো হেডার মেনুতে দেখাবে তা এখান থেকে চালু বা বন্ধ করুন এবং ক্রম সাজান।"
              : "Control which links appear in the user storefront header and reorder them."}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-gold-700">
            {isBn
              ? `মোট ${formatNumber(items.length, locale)} টির মধ্যে ${formatNumber(visibleCount, locale)} টি হেডারে প্রদর্শিত হচ্ছে`
              : `${visibleCount} of ${items.length} items visible in header`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            disabled={isPending}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/25 bg-white px-3 py-1.5 text-xs font-medium text-maroon-900 transition hover:bg-cream-100 disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isBn ? "ডিফল্ট পুনরুদ্ধার" : "Reset Default"}
          </button>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            disabled={isPending}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/30 bg-cream-100 px-3 py-1.5 text-xs font-semibold text-maroon-900 transition hover:bg-cream-200"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {isBn ? "নতুন লিংক যোগ" : "Add Link"}
          </button>
        </div>
      </div>

      {notice ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          {notice}
        </div>
      ) : null}

      {error ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs leading-5 text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </div>
      ) : null}

      {showAddForm ? (
        <form
          onSubmit={handleAddCustomLink}
          className="rounded-xl border border-gold-500/30 bg-cream-100/60 p-3.5 space-y-3"
        >
          <p className="text-xs font-bold text-maroon-900">
            {isBn ? "নতুন হেডার মেনু লিংক যোগ করুন" : "Add New Header Menu Link"}
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3">
            <div>
              <label className="label-lux text-[11px]">
                {isBn ? "নাম (বাংলা)" : "Title (Bengali)"} *
              </label>
              <input
                type="text"
                required
                value={newLabelBn}
                onChange={(e) => setNewLabelBn(e.target.value)}
                placeholder={isBn ? "যেমন: বিশেষ কালেকশন" : "e.g. Special Collection"}
                className="input-lux text-xs"
              />
            </div>
            <div>
              <label className="label-lux text-[11px]">
                {isBn ? "নাম (English)" : "Title (English)"}
              </label>
              <input
                type="text"
                value={newLabelEn}
                onChange={(e) => setNewLabelEn(e.target.value)}
                placeholder="e.g. Special Collection"
                className="input-lux text-xs"
              />
            </div>
            <div>
              <label className="label-lux text-[11px]">
                {isBn ? "লিংক URL" : "Link URL"} *
              </label>
              <input
                type="text"
                required
                value={newHref}
                onChange={(e) => setNewHref(e.target.value)}
                placeholder="/products?category=puja"
                className="input-lux font-mono text-xs"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="btn-ghost text-xs"
            >
              {t("common.cancel")}
            </button>
            <button type="submit" className="btn-maroon text-xs">
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {isBn ? "তালিকায় যোগ করুন" : "Add to Menu"}
            </button>
          </div>
        </form>
      ) : null}

      <div className="divide-y divide-maroon-900/10 rounded-xl border border-maroon-900/12 bg-white/70 overflow-hidden">
        {items.map((item, index) => {
          const isCustom = item.id.startsWith("custom-");
          const displayName = isBn ? item.labelBn : item.labelEn || item.labelBn;

          return (
            <div
              key={item.id}
              className={cn(
                "flex items-center justify-between gap-3 p-3 transition sm:px-4",
                !item.isVisible && "bg-cream-100/40 opacity-70",
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-200/60 text-xs font-bold text-maroon-900">
                  {formatNumber(index + 1, locale)}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-maroon-900">
                      {displayName}
                    </p>
                    {item.hasDropdown ? (
                      <span className="badge-gold text-[10px]">
                        {isBn ? "ড্রপডাউন" : "Dropdown"}
                      </span>
                    ) : null}
                  </div>
                  <p className="truncate font-mono text-[10px] text-ink-soft">
                    {item.href}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(index, "up")}
                  disabled={isPending || index === 0}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                  aria-label={isBn ? "উপরে নিন" : "Move up"}
                  title={isBn ? "উপরে নিন" : "Move up"}
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => moveItem(index, "down")}
                  disabled={isPending || index === items.length - 1}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                  aria-label={isBn ? "নিচে নিন" : "Move down"}
                  title={isBn ? "নিচে নিন" : "Move down"}
                >
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>

                {/* Visibility Toggle Button */}
                <button
                  type="button"
                  onClick={() => toggleVisibility(item.id)}
                  disabled={isPending}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition",
                    item.isVisible
                      ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                      : "border border-maroon-900/15 bg-white text-ink-soft hover:bg-cream-100",
                  )}
                  aria-label={
                    item.isVisible
                      ? isBn
                        ? "হেডারে বন্ধ করুন"
                        : "Hide in header"
                      : isBn
                        ? "হেডারে দেখান"
                        : "Show in header"
                  }
                  title={
                    item.isVisible
                      ? isBn
                        ? "হেডারে দেখানো হচ্ছে (বন্ধ করতে ক্লিক করুন)"
                        : "Visible in header (Click to hide)"
                      : isBn
                        ? "হেডারে লুকানো আছে (দেখাতে ক্লিক করুন)"
                        : "Hidden from header (Click to show)"
                  }
                >
                  {item.isVisible ? (
                    <>
                      <Eye className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{isBn ? "প্রদর্শিত" : "Visible"}</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-ink-soft/70" aria-hidden="true" />
                      <span>{isBn ? "লুকানো" : "Hidden"}</span>
                    </>
                  )}
                </button>

                {isCustom ? (
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={isPending}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-red-50 hover:text-red-700"
                    aria-label={isBn ? "মুছে ফেলুন" : "Delete"}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          className="btn-maroon"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="h-4 w-4" aria-hidden="true" />
          )}
          {isBn ? "হেডার মেনু পরিবর্তন সংরক্ষণ করুন" : "Save Header Navigation"}
        </button>
      </div>
    </section>
  );
}
