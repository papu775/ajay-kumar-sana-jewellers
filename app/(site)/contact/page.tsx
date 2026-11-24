import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { ContactInquiryForm } from "@/components/contact/InquiryForm";
import { StatsStrip } from "@/components/home/StatsStrip";
import { getStoreSettings } from "@/lib/data/public";
import { formatPhoneDisplay } from "@/lib/utils";

export const metadata: Metadata = {
  title: "যোগাযোগ",
  description:
    "অজয় কুমার সানা জুয়েলার্স, রাজবলহাট, হুগলি। ঠিকানা, খোলার সময়, ফোন ও WhatsApp যোগাযোগের তথ্য।",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getStoreSettings();

  return (
    <div className="bg-cream-50">
      <section className="border-b border-gold-500/20 bg-cream-motif">
        <div className="container-lux py-10 text-center sm:py-14">
          <div className="gold-divider mb-3">
            <Sparkles className="h-4 w-4 text-gold-600" aria-hidden="true" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
            আমরা আছি আপনার পাশে
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-maroon-900 sm:text-4xl lg:text-5xl">
            যোগাযোগ
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-ink-soft sm:text-base">
            গয়না সম্পর্কে কোনো প্রশ্ন, বুকিং বা কাস্টম ডিজাইনের জন্য আমাদের
            সাথে সরাসরি যোগাযোগ করুন।
          </p>
        </div>
      </section>

      <section className="container-lux py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div>
            <SectionHeading
              title="আমাদের ঠিকানা ও সময়"
              align="left"
              className="mb-4"
            />

            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-gold-500/20 bg-white/70 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-700">
                    দোকানের ঠিকানা
                  </p>
                  <p className="mt-1 text-sm leading-6 text-ink">
                    {settings.address}
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Rajbalhat+Hooghly+West+Bengal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-maroon-800 hover:text-maroon-700"
                  >
                    Google Maps-এ দেখুন
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-gold-500/20 bg-white/70 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-700">
                    খোলার সময়
                  </p>
                  <p className="mt-1 text-sm leading-6 text-ink">
                    {settings.openingHours}
                  </p>
                  <p className="mt-1 text-[11px] text-ink-soft">
                    বিশেষ অনুষ্ঠানে সময় পরিবর্তিত হতে পারে। আগে ফোন করে
                    নিশ্চিত হয়ে নিন।
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-gold-500/20 bg-white/70 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-700">
                    ফোন ও WhatsApp
                  </p>
                  <a
                    href={`tel:+${settings.whatsappNumber}`}
                    className="mt-1 block text-sm font-semibold text-maroon-900 hover:text-maroon-700"
                  >
                    {formatPhoneDisplay(settings.whatsappNumber)}
                  </a>
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-maroon-900 px-3 py-1.5 text-[11px] font-semibold text-gold-300"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp-এ মেসেজ করুন
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-gold-500/20 bg-cream-100/70 p-4 text-xs leading-6 text-ink-soft">
              <p className="font-semibold text-maroon-900">
                বুকিং ও কাস্টম ডিজাইন
              </p>
              <p className="mt-1">
                বিয়ের গয়না বা বিশেষ অনুষ্ঠানের জন্য আগে বুকিং করতে পারেন।
                কাস্টম ডিজাইনের জন্য আপনার পছন্দের নকশা বা ছবি WhatsApp-এ
                পাঠান।
              </p>
              <Link
                href="/products"
                className="mt-2 inline-flex font-semibold text-maroon-800 underline decoration-gold-500/50 underline-offset-4"
              >
                গয়নার সংগ্রহ দেখুন
              </Link>
            </div>
          </div>

          <ContactInquiryForm settings={settings} />
        </div>
      </section>

      <section className="container-lux pb-12 sm:pb-14">
        <div className="overflow-hidden rounded-2xl border border-gold-500/30 shadow-lux">
          <div className="flex items-center justify-between gap-3 border-b border-gold-500/20 bg-maroon-950 px-4 py-3 text-cream-50">
            <p className="text-sm font-semibold text-gold-300">
              মানচিত্রে আমাদের অবস্থান
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rajbalhat+Hooghly+West+Bengal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-cream-200/75 hover:text-gold-300"
            >
              বড় ম্যাপে খুলুন
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <iframe
            title="রাজবলহাট, হুগলি — অজয় কুমার সানা জুয়েলার্সের অবস্থান"
            src="https://www.google.com/maps?q=Rajbalhat,+Hooghly,+West+Bengal&output=embed"
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[320px] w-full border-0 sm:h-[380px]"
          />
        </div>
      </section>

      <StatsStrip />
    </div>
  );
}
