import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Emblem } from "@/components/brand/Emblem";
import { NAV_LINKS } from "@/lib/constants";
import { getCurrentYear } from "@/lib/data/time";
import type { Category, StoreSettings } from "@/lib/types";
import {
  formatPhoneDisplay,
  toBengaliDigits,
} from "@/lib/utils";

export async function Footer({
  settings,
  categories,
}: {
  settings: StoreSettings;
  categories: Category[];
}) {
  const year = await getCurrentYear();

  return (
    <footer className="bg-maroon-motif text-cream-100">
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/70 to-transparent" />

      <div className="container-lux grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-12">
        <div>
          <div className="flex items-center gap-3">
            <Emblem id="footer" className="h-14 w-14" />
            <div>
              <p className="font-display text-lg font-bold leading-tight text-gold-300">
                {settings.storeName}
              </p>
              <p className="mt-1 text-[10px] tracking-wide text-cream-200/70">
                বিশ্বাসের গয়না, প্রজন্মের সঙ্গী
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-cream-200/75">
            রাজবলহাটের বিশ্বস্ত সোনার গয়নার প্রতিষ্ঠান। হলমার্ক সোনা,
            ঐতিহ্যবাহী ডিজাইন ও আধুনিক কারিগরির সমন্বয়ে আপনার বিশেষ দিনকে
            আরও বিশেষ করে তুলি।
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 px-3 py-1.5 text-xs font-semibold text-gold-300 transition hover:bg-gold-500/10"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={`tel:+${settings.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-cream-200/20 px-3 py-1.5 text-xs font-semibold text-cream-100 transition hover:bg-cream-100/10"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              কল করুন
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-gold-300">
            দ্রুত লিংক
          </h3>
          <div className="gold-line mt-2 w-12" />
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-cream-200/75 transition hover:text-gold-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/admin"
                className="text-sm text-cream-200/50 transition hover:text-gold-300"
              >
                অ্যাডমিন প্যানেল
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-gold-300">
            গয়নার সংগ্রহ
          </h3>
          <div className="gold-line mt-2 w-12" />
          <ul className="mt-4 space-y-2.5">
            {categories.slice(0, 8).map((category) => (
              <li key={category.id}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="text-sm text-cream-200/75 transition hover:text-gold-300"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-gold-300">
            আমাদের ঠিকানা
          </h3>
          <div className="gold-line mt-2 w-12" />
          <ul className="mt-4 space-y-3 text-sm text-cream-200/75">
            <li className="flex items-start gap-2">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span>{settings.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <span>{settings.openingHours}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <a
                href={`tel:+${settings.whatsappNumber}`}
                className="transition hover:text-gold-300"
              >
                {formatPhoneDisplay(settings.whatsappNumber)}
              </a>
            </li>
          </ul>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Rajbalhat+Hooghly+West+Bengal"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gold-300 transition hover:text-gold-400"
          >
            Google Maps-এ দেখুন
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-gold-500/15">
        <div className="container-lux flex flex-col items-center justify-between gap-2 py-4 text-center text-[11px] text-cream-200/55 sm:flex-row sm:text-left">
          <p>
            © {toBengaliDigits(year)} {settings.storeName}. সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p>হলমার্ক সোনা • বিশ্বাসের ঐতিহ্য • রাজবলহাট, হুগলি</p>
        </div>
      </div>
    </footer>
  );
}
