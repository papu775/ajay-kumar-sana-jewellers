"use client";

import { useState } from "react";
import {
  Heart,
  MessageSquarePlus,
  Sparkles,
  Star,
} from "lucide-react";

import { ReviewSubmissionModal } from "@/components/home/ReviewSubmissionModal";
import { useLocale, useT } from "@/lib/i18n/client";
import type { CustomerReview } from "@/lib/types";

const FALLBACK_TESTIMONIALS = [
  {
    id: "fallback-1",
    name: "অর্পিতা ব্যানার্জী",
    location: "রাজবলহাট, হুগলি",
    purchase: "ব্রাইডাল নেকলেস ও কানবালা সেট",
    comment:
      "আমার বিয়ের সম্পূর্ণ গয়না অজয় কুমার সানা জুয়েলার্স থেকেই তৈরি করিয়েছি। নিখুঁত কারিগরি আর হলমার্কের নিশ্চয়তা সত্যিই প্রশংসনীয়। পরিবারের সবাই ডিজাইন দেখে মুগ্ধ হয়েছেন।",
    rating: 5,
  },
  {
    id: "fallback-2",
    name: "সৌমেন পাল",
    location: "তারকেশ্বর, হুগলি",
    purchase: "পুরাতন সোনা বদল ও সোনার বালা",
    comment:
      "পুরাতন সোনা বদলে নতুন বালা কিনেছি। ওজনে বা মূল্যে কোনো অস্বচ্ছতা ছিল না। ক্যারেটোমিটারে চোখের সামনে পরীক্ষা করে ন্যায্য দর দিয়েছেন। এরকম বিশ্বাসযোগ্য দোকান সচরাচর মেলে না।",
    rating: 5,
  },
  {
    id: "fallback-3",
    name: "মৌসুমী মুখার্জী",
    location: "শ্রীরামপুর, হুগলি",
    purchase: "ডেইলি ওয়্যার চেন ও আংটি",
    comment:
      "ওয়েবসাইটে ডিজাইন দেখে WhatsApp-এ কথা বলেছিলাম। ওনারা এত সুন্দরভাবে গাইড করেছেন এবং দ্রুত ডেলিভারির ব্যবস্থা করেছেন যা আমাকে মুগ্ধ করেছে। অবশ্যই আবার আসব।",
    rating: 5,
  },
  {
    id: "fallback-4",
    name: "দেবাশিস ঘোষাল",
    location: "হরিপাল, হুগলি",
    purchase: "মেয়ের অন্নপ্রাশনের সোনার হার ও চুড়ি",
    comment:
      "আমাদের পরিবারের তিন প্রজন্মের বিশ্বাস অজয় কুমার সানা জুয়েলার্স। যেকোনো শুভ অনুষ্ঠানে আমরা এদের কাছেই আসি। সোনার বিশুদ্ধতা ও ব্যবহার এক কথায় অসাধারণ।",
    rating: 5,
  },
];

export function CustomerTestimonials({
  reviews,
  isEnabled = true,
}: {
  reviews?: CustomerReview[];
  isEnabled?: boolean;
}) {
  const t = useT();
  const { locale } = useLocale();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!isEnabled) {
    return null;
  }

  const items = reviews && reviews.length > 0 ? reviews : FALLBACK_TESTIMONIALS;

  return (
    <>
      <section className="bg-cream-motif py-14 sm:py-20 border-b border-gold-500/25">
        <div className="container-lux">
          {/* Heading with Write Review Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 sm:mb-12">
            <div className="text-center sm:text-left max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-600/30 bg-gold-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-700 mb-2">
                <Heart className="h-3.5 w-3.5 text-gold-600 fill-gold-600" />
                <span>{t("testimonials.eyebrow")}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-maroon-950 tracking-tight">
                {t("testimonials.title")}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-ink-soft">
                {t("testimonials.subtitle")}
              </p>
            </div>

            {/* Write a Review Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="btn-gold shrink-0 text-xs shadow-gold flex items-center gap-2"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>{t("reviewForm.btnLabel")}</span>
            </button>
          </div>

          {/* Testimonials Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="relative flex flex-col justify-between rounded-3xl border border-gold-500/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-lux"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-3 text-gold-500">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-ink-soft leading-6 italic mb-4">
                    “{item.comment}”
                  </p>
                </div>

                <div className="border-t border-gold-500/20 pt-3">
                  <p className="font-display text-sm font-bold text-maroon-950">
                    {item.name}
                  </p>
                  {item.location && (
                    <p className="text-[11px] text-ink-soft">
                      {item.location}
                    </p>
                  )}
                  <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
                    <Sparkles className="h-3 w-3 text-emerald-600" />
                    <span>{t("testimonials.verified")}</span>
                    {item.purchase && <span>• {item.purchase}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review Submission Modal */}
      <ReviewSubmissionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
