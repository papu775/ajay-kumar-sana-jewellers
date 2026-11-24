import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Gem,
  HandHeart,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { StatsStrip } from "@/components/home/StatsStrip";
import { getStoreSettings } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে",
  description:
    "রাজবলহাটের ৩০+ বছরের বিশ্বস্ত সোনার গয়নার প্রতিষ্ঠান অজয় কুমার সানা জুয়েলার্সের ঐতিহ্য, কারিগরি ও সেবার কথা জানুন।",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "বিশুদ্ধতা",
    description:
      "প্রতিটি গয়না হলমার্ক যাচাইকৃত সোনা দিয়ে তৈরি। গ্রাহকের আস্থাই আমাদের সবচেয়ে বড় সম্পদ।",
    icon: BadgeCheck,
  },
  {
    title: "কারিগরি",
    description:
      "দক্ষ কারিগরদের নিখুঁত হাতের কাজে ফুটে ওঠে বাংলার ঐতিহ্যবাহী নকশা ও আধুনিক ডিজাইন।",
    icon: Scissors,
  },
  {
    title: "ঐতিহ্য",
    description:
      "তিন দশকেরও বেশি সময় ধরে রাজবলহাটের পরিবারগুলো তাদের বিশেষ দিনে আমাদের উপর আস্থা রাখছে।",
    icon: Award,
  },
  {
    title: "সেবা",
    description:
      "পুরাতন সোনা বদল, কাস্টম ডিজাইন, বুকিং ও সহজ কিস্তির সুবিধা—সবই এক ছাদের নিচে।",
    icon: HandHeart,
  },
];

const JOURNEY = [
  {
    year: "শুরু",
    title: "রাজবলহাটে যাত্রা",
    description:
      "ছোট পরিসরে শুরু হয়েছিল আমাদের যাত্রা। স্থানীয় পরিবারগুলোর বিশ্বাস ও ভালোবাসায় পথচলা এগিয়ে চলে।",
  },
  {
    year: "বিস্তার",
    title: "নতুন ডিজাইনের সংগ্রহ",
    description:
      "ঐতিহ্যবাহী বাংলার গয়নার পাশাপাশি আধুনিক ডিজাইন যুক্ত করে সংগ্রহকে আরও সমৃদ্ধ করা হয়।",
  },
  {
    year: "আজ",
    title: "প্রজন্মের বিশ্বাস",
    description:
      "১০,০০০+ সুখী গ্রাহক, ৫,০০০+ ডিজাইন এবং তিন দশকের আস্থা নিয়ে আমরা আপনাদের পাশে আছি।",
  },
];

