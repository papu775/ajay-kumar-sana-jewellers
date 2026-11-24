import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream-motif px-4 py-16 text-center">
      <Emblem id="not-found" className="h-20 w-20" />
      <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
        ৪০৪ • পাতা পাওয়া যায়নি
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-maroon-900 sm:text-4xl">
        এই পাতা খুঁজে পাওয়া যায়নি
      </h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-ink-soft">
        আপনি যে গয়না বা পাতা খুঁজছেন সেটি সরানো হয়েছে অথবা লিংকটি ভুল।
        অনুগ্রহ করে হোমপেজে ফিরে যান বা আমাদের সংগ্রহ দেখুন।
      </p>
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <Link href="/" className="btn-maroon">
          <Home className="h-4 w-4" aria-hidden="true" />
          হোমপেজে ফিরুন
        </Link>
        <Link href="/products" className="btn-ghost">
          <SearchX className="h-4 w-4" aria-hidden="true" />
          গয়নার সংগ্রহ
        </Link>
      </div>
      <Link
        href="/contact"
        className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-maroon-800 hover:text-maroon-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        সহায়তা প্রয়োজন? যোগাযোগ করুন
      </Link>
    </div>
  );
}
