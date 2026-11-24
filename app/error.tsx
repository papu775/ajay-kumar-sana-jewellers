"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream-motif px-4 py-16 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
        সাময়িক সমস্যা
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-maroon-900">
        কিছু একটা ভুল হয়েছে
      </h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-ink-soft">
        পেজটি লোড করতে সমস্যা হচ্ছে। অনুগ্রহ করে আবার চেষ্টা করুন। সমস্যা
        থেকে গেলে WhatsApp-এ আমাদের জানান।
      </p>
      <button type="button" onClick={reset} className="btn-maroon mt-6">
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        আবার চেষ্টা করুন
      </button>
    </div>
  );
}