export default async function AboutPage() {
  const settings = await getStoreSettings();

  return (
    <div className="bg-cream-50">
      <section className="page-header border-b border-gold-500/20 bg-cream-motif">
        <div className="container-lux py-10 text-center sm:py-14">
          <div className="gold-divider mb-3">
            <Gem className="h-4 w-4 text-gold-600" aria-hidden="true" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
            আমাদের পরিচয়
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-maroon-900 sm:text-4xl lg:text-5xl">
            আমাদের সম্পর্কে
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-ink-soft sm:text-base">
            বিশ্বাস, ঐতিহ্য ও কারিগরির এক অনন্য মেলবন্ধন—রাজবলহাটের বুকে
            তিন দশকেরও বেশি সময় ধরে আপনার পাশে।
          </p>
        </div>
      </section>

      <section className="container-lux grid items-center gap-9 py-12 lg:grid-cols-2 lg:gap-12">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-500/35 shadow-lux">
            <Image
              src="/images/storefront.webp"
              alt="অজয় কুমার সানা জুয়েলার্সের দোকানের ভেতরের দৃশ্য"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-2 rounded-2xl border border-gold-500/35 bg-maroon-950 px-5 py-4 text-center shadow-xl">
            <p className="font-display text-2xl font-bold text-gold-300">
              ৩০+
            </p>
            <p className="text-[10px] text-cream-200/70">বছরের ঐতিহ্য</p>
          </div>
        </div>

        <div>
          <SectionHeading
            title="বিশ্বাসের গয়না, প্রজন্মের সঙ্গী"
            align="left"
            className="mb-5"
          />
          <div className="space-y-3.5 text-sm leading-7 text-ink-soft sm:text-[15px]">
            <p>
              {settings.storeName} শুধু একটি গয়নার দোকান নয়—এটি রাজবলহাটের
              বহু পরিবারের বিশেষ মুহূর্তের সঙ্গী। বিয়ে, অন্নপ্রাশন, পূজা বা
              উপহার—প্রতিটি অনুষ্ঠানে আমাদের গয়না জড়িয়ে আছে ভালোবাসার
              স্মৃতিতে।
            </p>
            <p>
              আমরা বিশ্বাস করি, গয়না কেনা মানে শুধু সোনা কেনা নয়; এটি একটি
              আবেগ, একটি সম্পর্ক এবং প্রজন্ম থেকে প্রজন্মে হস্তান্তরিত
              ঐতিহ্য। তাই প্রতিটি গ্রাহককে পরিবারের সদস্যের মতো যত্ন দিই।
            </p>
            <p>
              হলমার্ক সোনা, স্বচ্ছ মূল্য, দক্ষ কারিগরি এবং আন্তরিক সেবা—এই
              চারটি স্তম্ভের উপর দাঁড়িয়ে আমাদের পথচলা।
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gold-500/25 bg-cream-100/70 p-3">
              <p className="font-display text-xl font-bold text-maroon-900">
                ১০,০০০+
              </p>
              <p className="text-[11px] text-ink-soft">সুখী গ্রাহক</p>
            </div>
            <div className="rounded-xl border border-gold-500/25 bg-cream-100/70 p-3">
              <p className="font-display text-xl font-bold text-maroon-900">
                ৫,০০০+
              </p>
              <p className="text-[11px] text-ink-soft">ডিজাইনের সংগ্রহ</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/contact" className="btn-maroon">
              যোগাযোগ করুন
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-cream-motif py-12 sm:py-14">
        <div className="container-lux">
          <SectionHeading
            title="আমাদের মূল্যবোধ"
            subtitle="প্রতিটি গয়না তৈরি হয় যত্নে, প্রতিটি সম্পর্ক গড়ে ওঠে বিশ্বাসে।"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-gold-500/20 bg-cream-50 p-5 text-center shadow-[0_16px_36px_-32px_rgba(74,4,4,0.55)] transition hover:-translate-y-0.5 hover:border-gold-500/45"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-3 font-display text-base font-bold text-maroon-900">
                    {value.title}
                  </h2>
                  <p className="mt-2 text-xs leading-6 text-ink-soft">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-lux py-12 sm:py-14">
        <SectionHeading
          title="আমাদের পথচলা"
          subtitle="তিন দশকের যাত্রায় বিশ্বাস, পরিশ্রম ও ভালোবাসার গল্প।"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {JOURNEY.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-gold-500/20 bg-cream-50 p-5"
            >
              <span className="absolute right-4 top-3 font-display text-4xl font-bold text-gold-500/15">
                ০{index + 1}
              </span>
              <span className="badge-gold">{step.year}</span>
              <h2 className="mt-3 font-display text-base font-bold text-maroon-900">
                {step.title}
              </h2>
              <p className="mt-2 text-xs leading-6 text-ink-soft">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream-motif py-12 sm:py-14">
        <div className="container-lux">
          <div className="mx-auto max-w-3xl rounded-2xl border border-gold-500/30 bg-maroon-radial p-6 text-center text-cream-50 shadow-lux sm:p-9">
            <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/35 bg-gold-500/10 text-gold-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-bold text-gold-300 sm:text-3xl">
              আপনার বিশেষ দিনটি আমাদের দায়িত্ব
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-cream-200/80">
              বিয়ের গয়না, পূজার গয়না বা কাস্টম ডিজাইন—আপনার পছন্দের গয়না
              নিয়ে আমাদের সাথে কথা বলুন। আমরা আপনাকে সেরা পরামর্শ দিতে
              প্রস্তুত।
            </p>
            <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp-এ কথা বলুন
              </a>
              <Link href="/products" className="btn-outline-gold">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                সংগ্রহ দেখুন
              </Link>
            </div>
          </div>
        </div>
      </section>

      <StatsStrip />
    </div>
  );
}
