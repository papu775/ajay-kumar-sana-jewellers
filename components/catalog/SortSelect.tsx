"use client";

import { useRouter } from "next/navigation";

import { useT } from "@/lib/i18n/client";

type SortSelectProps = {
  value: string;
  query?: string;
  category?: string;
  featured?: boolean;
  daily?: boolean;
};

export function SortSelect({
  value,
  query,
  category,
  featured,
  daily,
}: SortSelectProps) {
  const router = useRouter();
  const t = useT();

  function onChange(nextSort: string) {
    const params = new URLSearchParams();

    if (category) params.set("category", category);
    if (query) params.set("q", query);
    if (featured) params.set("featured", "1");
    if (daily) params.set("daily", "1");
    if (nextSort && nextSort !== "new") params.set("sort", nextSort);

    const search = params.toString();
    router.push(search ? `/products?${search}` : "/products");
  }

  return (
    <label className="flex w-full min-w-0 items-center gap-2 text-xs text-ink-soft sm:w-auto sm:shrink-0">
      <span className="shrink-0 whitespace-nowrap font-medium">
        {t("products.sortLabel")}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="select-lux h-9 w-auto min-w-0 max-w-full flex-1 py-1.5 text-xs sm:min-w-32 sm:flex-none"
        aria-label={t("products.sortAria")}
      >
        <option value="new">{t("products.sortNew")}</option>
        <option value="featured">{t("products.sortFeatured")}</option>
      </select>
    </label>
  );
}
