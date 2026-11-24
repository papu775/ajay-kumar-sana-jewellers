import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  MapPin,
  Store,
  Users,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import type { StoreSettings } from "@/lib/types";

const TRUST_BADGES = [
  {
    title: "বিশুদ্ধ সোনা ও হলমার্ক",
    description: "প্রতিটি গয়নায় বিশুদ্ধতার নিশ্চয়তা",
    icon: BadgeCheck,
  },
  {
    title: "অভিজ্ঞ কারিগর",
    description: "দক্ষ কারিগরদের হাতে তৈরি ডিজাইন",
    icon: Award,
  },
  {
    title: "বিশ্বস্ত গ্রাহক সেবা",
    description: "৩০+ বছরের আস্থা ও সম্পর্ক",
    icon: Users,
  },
  {
    title: "রাজবলহাটের পরিচিত নাম",
    description: "আপনার এলাকার বিশ্বস্ত জুয়েলার্স",
    icon: Store,
  },
];

export function AboutSection({ settings }: { settings: StoreSettings }) {
  return (
    <section className="bg-cream-50 py-12 sm:py-16">
      <div className="container-lux grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-500/35 shadow-lux">
            <Image
              src="/images/storefront.webp"
              alt="অজয় কুমার সানা জুয়েলার্সের দোকান"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/35 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-4 -right-2 rounded-2xl border border-gold-500/35 bg-maroon-950 px-4 py-3 text-center shadow-xl sm:-right-4">
            <p className="font-display text-2xl font-bold text-gold-300">
              ৩০+
            </p>
            <p className="text-[10px] font-medium tracking-wide text-cream-200/75">
              বছরের বিশ্বাস
            </p>
          </div>

          <div className="absolute -left-2 -top-3 hidden items-center gap-1.5 rounded-full border border-gold-500/35 bg-cream-50 px-3 py-1.5 text-[11px] font-semibold text-maroon-900 shadow-md sm:flex">
            <MapPin className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            রাজবলহাট, হুগলি
          </div>
        </div>

        <div>
          <SectionHeading
            title="আমাদের সম্পর্কে"
            align="left"
            className="mb-5"
          />

          <div className="space-y-3 text-sm leading-7 text-ink-soft sm:text-[15px]">
            <p>
              রাজবলহাটের বিশ্বস্ত ও সুপরিচিত সোনার গয়নার প্রতিষ্ঠান{" "}
              <span className="font-semibold text-maroon-900">
                {settings.storeName}
              </span>
              । দীর্ঘ তিন দশকেরও বেশি সময় ধরে আমরা আমাদের গ্রাহকদের জন্য
              নিয়ে আসছি বিশুদ্ধ সোনা, আধুনিক ডিজাইন এবং নিখুঁত কারিগরির
              সমন্বয়ে অনন্য গয়না সংগ্রহ।
            </p>
            <p>
              বিয়ের গয়না থেকে পূজার গয়না, প্রতিদিনের ব্যবহারের অলংকার থেকে
              বিশেষ উপহার—প্রতিটি প্রয়োজনে আমাদের কাছে পাবেন যত্নে নির্বাচিত
              ডিজাইন। পুরাতন সোনা বদল, কাস্টম ডিজাইন এবং সহজ কিস্তির সুবিধাও
              রয়েছে।
            </p>
          </div>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {TRUST_BADGES.map((badge) => {
              const Icon = badge.icon;

              return (
                <div
                  key={badge.title}
                  className="flex items-start gap-2.5 rounded-xl border border-gold-500/20 bg-cream-100/60 p-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/30 bg-cream-50 text-gold-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-maroon-900">
                      {badge.title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-5 text-ink-soft">
                      {badge.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link href="/about" className="btn-maroon mt-6">
            বিস্তারিত জানুন
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
