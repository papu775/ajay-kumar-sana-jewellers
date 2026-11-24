"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

import { useT } from "@/lib/i18n/client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream-motif px-4 py-16 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
        {t("error.badge")}
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-maroon-900">
        {t("error.title")}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-ink-soft">
        {t("error.description")}
      </p>
      <button type="button" onClick={reset} className="btn-maroon mt-6">
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        {t("error.retry")}
      </button>
    </div>
  );
}
