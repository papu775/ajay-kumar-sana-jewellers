"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Loader2, Search, X } from "lucide-react";

import { useLocale, useT } from "@/lib/i18n/client";
import { getPhoneticMatch } from "@/lib/phonetic";
import { createClient } from "@/lib/supabase/client";
import { cn, sanitizeSearchTerm } from "@/lib/utils";

type Suggestion = {
  id: string;
  title: string;
  title_en: string | null;
  code: string;
  image_url: string;
  price_note: string | null;
  price_note_en: string | null;
};

export function SearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const t = useT();
  const locale = useLocale().locale;
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestIdRef = useRef(0);

  const phonetic = getPhoneticMatch(query, locale);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  function handleQueryChange(value: string) {
    setQuery(value);

    const term = value.trim();
    const sanitized = sanitizeSearchTerm(term);
    const requestId = ++requestIdRef.current;

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (term.length < 2 || !sanitized) {
      setResults([]);
      setOpen(false);
      setLoading(false);
      setActiveIndex(-1);
      return;
    }

    setLoading(true);
    setOpen(true);

    debounceRef.current = setTimeout(async () => {
      // In Bengali mode a Banglish query is matched against both the literal
      // text and its Bengali rendering (for example "bala" → "বালা").
      const bengali = getPhoneticMatch(term, locale)?.bengali;
      const terms = Array.from(
        new Set(
          [sanitized, bengali ? sanitizeSearchTerm(bengali) : ""].filter(
            Boolean,
          ),
        ),
      );

      const supabase = createClient();
      const { data, error } = await supabase
        .from("products")
        .select("id,title,title_en,code,image_url,price_note,price_note_en")
        .eq("is_available", true)
        .or(
          terms
            .flatMap((value) => [
              `title.ilike.%${value}%`,
              `title_en.ilike.%${value}%`,
              `code.ilike.%${value}%`,
            ])
            .join(","),
        )
        .limit(5);

      // Ignore a response that arrived after the query changed again.
      if (requestId !== requestIdRef.current) return;

      setResults(error ? [] : (data ?? []));
      setLoading(false);
      setActiveIndex(-1);
    }, 260);
  }

  function goToResults() {
    const term = query.trim();
    if (!term) return;
    setOpen(false);
    inputRef.current?.blur();
    router.push(`/products?q=${encodeURIComponent(term)}`);
  }

  function goToProduct(id: string) {
    setOpen(false);
    inputRef.current?.blur();
    router.push(`/products/${id}`);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        results.length === 0 ? -1 : Math.min(index + 1, results.length - 1),
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, -1));
    }

    if (event.key === "Enter") {
      event.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        goToProduct(results[activeIndex].id);
      } else {
        goToResults();
      }
    }

    if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div className={cn("relative w-full min-w-0 max-w-full", className)}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          goToResults();
        }}
        role="search"
        className="relative min-w-0 max-w-full"
      >
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-800/60 sm:left-4"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          onFocus={() => {
            if (results.length > 0) setOpen(true);
          }}
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 140);
          }}
          onKeyDown={onKeyDown}
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder={t("search.placeholder")}
          aria-label={t("search.aria")}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined
          }
          className="h-12 w-full min-w-0 max-w-full rounded-full border border-gold-500/60 bg-white/95 pl-9 pr-20 text-[13px] text-ink shadow-[inset_0_1px_2px_rgba(38,4,9,0.06),0_6px_18px_-14px_rgba(38,4,9,0.5)] outline-none transition placeholder:text-ink-soft/60 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 sm:pl-10 sm:pr-24 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
        />

        {query ? (
          <button
            type="button"
            onClick={() => {
              handleQueryChange("");
              inputRef.current?.focus();
            }}
            className="absolute right-[3.4rem] top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 sm:right-[4.1rem]"
            aria-label={t("search.clear")}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}

        <button
          type="submit"
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-maroon-700 to-maroon-950 text-gold-300 shadow-md ring-1 ring-gold-400/40 transition hover:from-maroon-600 hover:to-maroon-800 active:scale-95"
          aria-label={t("search.submit")}
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </form>

      {phonetic?.bengali ? (
        <p className="mt-1.5 max-w-full break-words px-1 text-[11px] text-maroon-900/70">
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => handleQueryChange(phonetic.bengali ?? "")}
            className="font-semibold text-gold-700 underline-offset-2 hover:underline"
          >
            {t("search.phoneticTry", { bengali: phonetic.bengali })}
          </button>
        </p>
      ) : null}

      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-label={t("search.resultsAria")}
          className="absolute left-0 right-0 top-[calc(100%+0.55rem)] z-50 max-w-full overflow-hidden rounded-2xl border border-gold-500/30 bg-cream-50 shadow-2xl"
        >
          {loading ? (
            <div className="flex items-center gap-2 px-4 py-4 text-sm text-ink-soft">
              <Loader2 className="h-4 w-4 animate-spin text-gold-600" />
              {t("search.loading")}
            </div>
          ) : results.length > 0 ? (
            <>
              <ul className="max-h-80 overflow-y-auto overflow-x-hidden py-1.5">
                {results.map((result, index) => (
                  <li key={result.id}>
                    <button
                      type="button"
                      id={`${listId}-${index}`}
                      role="option"
                      aria-selected={activeIndex === index}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => goToProduct(result.id)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={cn(
                        "flex w-full items-center gap-3 px-3 py-2.5 text-left transition",
                        activeIndex === index
                          ? "bg-cream-200/70"
                          : "hover:bg-cream-100",
                      )}
                    >
                      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-gold-500/20 bg-maroon-950">
                        <Image
                          src={result.image_url}
                          alt=""
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-maroon-900">
                          {locale === "en"
                            ? result.title_en || result.title
                            : result.title}
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] text-ink-soft">
                          {result.code}
                          {(locale === "en"
                            ? result.price_note_en || result.price_note
                            : result.price_note)
                            ? ` • ${
                                locale === "en"
                                  ? result.price_note_en || result.price_note
                                  : result.price_note
                              }`
                            : ""}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={goToResults}
                className="w-full border-t border-gold-500/15 bg-cream-100/70 px-4 py-2.5 text-center text-xs font-semibold text-maroon-900 transition hover:bg-cream-200/70"
              >
                {t("search.viewAll")}
              </button>
            </>
          ) : (
            <div className="px-4 py-5 text-center text-sm text-ink-soft">
              {t("search.noResults")}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
