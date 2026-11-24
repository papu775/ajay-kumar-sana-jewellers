"use client";

import { useRouter } from "next/navigation";

type SortSelectProps = {
  value: string;
  query?: string;
  category?: string;
  featured?: boolean;
};

export function SortSelect({
  value,
  query,
  category,
  featured,
}: SortSelectProps) {
  const router = useRouter();

  function onChange(nextSort: string) {
    const params = new URLSearchParams();

    if (category) params.set("category", category);
    if (query) params.set("q", query);
    if (featured) params.set("featured", "1");
    if (nextSort && nextSort !== "new") params.set("sort", nextSort);

    const search = params.toString();
    router.push(search ? `/products?${search}` : "/products");
  }

  return (
    <label className="flex items-center gap-2 text-xs text-ink-soft">
      <span className="shrink-0 font-medium">সাজান:</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="select-lux h-9 w-auto min-w-32 py-1.5 text-xs"
        aria-label="গয়না সাজান"
      >
        <option value="new">নতুন আগে</option>
        <option value="featured">বিশেষ গয়না আগে</option>
      </select>
    </label>
  );
}
