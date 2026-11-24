import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";

import "./globals.css";
import { LocaleProvider } from "@/lib/i18n/client";
import { getLocale } from "@/lib/i18n/server";
import { getSiteUrl } from "@/lib/supabase/env";

// The locale cookie is read in this shared layout so <html lang> and every
// surface (storefront and admin) stay in sync on the very first server render.
export const instant = false;

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const notoSerif = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "অজয় কুমার সানা জুয়েলার্স | বিশ্বাসের গয়না, প্রজন্মের সঙ্গী",
    template: "%s | অজয় কুমার সানা জুয়েলার্স",
  },
  description:
    "রাজবলহাট, হুগলির বিশ্বস্ত সোনার গয়নার প্রতিষ্ঠান। হলমার্ক সোনার নেকলেস, বালা, কানের দুল, আংটি, চুড়ি ও মঙ্গলসূত্রের বিশাল সংগ্রহ। পুরাতন সোনা বদল, কাস্টম ডিজাইন, বুকিং ও EMI সুবিধা।",
  keywords: [
    "Ajay Kumar Sana Jewellers",
    "অজয় কুমার সানা জুয়েলার্স",
    "রাজবলহাট জুয়েলার্স",
    "হুগলি সোনার দোকান",
    "Bengali gold jewellery",
    "bridal jewellery Rajbalhat",
    "hallmark gold Hooghly",
    "সোনার গয়না",
    "বিয়ের গয়না",
  ],
  authors: [{ name: "Ajay Kumar Sana Jewellers" }],
  creator: "Ajay Kumar Sana Jewellers",
  category: "shopping",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "bn_IN",
    url: siteUrl,
    siteName: "অজয় কুমার সানা জুয়েলার্স",
    title: "অজয় কুমার সানা জুয়েলার্স | বিশ্বাসের গয়না, প্রজন্মের সঙ্গী",
    description:
      "রাজবলহাটের বিশ্বস্ত সোনার গয়নার প্রতিষ্ঠান। হলমার্ক সোনা, ঐতিহ্যবাহী ডিজাইন, পুরাতন সোনা বদল ও সহজ কিস্তির সুবিধা।",
    images: [
      {
        url: "/images/hero.webp",
        width: 1280,
        height: 720,
        alt: "অজয় কুমার সানা জুয়েলার্সের সোনার গয়না সংগ্রহ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "অজয় কুমার সানা জুয়েলার্স",
    description:
      "রাজবলহাটের বিশ্বস্ত সোনার গয়নার প্রতিষ্ঠান। বিশ্বাসের গয়না, প্রজন্মের সঙ্গী।",
    images: ["/images/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#4A0404",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale === "bn" ? "bn-IN" : "en-IN"}
      className={`${hind.variable} ${notoSerif.variable}`}
    >
      <body className="min-h-screen bg-cream-50 font-sans text-ink antialiased">
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
