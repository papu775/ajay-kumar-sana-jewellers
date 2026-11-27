import { toBengaliDigits } from "@/lib/utils";

export const LOCALES = ["bn", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "bn";
export const LOCALE_COOKIE = "aksj_locale";

export function isLocale(value: unknown): value is Locale {
  return value === "bn" || value === "en";
}

export function normalizeLocale(value: unknown): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

const bn = {
  "common.home": "হোম",
  "common.products": "গয়নার সংগ্রহ",
  "common.about": "আমাদের সম্পর্কে",
  "common.contact": "যোগাযোগ",
  "common.admin": "অ্যাডমিন",
  "common.viewAll": "সব দেখুন",
  "common.details": "বিস্তারিত",
  "common.code": "কোড",
  "common.category": "ক্যাটাগরি",
  "common.price": "মূল্য",
  "common.call": "কল করুন",
  "common.whatsapp": "WhatsApp",
  "common.search": "খুঁজুন",
  "common.clear": "মুছুন",
  "common.cancel": "বাতিল",
  "common.save": "সংরক্ষণ করুন",
  "common.saving": "সংরক্ষণ হচ্ছে...",
  "common.back": "ফিরে যান",
  "common.close": "বন্ধ করুন",
  "common.loading": "লোড হচ্ছে...",
  "common.featured": "বিশেষ",
  "common.outOfStock": "স্টকে নেই",
  "common.inStock": "স্টকে আছে",
  "common.contactForPrice": "মূল্য জানতে যোগাযোগ করুন",
  "common.notAvailable": "—",
  "common.edit": "সম্পাদনা",
  "common.delete": "মুছে ফেলুন",
  "common.add": "যোগ করুন",
  "common.preview": "প্রিভিউ",
  "common.copy": "কপি করুন",
  "common.copied": "কপি হয়েছে",
  "common.print": "প্রিন্ট করুন",
  "common.remove": "সরান",
  "common.yes": "হ্যাঁ",
  "common.no": "না",
  "common.all": "সব",
  "common.new": "নতুন",
  "common.email": "ইমেইল",
  "common.password": "পাসওয়ার্ড",
  "common.name": "নাম",
  "common.phone": "ফোন",
  "common.message": "বার্তা",
  "common.required": "আবশ্যক",
  "common.actions": "অ্যাকশন",
  "common.status": "অবস্থা",
  "common.date": "তারিখ",
  "common.order": "ক্রম",
  "common.slug": "স্লাগ",
  "common.image": "ছবি",
  "common.specification": "স্পেসিফিকেশন",
  "common.description": "বিবরণ",
  "common.priceNote": "মূল্য নোট",
  "common.weightSpec": "ওজন / স্পেসিফিকেশন",

  "nav.home": "হোম",
  "nav.collection": "গয়নার সংগ্রহ",
  "nav.bridal": "বিয়ের গয়না",
  "nav.puja": "পূজা কালেকশন",
  "nav.new": "নতুন সংগ্রহ",
  "nav.offer": "বিশেষ অফার",
  "nav.about": "আমাদের সম্পর্কে",
  "nav.faq": "সাধারণ প্রশ্ন",
  "nav.contact": "যোগাযোগ",
  "nav.jewelryTypes": "গয়নার ধরন",
  "nav.allJewelry": "সব গয়না",
  "nav.hallmark": "হলমার্ক সোনার নিশ্চয়তা",
  "nav.mainAria": "প্রধান নেভিগেশন",
  "nav.mobileAria": "মোবাইল নেভিগেশন",
  "nav.openMenu": "মেনু খুলুন",
  "nav.closeMenu": "মেনু বন্ধ করুন",
  "nav.adminPanel": "অ্যাডমিন প্যানেল",
  "nav.adminAria": "অ্যাডমিন",
  "nav.siteHomeAria": "হোমপেজ",

  "topbar.callAria": "ফোন করুন",
  "topbar.whatsapp": "WhatsApp",

  "footer.tagline": "বিশ্বাসের গয়না, প্রজন্মের সঙ্গী",
  "footer.about":
    "রাজবলহাটের বিশ্বস্ত সোনার গয়নার প্রতিষ্ঠান। হলমার্ক সোনা, ঐতিহ্যবাহী ডিজাইন ও আধুনিক কারিগরির সমন্বয়ে আপনার বিশেষ দিনকে আরও বিশেষ করে তুলি।",
  "footer.quickLinks": "দ্রুত লিংক",
  "footer.collection": "গয়নার সংগ্রহ",
  "footer.address": "আমাদের ঠিকানা",
  "footer.viewMaps": "Google Maps-এ দেখুন",
  "footer.rights": "সর্বস্বত্ব সংরক্ষিত।",
  "footer.note": "হলমার্ক সোনা • বিশ্বাসের ঐতিহ্য • রাজবলহাট, হুগলি",
  "footer.adminPanel": "অ্যাডমিন প্যানেল",

  "language.label": "ভাষা",
  "language.bengali": "বাংলা",
  "language.english": "English",
  "language.switchTo": "ভাষা পরিবর্তন করুন",

  "hero.location": "রাজবলহাট, হুগলি",
  "hero.years": "৩০+ বছরের বিশ্বাস",
  "hero.title1": "অজয় কুমার সানা",
  "hero.title2": "জুয়েলার্স",
  "hero.tagline": "বিশ্বাসের গয়না, প্রজন্মের সঙ্গী",
  "hero.description":
    "সোনার গয়নায় বিশ্বাস ও ঐতিহ্যের একমাত্র ঠিকানা। হলমার্ক সোনার নেকলেস, বালা, কানের দুল, আংটি ও বিয়ের গয়নার বিশাল সংগ্রহ।",
  "hero.viewCollection": "আমাদের সংগ্রহ দেখুন",
  "hero.contactWhatsApp": "WhatsApp-এ যোগাযোগ",
  "hero.highlights":
    "হলমার্ক সোনা • পুরাতন সোনা বদল • জিরো-পেমেন্ট WhatsApp ইনকোয়ারি • রাজবলহাট",
  "hero.imageAlt": "সোনার গয়না পরা বাঙালি নারী ও ঐতিহ্যবাহী গহনার সংগ্রহ",
  "hero.slide1.eyebrow": "বিয়ের বিশেষ গয়না",
  "hero.slide1.title1": "রাজকীয় ব্রাইডাল",
  "hero.slide1.title2": "কালেকশন",
  "hero.slide1.tagline": "বাঙালির ঐতিহ্য ও আভিজাত্যের সাজ",
  "hero.slide1.description":
    "বিয়ের শুভ দিনে অপরূপ সাজের জন্য নিখুঁত কারিগরির সোনার হার, সীতাহার, ঝুমকো ও বালার অপূর্ব ব্রাইডাল সেট।",
  "hero.slide1.cta": "ব্রাইডাল কালেকশন দেখুন",
  "hero.slide1.badge": "কাস্টম ডিজাইন সুবিধা • নিখুঁত হস্তশিল্প • জিরো-পেমেন্ট রিজার্ভেশন",
  "hero.slide2.eyebrow": "উৎসবের শুভ সূচনা",
  "hero.slide2.title1": "পূজা ও শুভ উৎসব",
  "hero.slide2.title2": "কালেকশন",
  "hero.slide2.tagline": "বিশুদ্ধ সোনার আলোয় প্রতিটি উৎসব হোক উজ্জ্বল",
  "hero.slide2.description":
    "দুর্গাপূজা, ধনতেরাস, বিবাহ ও পারিবারিক অনুষ্ঠানের জন্য বিশেষ নকশার হলমার্কযুক্ত সোনার গয়না।",
  "hero.slide2.cta": "পূজা কালেকশন দেখুন",
  "hero.slide2.badge": "পুরাতন সোনা বদল • সহজ কিস্তি • তাৎক্ষণিক WhatsApp পরামর্শ",
  "hero.prevSlide": "আগের স্লাইড",
  "hero.nextSlide": "পরের স্লাইড",
  "hero.slideAria": "স্লাইড {current} / {total}",

  "trust.aria": "আমাদের নিশ্চয়তা",
  "trust.purity.title": "বিশুদ্ধতার নিশ্চয়তা",
  "trust.purity.subtitle": "হলমার্ক সোনা",
  "trust.design.title": "আধুনিক ও ঐতিহ্যবাহী",
  "trust.design.subtitle": "ডিজাইন",
  "trust.exchange.title": "পুরাতন সোনা",
  "trust.exchange.subtitle": "বদলের সুবিধা",
  "trust.emi.title": "সহজ কিস্তিতে কেনার সুবিধা",
  "trust.emi.subtitle": "(EMI)",
  "trust.delivery.title": "নিরাপদ ডেলিভারি",
  "trust.delivery.subtitle": "(নির্দিষ্ট এলাকায়)",

  "services.title": "আমাদের বিশেষ সুবিধা",
  "services.subtitle":
    "গয়না কেনার অভিজ্ঞতাকে সহজ, স্বচ্ছ ও আনন্দদায়ক করতে আমরা আছি আপনার পাশে।",
  "services.exchange.title": "পুরাতন সোনা বদল",
  "services.exchange.description": "পুরোনো গয়না দিয়ে নতুন গয়না নিন",
  "services.custom.title": "কাস্টম ডিজাইন",
  "services.custom.description": "আপনার পছন্দমতো গয়না তৈরি",
  "services.booking.title": "জিরো-পেমেন্ট বুকিং ও ইনকোয়ারি",
  "services.booking.description":
    "কোনো অগ্রিম পেমেন্ট ছাড়াই WhatsApp-এ গয়নার দর ও ডিজাইন জেনে বুক করুন",
  "services.emi.title": "EMI সুবিধা",
  "services.emi.description": "সহজ কিস্তিতে গয়না কেনার সুযোগ",

  "stats.customers.value": "১০,০০০+",
  "stats.customers.label": "সুখী গ্রাহক",
  "stats.years.value": "৩০+ বছর",
  "stats.years.label": "বিশ্বাসের ঐতিহ্য",
  "stats.designs.value": "৫,০০০+",
  "stats.designs.label": "ডিজাইনের সংগ্রহ",
  "stats.offers.value": "নিয়মিত",
  "stats.offers.label": "বিশেষ অফার",

  "categoryGrid.title": "আমাদের গয়নার সংগ্রহ",
  "categoryGrid.subtitle":
    "ঐতিহ্য ও আধুনিকতার মেলবন্ধনে প্রতিটি গয়না তৈরি হয় যত্নে ও ভালোবাসায়।",
  "categoryGrid.empty": "নতুন সংগ্রহ শীঘ্রই আসছে। অনুগ্রহ করে কিছুক্ষণ পরে দেখুন।",
  "categoryGrid.viewAll": "সম্পূর্ণ সংগ্রহ দেখুন",

  "collections.badge": "বিশেষ সংগ্রহ",
  "collections.bridal.title": "বিয়ের গয়না সংগ্রহ",
  "collections.bridal.description": "আপনার বিশেষ দিনের জন্য বিশেষ গয়না",
  "collections.bridal.cta": "এখনই দেখুন",
  "collections.puja.title": "পূজা কালেকশন",
  "collections.puja.description": "দুর্গাপূজার জন্য বিশেষ ডিজাইন",
  "collections.puja.cta": "সংগ্রহ দেখুন",

  "aboutSection.title": "আমাদের সম্পর্কে",
  "aboutSection.years": "৩০+",
  "aboutSection.yearsLabel": "বছরের বিশ্বাস",
  "aboutSection.location": "রাজবলহাট, হুগলি",
  "aboutSection.p1":
    "রাজবলহাটের বিশ্বস্ত ও সুপরিচিত সোনার গয়নার প্রতিষ্ঠান। দীর্ঘ তিন দশকেরও বেশি সময় ধরে আমরা আমাদের গ্রাহকদের জন্য নিয়ে আসছি বিশুদ্ধ সোনা, আধুনিক ডিজাইন এবং নিখুঁত কারিগরির সমন্বয়ে অনন্য গয়না সংগ্রহ।",
  "aboutSection.p2":
    "বিয়ের গয়না থেকে পূজার গয়না, প্রতিদিনের ব্যবহারের অলংকার থেকে বিশেষ উপহার—প্রতিটি প্রয়োজনে আমাদের কাছে পাবেন যত্নে নির্বাচিত ডিজাইন। পুরাতন সোনা বদল, কাস্টম ডিজাইন এবং সহজ কিস্তির সুবিধাও রয়েছে।",
  "aboutSection.badges.purity.title": "বিশুদ্ধ সোনা ও হলমার্ক",
  "aboutSection.badges.purity.description": "প্রতিটি গয়নায় বিশুদ্ধতার নিশ্চয়তা",
  "aboutSection.badges.craft.title": "অভিজ্ঞ কারিগর",
  "aboutSection.badges.craft.description": "দক্ষ কারিগরদের হাতে তৈরি ডিজাইন",
  "aboutSection.badges.service.title": "বিশ্বস্ত গ্রাহক সেবা",
  "aboutSection.badges.service.description": "৩০+ বছরের আস্থা ও সম্পর্ক",
  "aboutSection.badges.local.title": "রাজবলহাটের পরিচিত নাম",
  "aboutSection.badges.local.description": "আপনার এলাকার বিশ্বস্ত জুয়েলার্স",
  "aboutSection.learnMore": "বিস্তারিত জানুন",
  "aboutSection.imageAlt": "অজয় কুমার সানা জুয়েলার্সের দোকান",

  "daily.newFilter": "নতুন ফিল্টার",
  "daily.title": "হালকা ওজন",
  "daily.description":
    "প্রতিদিনের সাজ, অফিস বা উপহারের জন্য আরামদায়ক ও সূক্ষ্ম ডিজাইনের সোনার গয়না।",
  "daily.point1": "সাধারণত ১৮ গ্রাম পর্যন্ত হালকা ডিজাইন",
  "daily.point2": "অফিস, দৈনন্দিন ও উপহারের জন্য উপযুক্ত",
  "daily.point3": "সোনার দাম ও মজুরি দোকানে জেনে নিন",
  "daily.cta": "হালকা গয়না দেখুন",
  "daily.available": "{count}টি হালকা ওজনের গয়না এখন উপলব্ধ",
  "daily.sectionTitle": "প্রতিদিনের হালকা গয়না",
  "daily.sectionSubtitle":
    "সহজে পরার জন্য বাছাই করা হালকা ডিজাইন—এক নজরে দেখে নিন।",
  "daily.viewAll": "সব দেখুন",
  "daily.empty": "হালকা ওজনের নতুন গয়না শীঘ্রই যোগ করা হবে।",

  "offer.badge": "বিশেষ অফার",
  "offer.fallback": "নতুন সংগ্রহে বিশেষ ছাড় ও পুরাতন সোনা বদলের সুবিধা",
  "offer.subtitle": "বিস্তারিত জানতে আজই আমাদের সাথে যোগাযোগ করুন।",
  "offer.cta": "নতুন সংগ্রহ দেখুন",

  "homeShowcase.featured.title": "বিশেষভাবে নির্বাচিত গয়না",
  "homeShowcase.featured.subtitle":
    "আমাদের সংগ্রহ থেকে বাছাই করা কিছু বিশেষ ডিজাইন, যা আপনার পছন্দের তালিকায় যোগ করতে পারেন।",
  "homeShowcase.featured.cta": "সব বিশেষ গয়না",
  "homeShowcase.new.title": "নতুন সংগ্রহ",
  "homeShowcase.new.subtitle":
    "সদ্য আসা নতুন ডিজাইনের গয়না দেখে নিন—প্রতিটি গয়না যত্নে তৈরি ও হলমার্কযুক্ত।",
  "homeShowcase.new.cta": "সব নতুন গয়না",
  "homeShowcase.empty": "এই বিভাগে নতুন গয়না শীঘ্রই যোগ করা হবে।",

  "products.breadcrumbHome": "হোম",
  "products.breadcrumbCurrent": "গয়নার সংগ্রহ",
  "products.eyebrow": "Ajay Kumar Sana Jewellers",
  "products.title": "আমাদের গয়নার সংগ্রহ",
  "products.description":
    "হলমার্ক সোনার ঐতিহ্যবাহী ও আধুনিক ডিজাইনের সম্পূর্ণ সংগ্রহ। ক্যাটাগরি, নাম বা কোড দিয়ে আপনার পছন্দের গয়না খুঁজে নিন।",
  "products.all": "সব গয়না",
  "products.featured": "বিশেষ গয়না",
  "products.daily": "হালকা ওজন",
  "products.dailyInfo":
    "প্রতিদিনের ব্যবহার, অফিস বা উপহারের জন্য বাছাই করা হালকা ওজনের গয়না—সাধারণত ১৮ গ্রাম পর্যন্ত। হালকা নকশার সেট ও ছোট গয়নাও এখানে পাবেন।",
  "products.categoryCount": "{count}টি ক্যাটাগরি • গয়নার ধরন অনুযায়ী ফিল্টার করুন",
  "products.categoryFilterHint": "গয়নার ধরন অনুযায়ী ফিল্টার করুন",
  "products.sortLabel": "সাজান:",
  "products.sortNew": "নতুন আগে",
  "products.sortFeatured": "বিশেষ গয়না আগে",
  "products.sortAria": "গয়না সাজান",
  "products.resultCount": "{count}টি গয়না পাওয়া গেছে",
  "products.resultCountDaily": "{count}টি হালকা ওজনের গয়না পাওয়া গেছে",
  "products.searchChip": "খোঁজ: “{query}”",
  "products.featuredChip": "বিশেষ গয়না",
  "products.dailyChip": "হালকা ওজন",
  "products.clearFilters": "ফিল্টার মুছুন",
  "products.emptyTitle": "কোনো গয়না পাওয়া যায়নি",
  "products.emptyDescription":
    "আপনার খোঁজা নাম, কোড বা ক্যাটাগরিতে কোনো গয়না নেই। অন্য কিছু দিয়ে খুঁজুন অথবা সম্পূর্ণ সংগ্রহ দেখুন।",
  "products.emptyDailyTitle": "এই ফিল্টারে হালকা ওজনের গয়না পাওয়া যায়নি",
  "products.emptyDailyNarrow":
    "নির্বাচিত ক্যাটাগরি বা খোঁজে এখন হালকা ওজনের গয়না নেই। সব হালকা গয়না দেখুন অথবা সম্পূর্ণ সংগ্রহ ঘুরে দেখুন।",
  "products.emptyDailyNone":
    "এখন হালকা ওজনের কোনো গয়না স্টকে নেই। নতুন হালকা ডিজাইন শীঘ্রই যোগ হবে—বিস্তারিত জানতে দোকানে যোগাযোগ করুন।",
  "products.showAllDaily": "সব হালকা গয়না দেখুন",
  "products.showAll": "সম্পূর্ণ সংগ্রহ দেখুন",
  "products.phoneticPrefix": "Banglish খোঁজ",
  "products.phoneticHint": "“{query}” → “{bengali}”",
  "products.phoneticAction": "“{bengali}” দিয়ে খুঁজুন",
  "products.searchAria": "গয়না খুঁজুন",

  "product.notFoundTitle": "গয়না পাওয়া যায়নি",
  "product.breadcrumbHome": "হোম",
  "product.breadcrumbProducts": "গয়নার সংগ্রহ",
  "product.featuredCollection": "বিশেষ সংগ্রহ",
  "product.inStock": "স্টকে আছে",
  "product.outOfStock": "স্টকে নেই",
  "product.codeLabel": "প্রোডাক্ট কোড:",
  "product.priceLabel": "মূল্য",
  "product.priceNote": "মূল্য সোনার হার ও ওজনের ভিত্তিতে পরিবর্তিত হতে পারে।",
  "product.contactForPrice": "মূল্য জানতে আমাদের সাথে যোগাযোগ করুন",
  "product.specLabel": "স্পেসিফিকেশন",
  "product.descriptionTitle": "গয়নার বিবরণ",
  "product.bookWhatsApp": "WhatsApp-এ বুক করুন",
  "product.call": "কল করুন",
  "product.addShortlist": "পছন্দের তালিকায় যোগ করুন",
  "product.addedShortlist": "তালিকায় আছে",
  "product.guarantees.hallmark": "হলমার্ক সোনা",
  "product.guarantees.exchange": "পুরাতন সোনা বদল",
  "product.guarantees.emi": "সহজ কিস্তি",
  "product.guarantees.delivery": "নিরাপদ ডেলিভারি",
  "product.disclaimer":
    "* কোনো অনলাইন পেমেন্ট নেই। বুকিং ও মূল্য নিশ্চিত করতে WhatsApp বা ফোনে যোগাযোগ করুন।",
  "product.zeroPaymentTitle": "জিরো-পেমেন্ট WhatsApp ইনকোয়ারি ও বুকিং",
  "product.zeroPaymentDesc":
    "ওয়েবসাইটে কোনো অগ্রিম অনলাইন পেমেন্টের প্রয়োজন নেই। WhatsApp-এ সরাসরি বর্তমান সোনার দর, ওজন ও মেকিং চার্জ জেনে নিন বা রাজবলহাট শোরুমে এসে দেখার জন্য বুক করুন।",
  "product.relatedBadge": "একই সংগ্রহ থেকে",
  "product.relatedTitle": "আরও গয়না দেখুন",
  "product.viewAll": "সব দেখুন",
  "product.zoomBadge": "বড় করে দেখুন",
  "product.galleryHint":
    "ছবির উপর মাউস রাখলে জুম হবে • ক্লিক করলে বড় ছবি দেখতে পাবেন",
  "product.galleryThumbsAria": "গয়নার অন্যান্য ছবি",
  "product.galleryThumbAria":
    "ছবি {current} / {total} দেখুন",
  "product.lightboxClose": "বড় ছবি বন্ধ করুন",
  "product.invalid": "গয়নার আইডি সঠিক নয়",

  "shortlist.openAria": "বুকিং লিস্ট",
  "shortlist.bookingList": "বুকিং লিস্ট",
  "shortlist.bookingListAria": "বুকিং লিস্ট ({count}টি গয়না)",
  "shortlist.title": "বুকিং লিস্ট",
  "shortlist.eyebrow": "আপনার পছন্দ",
  "shortlist.selected": "{count}টি গয়না নির্বাচিত",
  "shortlist.noneSelected": "এখনো কোনো গয়না নির্বাচন করা হয়নি",
  "shortlist.emptyTitle": "আপনার পছন্দের তালিকা খালি",
  "shortlist.emptyDescription":
    "গয়নার পাশে হার্ট আইকনে ক্লিক করে পছন্দের গয়না যোগ করুন। তারপর একসাথে WhatsApp-এ বুকিংয়ের অনুরোধ পাঠাতে পারবেন।",
  "shortlist.browse": "গয়নার সংগ্রহ দেখুন",
  "shortlist.removeAria": "{name} তালিকা থেকে সরান",
  "shortlist.removeAllConfirm": "আপনি কি বুকিং লিস্টের সব গয়না সরাতে চান?",
  "shortlist.removeAll": "সব গয়না সরান",
  "shortlist.noPayment":
    "কোনো অনলাইন পেমেন্ট নেই। আপনার নির্বাচিত গয়নার তালিকা WhatsApp-এ পাঠিয়ে বুকিংয়ের অনুরোধ করুন।",
  "shortlist.sendWhatsApp": "WhatsApp-এ বুকিং অনুরোধ পাঠান",
  "shortlist.more": "আরও গয়না দেখুন",
  "shortlist.close": "বুকিং লিস্ট বন্ধ করুন",
  "shortlist.saved": "তালিকায় আছে",
  "shortlist.addFull": "পছন্দের তালিকায় যোগ করুন",
  "shortlist.addAria": "{name} পছন্দের তালিকায় যোগ করুন",
  "shortlist.removeSavedAria": "{name} পছন্দের তালিকা থেকে সরান",
  "shortlist.countAria": "{label} ({count}টি গয়না)",
  "shortlist.favorite": "পছন্দের তালিকা",

  "search.placeholder": "গয়না, ডিজাইন বা কোড খুঁজুন...",
  "search.aria": "গয়না খুঁজুন",
  "search.clear": "সার্চ মুছুন",
  "search.submit": "খুঁজুন",
  "search.loading": "খোঁজা হচ্ছে...",
  "search.noResults": "কোনো গয়না পাওয়া যায়নি। অন্য নাম বা কোড দিয়ে খুঁজুন।",
  "search.viewAll": "সব ফলাফল দেখুন",
  "search.resultsAria": "সার্চ ফলাফল",
  "search.phoneticTry": "বাংলায় খুঁজুন: “{bengali}”",
  "search.banglishHint": "bala, angti, sonar har—Banglish-এও খুঁজতে পারেন",

  "inquiry.title": "সরাসরি WhatsApp-এ জিজ্ঞাসা করুন",
  "inquiry.description":
    "ফর্মটি পূরণ করে পাঠালে আপনার বার্তা WhatsApp-এ খুলবে। কোনো অনলাইন পেমেন্ট বা অ্যাকাউন্ট খোলার প্রয়োজন নেই।",
  "inquiry.name": "আপনার নাম",
  "inquiry.namePlaceholder": "যেমন: সুমিতা দাস",
  "inquiry.phone": "ফোন নম্বর",
  "inquiry.phonePlaceholder": "যেমন: 9876543210",
  "inquiry.message": "আপনার প্রশ্ন বা বার্তা",
  "inquiry.messagePlaceholder": "যেমন: বিয়ের সোনার নেকলেস সম্পর্কে জানতে চাই।",
  "inquiry.send": "WhatsApp-এ বার্তা পাঠান",
  "inquiry.sent":
    "WhatsApp খোলা হয়েছে। বার্তাটি পাঠাতে সেখানে “Send” চাপুন। যদি না খোলে, সরাসরি নিচের WhatsApp বাটনে ক্লিক করুন।",

  "contactPage.eyebrow": "আমরা আছি আপনার পাশে",
  "contactPage.title": "যোগাযোগ",
  "contactPage.description":
    "গয়না সম্পর্কে কোনো প্রশ্ন, বুকিং বা কাস্টম ডিজাইনের জন্য আমাদের সাথে সরাসরি যোগাযোগ করুন।",
  "contactPage.addressTitle": "দোকানের ঠিকানা",
  "contactPage.hoursTitle": "খোলার সময়",
  "contactPage.phoneTitle": "ফোন ও WhatsApp",
  "contactPage.hoursNote":
    "বিশেষ অনুষ্ঠানে সময় পরিবর্তিত হতে পারে। আগে ফোন করে নিশ্চিত হয়ে নিন।",
  "contactPage.whatsappMessage": "WhatsApp-এ মেসেজ করুন",
  "contactPage.bookingTitle": "জিরো-পেমেন্ট WhatsApp ইনকোয়ারি ও বুকিং",
  "contactPage.bookingDescription":
    "কোনো অনলাইন পেমেন্ট ছাড়াই আপনার পছন্দের গয়নার বিশদ তথ্য জানুন এবং সরাসরি রাজবলহাট দোকানে এসে দেখার জন্য আগে থেকে সময় নির্ধারণ করুন। পুরাতন সোনা বদল ও কাস্টম ডিজাইনের জন্যও যোগাযোগ করতে পারেন।",
  "contactPage.browse": "গয়নার সংগ্রহ দেখুন",
  "contactPage.mapTitle": "মানচিত্রে আমাদের অবস্থান",
  "contactPage.openMap": "বড় ম্যাপে খুলুন",
  "contactPage.iframeTitle": "রাজবলহাট, হুগলি — অজয় কুমার সানা জুয়েলার্সের অবস্থান",
  "contactPage.sectionTitle": "আমাদের ঠিকানা ও সময়",
  "contactPage.viewMaps": "Google Maps-এ দেখুন",

  "aboutPage.eyebrow": "আমাদের পরিচয়",
  "aboutPage.title": "আমাদের সম্পর্কে",
  "aboutPage.description":
    "বিশ্বাস, ঐতিহ্য ও কারিগরির এক অনন্য মেলবন্ধন—রাজবলহাটের বুকে তিন দশকেরও বেশি সময় ধরে আপনার পাশে।",
  "aboutPage.years": "৩০+",
  "aboutPage.yearsLabel": "বছরের ঐতিহ্য",
  "aboutPage.heading": "বিশ্বাসের গয়না, প্রজন্মের সঙ্গী",
  "aboutPage.p1":
    "শুধু একটি গয়নার দোকান নয়—এটি রাজবলহাটের বহু পরিবারের বিশেষ মুহূর্তের সঙ্গী। বিয়ে, অন্নপ্রাশন, পূজা বা উপহার—প্রতিটি অনুষ্ঠানে আমাদের গয়না জড়িয়ে আছে ভালোবাসার স্মৃতিতে।",
  "aboutPage.p2":
    "আমরা বিশ্বাস করি, গয়না কেনা মানে শুধু সোনা কেনা নয়; এটি একটি আবেগ, একটি সম্পর্ক এবং প্রজন্ম থেকে প্রজন্মে হস্তান্তরিত ঐতিহ্য। তাই প্রতিটি গ্রাহককে পরিবারের সদস্যের মতো যত্ন দিই।",
  "aboutPage.p3":
    "হলমার্ক সোনা, স্বচ্ছ মূল্য, দক্ষ কারিগরি এবং আন্তরিক সেবা—এই চারটি স্তম্ভের উপর দাঁড়িয়ে আমাদের পথচলা।",
  "aboutPage.customers": "সুখী গ্রাহক",
  "aboutPage.designs": "ডিজাইনের সংগ্রহ",
  "aboutPage.contact": "যোগাযোগ করুন",
  "aboutPage.valuesTitle": "আমাদের মূল্যবোধ",
  "aboutPage.valuesSubtitle":
    "প্রতিটি গয়না তৈরি হয় যত্নে, প্রতিটি সম্পর্ক গড়ে ওঠে বিশ্বাসে।",
  "aboutPage.value.purity.title": "বিশুদ্ধতা",
  "aboutPage.value.purity.description":
    "প্রতিটি গয়না হলমার্ক যাচাইকৃত সোনা দিয়ে তৈরি। গ্রাহকের আস্থাই আমাদের সবচেয়ে বড় সম্পদ।",
  "aboutPage.value.craft.title": "কারিগরি",
  "aboutPage.value.craft.description":
    "দক্ষ কারিগরদের নিখুঁত হাতের কাজে ফুটে ওঠে বাংলার ঐতিহ্যবাহী নকশা ও আধুনিক ডিজাইন।",
  "aboutPage.value.heritage.title": "ঐতিহ্য",
  "aboutPage.value.heritage.description":
    "তিন দশকেরও বেশি সময় ধরে রাজবলহাটের পরিবারগুলো তাদের বিশেষ দিনে আমাদের উপর আস্থা রাখছে।",
  "aboutPage.value.service.title": "সেবা",
  "aboutPage.value.service.description":
    "পুরাতন সোনা বদল, কাস্টম ডিজাইন, বুকিং ও সহজ কিস্তির সুবিধা—সবই এক ছাদের নিচে।",
  "aboutPage.journeyTitle": "আমাদের পথচলা",
  "aboutPage.journeySubtitle":
    "তিন দশকের যাত্রায় বিশ্বাস, পরিশ্রম ও ভালোবাসার গল্প।",
  "aboutPage.journey.start.year": "শুরু",
  "aboutPage.journey.start.title": "রাজবলহাটে যাত্রা",
  "aboutPage.journey.start.description":
    "ছোট পরিসরে শুরু হয়েছিল আমাদের যাত্রা। স্থানীয় পরিবারগুলোর বিশ্বাস ও ভালোবাসায় পথচলা এগিয়ে চলে।",
  "aboutPage.journey.grow.year": "বিস্তার",
  "aboutPage.journey.grow.title": "নতুন ডিজাইনের সংগ্রহ",
  "aboutPage.journey.grow.description":
    "ঐতিহ্যবাহী বাংলার গয়নার পাশাপাশি আধুনিক ডিজাইন যুক্ত করে সংগ্রহকে আরও সমৃদ্ধ করা হয়।",
  "aboutPage.journey.today.year": "আজ",
  "aboutPage.journey.today.title": "প্রজন্মের বিশ্বাস",
  "aboutPage.journey.today.description":
    "১০,০০০+ সুখী গ্রাহক, ৫,০০০+ ডিজাইন এবং তিন দশকের আস্থা নিয়ে আমরা আপনাদের পাশে আছি।",
  "aboutPage.ctaTitle": "আপনার বিশেষ দিনটি আমাদের দায়িত্ব",
  "aboutPage.ctaDescription":
    "বিয়ের গয়না, পূজার গয়না বা কাস্টম ডিজাইন—আপনার পছন্দের গয়না নিয়ে আমাদের সাথে কথা বলুন। আমরা আপনাকে সেরা পরামর্শ দিতে প্রস্তুত।",
  "aboutPage.talkWhatsApp": "WhatsApp-এ কথা বলুন",
  "aboutPage.viewCollection": "সংগ্রহ দেখুন",
  "aboutPage.imageAlt": "অজয় কুমার সানা জুয়েলার্সের দোকানের ভেতরের দৃশ্য",

  "cmsPage.eyebrow": "তথ্য",
  "cmsPage.lastUpdated": "সর্বশেষ আপডেট:",
  "cmsPage.notFoundTitle": "পেজটি পাওয়া যায়নি",
  "cmsPage.notFoundDescription":
    "এই ঠিকানায় কোনো প্রকাশিত পেজ নেই। হয়তো পেজটি সরানো হয়েছে বা লিংকটি ভুল।",
  "cmsPage.backHome": "হোমপেজে ফিরুন",
  "cmsPage.browseCollection": "গয়নার সংগ্রহ দেখুন",
  "cmsPage.contactCtaTitle": "আরও কিছু জানতে চান?",
  "cmsPage.contactCtaDescription":
    "যেকোনো প্রশ্ন, বুকিং বা পরামর্শের জন্য আমাদের সাথে যোগাযোগ করুন।",
  "cmsPage.contact": "যোগাযোগ করুন",
  "cmsPage.readTime": "{count} মিনিটে পড়া যায়",
  "cmsPage.moreInfo": "আরও তথ্য",
  "cmsPage.moreInfoDescription":
    "এই ওয়েবসাইটের অন্যান্য নীতিমালা ও প্রয়োজনীয় তথ্য",
  "cmsPage.helpEyebrow": "সহায়তা",
  "cmsPage.information": "তথ্য",

  "faqPage.eyebrow": "সহায়তা",
  "faqPage.title": "সাধারণ প্রশ্ন ও উত্তর",
  "faqPage.subtitle":
    "গয়না, বুকিং, মূল্য ও পুরাতন সোনা বদল নিয়ে গ্রাহকদের সবচেয়ে সাধারণ প্রশ্নের উত্তর এক জায়গায়।",
  "faqPage.searchPlaceholder": "প্রশ্ন খুঁজুন...",
  "faqPage.searchAria": "প্রশ্নে খুঁজুন",
  "faqPage.count": "{count}টি প্রশ্ন",
  "faqPage.noResultsTitle": "এই প্রশ্নের উত্তর পাওয়া যায়নি",
  "faqPage.noResultsDescription":
    "অন্য শব্দ দিয়ে খুঁজুন অথবা সরাসরি আমাদের সাথে যোগাযোগ করুন।",
  "faqPage.clearSearch": "সার্চ মুছুন",
  "faqPage.showAnswer": "উত্তর দেখুন",
  "faqPage.hideAnswer": "উত্তর লুকান",
  "faqPage.stillTitle": "উত্তর পাননি?",
  "faqPage.stillDescription":
    "ফোন করুন বা WhatsApp-এ মেসেজ করুন—আমরা দ্রুত উত্তর দেওয়ার চেষ্টা করব।",
  "faqPage.call": "কল করুন",
  "faqPage.whatsapp": "WhatsApp করুন",
  "faqPage.browse": "গয়নার সংগ্রহ দেখুন",
  "faqPage.moreInfo": "আরও তথ্য",
  "faqPage.moreInfoDescription":
    "নীতিমালা ও অন্যান্য প্রয়োজনীয় তথ্য পড়ুন।",
  "faqPage.helpEyebrow": "ব্যক্তিগত সহায়তা",
  "faqPage.lastUpdated": "সর্বশেষ আপডেট:",
  "faqPage.emptyTitle": "শীঘ্রই প্রশ্ন যোগ করা হবে",
  "faqPage.emptyDescription":
    "এই মুহূর্তে কোনো প্রকাশিত প্রশ্ন নেই। যোগাযোগের জন্য আমরা সবসময় প্রস্তুত।",

  "qr.pageTitle": "দোকানের QR কোড",
  "qr.pageDescription":
    "অজয় কুমার সানা জুয়েলার্সের ওয়েবসাইটের QR কোড—দোকানের কাউন্টারে স্ক্যান করে সম্পূর্ণ গয়নার সংগ্রহ দেখুন।",
  "qr.scan": "স্ক্যান করুন",
  "qr.collection": "আমাদের সম্পূর্ণ সংগ্রহ দেখুন",
  "qr.scanHint": "মোবাইল ক্যামেরা দিয়ে QR কোড স্ক্যান করুন",
  "qr.copy": "লিঙ্ক কপি করুন",
  "qr.copied": "লিঙ্ক কপি হয়েছে",
  "qr.print": "প্রিন্ট করুন",
  "qr.printHint": "প্রিন্ট করে দোকানের কাউন্টারে স্ট্যান্ড হিসেবে রাখুন।",
  "qr.howTitle": "কীভাবে ব্যবহার করবেন",
  "qr.how":
    "“প্রিন্ট করুন” চাপুন, তারপর A4 কাগজে প্রিন্ট করে দোকানের কাউন্টারে স্ট্যান্ড হিসেবে রাখুন। QR কোডটি ওয়েবসাইটের লাইভ ঠিকানা থেকেই তৈরি হয়।",
  "qr.back": "ওয়েবসাইটে ফিরুন",
  "qr.storeSince": "Since Rajbalhat",
  "qr.tagline": "বিশ্বাসের গয়না, প্রজন্মের সঙ্গী",
  "qr.noJs":
    "QR ছবিটি দেখতে ব্রাউজারে JavaScript চালু করুন, অথবা সরাসরি {url} লিখুন।",
  "qr.aria": "দোকানের QR কোড",

  "notFound.badge": "৪০৪ • পাতা পাওয়া যায়নি",
  "notFound.title": "এই পাতা খুঁজে পাওয়া যায়নি",
  "notFound.description":
    "আপনি যে গয়না বা পাতা খুঁজছেন সেটি সরানো হয়েছে অথবা লিংকটি ভুল। অনুগ্রহ করে হোমপেজে ফিরে যান বা আমাদের সংগ্রহ দেখুন।",
  "notFound.home": "হোমপেজে ফিরুন",
  "notFound.products": "গয়নার সংগ্রহ",
  "notFound.help": "সহায়তা প্রয়োজন? যোগাযোগ করুন",

  "error.badge": "সাময়িক সমস্যা",
  "error.title": "কিছু একটা ভুল হয়েছে",
  "error.description":
    "পেজটি লোড করতে সমস্যা হচ্ছে। অনুগ্রহ করে আবার চেষ্টা করুন। সমস্যা থেকে গেলে WhatsApp-এ আমাদের জানান।",
  "error.retry": "আবার চেষ্টা করুন",

  "filters.all": "সব গয়না",
  "filters.featured": "বিশেষ গয়না",
  "filters.daily": "হালকা ওজন",
  "filters.categoryCount":
    "{count}টি ক্যাটাগরি • গয়নার ধরন অনুযায়ী ফিল্টার করুন",
  "filters.filterHint": "গয়নার ধরন অনুযায়ী ফিল্টার করুন",
  "filters.sortLabel": "সাজান:",
  "filters.sortNew": "নতুন আগে",
  "filters.sortFeatured": "বিশেষ গয়না আগে",
  "filters.sortAria": "গয়না সাজান",

  "admin.panel": "অ্যাডমিন প্যানেল",
  "admin.navAria": "অ্যাডমিন নেভিগেশন",
  "admin.viewSite": "ওয়েবসাইট দেখুন",
  "admin.qr": "দোকানের QR কোড",
  "admin.loggedIn": "লগইন করা আছে",
  "admin.logout": "লগআউট",
  "admin.menuOpen": "অ্যাডমিন মেনু খুলুন",
  "admin.menuClose": "অ্যাডমিন মেনু বন্ধ করুন",
  "admin.eyebrow": "অ্যাডমিন",

  "adminLogin.title": "অ্যাডমিন লগইন",
  "adminLogin.description":
    "স্টোর পরিচালনা করতে আপনার Supabase অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।",
  "adminLogin.email": "ইমেইল ঠিকানা",
  "adminLogin.password": "পাসওয়ার্ড",
  "adminLogin.showPassword": "পাসওয়ার্ড দেখুন",
  "adminLogin.hidePassword": "পাসওয়ার্ড লুকান",
  "adminLogin.submit": "অ্যাডমিন প্যানেলে লগইন করুন",
  "adminLogin.invalid": "ইমেইল বা পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।",
  "adminLogin.failed": "লগইন করা যায়নি। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
  "adminLogin.forgot":
    "পাসওয়ার্ড ভুলে গেছেন? Supabase ড্যাশবোর্ড থেকে রিসেট করুন।",
  "adminLogin.backToSite": "সাইটে ফিরুন",
  "adminLogin.website": "ওয়েবসাইটে ফিরে যান",
  "adminLogin.storeManagement": "স্টোর ম্যানেজমেন্ট",
  "adminLogin.heroTitle": "আপনার গয়নার সংগ্রহ, আপনার নিয়ন্ত্রণে",
  "adminLogin.heroDescription":
    "পণ্য যোগ করুন, ছবি আপলোড করুন, স্টক আপডেট করুন এবং দোকানের তথ্য পরিচালনা করুন—সব এক জায়গা থেকে।",
  "adminLogin.featureProducts": "সহজ প্রোডাক্ট ম্যানেজমেন্ট",
  "adminLogin.featureImages": "স্বয়ংক্রিয় ছবি অপ্টিমাইজেশন",
  "adminLogin.featureAuth": "সুরক্ষিত Supabase অথেন্টিকেশন",

  "adminProducts.title": "পণ্য ব্যবস্থাপনা",
  "adminProducts.subtitle":
    "{products}টি পণ্য • {categories}টি ক্যাটাগরি • {unavailable}টি স্টক আউট",
  "adminProducts.add": "নতুন পণ্য যোগ করুন",
  "adminProducts.saved": "পণ্যটি সফলভাবে সংরক্ষণ করা হয়েছে।",
  "adminProducts.searchPlaceholder": "নাম বা কোড দিয়ে খুঁজুন...",
  "adminProducts.searchAria": "পণ্য খুঁজুন",
  "adminProducts.search": "খুঁজুন",
  "adminProducts.clear": "মুছুন",
  "adminProducts.noCategories": "এখনো কোনো ক্যাটাগরি নেই।",
  "adminProducts.addCategory": "ক্যাটাগরি যোগ করুন",
  "adminProducts.noCategoriesSuffix":
    "নতুন পণ্য যোগ করার আগে ক্যাটাগরি তৈরি করুন।",
  "adminProducts.emptySearchTitle": "কোনো পণ্য পাওয়া যায়নি",
  "adminProducts.emptyTitle": "এখনো কোনো পণ্য যোগ করা হয়নি",
  "adminProducts.emptySearchDescription":
    "আপনার খোঁজা নাম বা কোডে কোনো পণ্য নেই। অন্য কিছু দিয়ে খুঁজুন।",
  "adminProducts.emptyDescription":
    "প্রথম পণ্য যোগ করে আপনার অনলাইন সংগ্রহ শুরু করুন।",
  "adminProducts.showAll": "সব পণ্য দেখুন",
  "adminProducts.tableProduct": "পণ্য",
  "adminProducts.tableCategory": "ক্যাটাগরি",
  "adminProducts.tablePrice": "মূল্য",
  "adminProducts.tableStock": "স্টক",
  "adminProducts.tableAdded": "যোগ করা হয়েছে",
  "adminProducts.tableActions": "অ্যাকশন",
  "adminProducts.featuredAria": "বিশেষ",
  "adminProducts.editAria": "{name} সম্পাদনা করুন",
  "adminProducts.editTitle": "সম্পাদনা",
  "adminProducts.priceMissing": "মূল্য উল্লেখ নেই",

  "productForm.back": "পণ্যের তালিকায় ফিরুন",
  "productForm.createTitle": "নতুন পণ্য যোগ করুন",
  "productForm.editTitle": "পণ্য সম্পাদনা করুন",
  "productForm.description":
    "বাংলায় গয়নার তথ্য দিন। ছবি স্বয়ংক্রিয়ভাবে অপ্টিমাইজ হবে।",
  "productForm.cancel": "বাতিল",
  "productForm.save": "সংরক্ষণ করুন",
  "productForm.uploading": "ছবি আপলোড হচ্ছে...",
  "productForm.saved": "সফলভাবে সংরক্ষণ হয়েছে।",
  "productForm.basicInfo": "মূল তথ্য",
  "productForm.bnSection": "বাংলা তথ্য",
  "productForm.enSection": "ইংরেজি তথ্য",
  "productForm.titleLabel": "গয়নার নাম (বাংলা)",
  "productForm.titlePlaceholder": "যেমন: রাজকীয় সোনার নেকলেস",
  "productForm.titleEnLabel": "গয়নার নাম (English)",
  "productForm.titleEnPlaceholder": "e.g. Royal gold necklace",
  "productForm.codeLabel": "প্রোডাক্ট কোড",
  "productForm.codeHint": "ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন।",
  "productForm.categoryLabel": "ক্যাটাগরি",
  "productForm.categoryPlaceholder": "ক্যাটাগরি নির্বাচন করুন",
  "productForm.specLabel": "ওজন / স্পেসিফিকেশন (বাংলা)",
  "productForm.specPlaceholder": "২২ ক্যারেট হলমার্ক সোনা • ওজন ১৮.৫ গ্রাম",
  "productForm.specEnLabel": "ওজন / স্পেসিফিকেশন (English)",
  "productForm.specEnPlaceholder": "22K hallmark gold • 18.5 g",
  "productForm.priceLabel": "মূল্য নোট (বাংলা)",
  "productForm.pricePlaceholder": "₹১,২০,০০০ (আনুমানিক)",
  "productForm.priceEnLabel": "মূল্য নোট (English)",
  "productForm.priceEnPlaceholder": "₹1,20,000 (approx.)",
  "productForm.priceHint":
    "এটি কার্ডে দেখানো হবে। খালি রাখলে “মূল্য জানতে যোগাযোগ করুন” দেখাবে।",
  "productForm.descriptionLabel": "বিবরণ (বাংলা)",
  "productForm.descriptionPlaceholder":
    "গয়নার ডিজাইন, কারিগরি, উপাদান ও অন্যান্য তথ্য লিখুন...",
  "productForm.descriptionEnLabel": "বিবরণ (English)",
  "productForm.descriptionEnPlaceholder":
    "Describe the design, craftsmanship and materials...",
  "productForm.enHint":
    "ইংরেজি খালি রাখলে ইংরেজি মোডে বাংলা লেখাই দেখানো হবে।",
  "productForm.publishing": "প্রকাশ ও স্টক",
  "productForm.availableTitle": "স্টকে আছে",
  "productForm.availableDescription":
    "বন্ধ রাখলে পণ্যটি পাবলিক ওয়েবসাইটে দেখাবে না।",
  "productForm.featuredTitle": "বিশেষ গয়না হিসেবে দেখান",
  "productForm.featuredDescription":
    "হোমপেজের “বিশেষভাবে নির্বাচিত” বিভাগে দেখাবে।",
  "productForm.imageTitle": "প্রধান ছবি",
  "productForm.imageDescription":
    "পরিষ্কার, ভালো আলোর ছবি দিন। ছবি আপলোডের আগে স্বয়ংক্রিয়ভাবে WebP-তে কম্প্রেস হবে।",
  "productForm.galleryTitle": "অন্যান্য কোণ থেকে ছবি",
  "productForm.galleryDescription":
    "গ্রাহক যেন সব দিক থেকে গয়নাটি দেখতে পারে—সামনে, পাশে, ক্লোজ-আপ ও পেছনের ছবি যোগ করুন। প্রথমে যোগ করা ছবিগুলো আগে দেখাবে।",
  "productForm.galleryAdd": "ছবি যোগ করুন",
  "productForm.galleryRemove": "ছবি সরান",
  "productForm.galleryEmpty":
    "এখনো কোনো অতিরিক্ত ছবি নেই। একাধিক কোণের ছবি যোগ করে গ্রাহককে আরও ভালোভাবে দেখান।",
  "productForm.gallerySaveHint":
    "অতিরিক্ত ছবি পণ্য সংরক্ষণের সাথে সাথেই আপডেট হবে।",
  "productForm.tipsTitle": "টিপস",
  "productForm.tip1": "প্রোডাক্ট কোড ইউনিক হতে হবে।",
  "productForm.tip2":
    "বাংলা ও ইংরেজি—দুই ভাষার নাম ও বিবরণ দিলে সব গ্রাহক সহজে বুঝতে পারবেন।",
  "productForm.tip3": "ছবির পটভূমি গাঢ় হলে সোনার রং আরও ফুটে ওঠে।",
  "productForm.imageRequired": "গয়নার ছবি আপলোড করুন",

  "adminCategories.title": "ক্যাটাগরি ব্যবস্থাপনা",
  "adminCategories.subtitle":
    "{count}টি ক্যাটাগরি • {active}টি ওয়েবসাইটে দৃশ্যমান",
  "adminCategories.addTitle": "নতুন ক্যাটাগরি যোগ করুন",
  "adminCategories.addDescription":
    "ক্যাটাগরির নাম বাংলা ও ইংরেজি—দুই ভাষাতেই দিন এবং একটি ইংরেজি স্লাগ (URL-এ ব্যবহৃত হবে) লিখুন।",
  "adminCategories.name": "নাম (বাংলা)",
  "adminCategories.namePlaceholder": "যেমন: নেকলেস",
  "adminCategories.nameEn": "নাম (English)",
  "adminCategories.nameEnPlaceholder": "e.g. Necklace",
  "adminCategories.slug": "স্লাগ",
  "adminCategories.slugHint": "শুধু ছোট ইংরেজি অক্ষর, সংখ্যা ও হাইফেন",
  "adminCategories.add": "যোগ করুন",
  "adminCategories.orderHint": "নতুন ক্যাটাগরি তালিকার শেষে যোগ হবে; পরে তীর চিহ্ন দিয়ে ক্রম বদলাতে পারবেন।",
  "adminCategories.emptyTitle": "এখনো কোনো ক্যাটাগরি নেই",
  "adminCategories.emptyDescription":
    "উপরের ফর্ম থেকে প্রথম ক্যাটাগরি যোগ করুন। যেমন: নেকলেস, বালা, কানের দুল, আংটি, চুড়ি বা মঙ্গলসূত্র।",
  "adminCategories.tableOrder": "ক্রম",
  "adminCategories.tableCategory": "ক্যাটাগরি",
  "adminCategories.tableSlug": "স্লাগ",
  "adminCategories.tableProducts": "পণ্য",
  "adminCategories.tableStatus": "অবস্থা",
  "adminCategories.tableActions": "অ্যাকশন",
  "adminCategories.visible": "দৃশ্যমান",
  "adminCategories.hidden": "লুকানো",
  "adminCategories.tips": "টিপস:",
  "adminCategories.tipText":
    "তীর চিহ্ন দিয়ে ক্যাটাগরির ক্রম বদলান। লুকানো ক্যাটাগরি ওয়েবসাইটের নেভিগেশন ও ফিল্টারে দেখাবে না, তবে পুরনো লিংক কাজ করবে। হোমপেজের ৬টি প্রধান কার্ডে necklace, bala, earrings, rings, churi, mangalsutra স্লাগগুলো অগ্রাধিকার পায়।",
  "adminCategories.linkLabel": "ক্যাটাগরির লিংক:",
  "adminCategories.productCount": "{count}টি",
  "adminCategories.productCountLabel": "{count}টি পণ্য",
  "adminCategories.moveUp": "{name} উপরে সরান",
  "adminCategories.moveDown": "{name} নিচে সরান",
  "adminCategories.hide": "{name} লুকান",
  "adminCategories.show": "{name} দৃশ্যমান করুন",
  "adminCategories.delete": "{name} মুছে ফেলুন",
  "adminCategories.deleteConfirm":
    "“{name}” ক্যাটাগরিটি কি স্থায়ীভাবে মুছে ফেলবেন?",
  "adminCategories.hasProducts":
    "এই ক্যাটাগরিতে পণ্য রয়েছে। আগে পণ্যগুলো সরান বা মুছে ফেলুন।",
  "adminCategories.actionFailed": "কাজটি সম্পন্ন করা যায়নি।",

  "adminOffers.title": "অফার ও প্রচার",
  "adminOffers.subtitle":
    "এখানে যোগ করা অফার হোমপেজে দেখানো হবে। শুধু সক্রিয় অফারগুলো ওয়েবসাইটে দেখা যায়।",
  "adminOffers.addTitle": "নতুন অফার যোগ করুন",
  "adminOffers.addDescription":
    "অফারের শিরোনাম ও বিবরণ বাংলা এবং (ঐচ্ছিকভাবে) ইংরেজিতে লিখুন। ছবি ও লিংক যোগ করতে পারেন।",
  "adminOffers.emptyTitle": "এখনো কোনো অফার নেই",
  "adminOffers.emptyDescription":
    "উপরের ফর্ম থেকে প্রথম অফার যোগ করুন। যেমন: দুর্গাপূজা বিশেষ ছাড়, পুরাতন সোনা বদলে অতিরিক্ত সুবিধা।",
  "adminOffers.count": "{count}টি অফার • {active}টি সক্রিয়",
  "adminOffers.titleBn": "শিরোনাম (বাংলা)",
  "adminOffers.titleBnPlaceholder": "দুর্গাপূজা বিশেষ ছাড়",
  "adminOffers.titleEn": "শিরোনাম (English)",
  "adminOffers.titleEnPlaceholder": "Durga Puja special discount",
  "adminOffers.descriptionBn": "বিবরণ (বাংলা)",
  "adminOffers.descriptionEn": "বিবরণ (English)",
  "adminOffers.hrefLabel": "লিংক (ঐচ্ছিক)",
  "adminOffers.hrefHint": "যেমন: /products?category=bridal অথবা /contact",
  "adminOffers.href": "লিংক",
  "adminOffers.image": "অফারের ছবি (ঐচ্ছিক)",
  "adminOffers.imageHint": "ওয়াইড ছবি ব্যবহার করুন। ছবি না দিলে শুধু লেখা দেখাবে।",
  "adminOffers.uploadImage": "ছবি আপলোড করুন",
  "adminOffers.changeImage": "ছবি বদলান",
  "adminOffers.removeImage": "ছবি সরান",
  "adminOffers.add": "অফার যোগ করুন",
  "adminOffers.save": "অফার সংরক্ষণ করুন",
  "adminOffers.edit": "সম্পাদনা",
  "adminOffers.delete": "অফার মুছে ফেলুন",
  "adminOffers.deleteConfirm": "এই অফারটি কি স্থায়ীভাবে মুছে ফেলবেন?",
  "adminOffers.hide": "অফার লুকান",
  "adminOffers.show": "অফার সক্রিয় করুন",
  "adminOffers.moveUp": "অফার উপরে সরান",
  "adminOffers.moveDown": "অফার নিচে সরান",
  "adminOffers.active": "সক্রিয়",
  "adminOffers.inactive": "নিষ্ক্রিয়",
  "adminOffers.actionFailed": "কাজটি সম্পন্ন করা যায়নি।",

  "adminSettings.title": "দোকানের সেটিংস",
  "adminSettings.subtitle":
    "এখানে দেওয়া তথ্য পুরো ওয়েবসাইটে ব্যবহৃত হয়—হেডার, ফুটার, যোগাযোগ ও WhatsApp লিংকে।",
  "adminSettings.storeInfo": "দোকানের তথ্য",
  "adminSettings.storeName": "দোকানের নাম",
  "adminSettings.whatsapp": "WhatsApp নম্বর",
  "adminSettings.whatsappHint":
    "দেশের কোড সহ (যেমন ৯১...) অথবা ১০ সংখ্যার নম্বর দিন।",
  "adminSettings.openingHours": "খোলার সময়",
  "adminSettings.openingHoursPlaceholder": "প্রতিদিন সকাল ১০টা – রাত ৮টা",
  "adminSettings.address": "ঠিকানা",
  "adminSettings.addressPlaceholder": "রাজবলহাট, হুগলি, পশ্চিমবঙ্গ",
  "adminSettings.offerText": "অফারের লেখা",
  "adminSettings.offerPlaceholder":
    "নতুন সংগ্রহে বিশেষ ছাড় ও পুরাতন সোনা বদলের সুবিধা",
  "adminSettings.offerHint":
    "হোমপেজের বিশেষ অফার ব্যানারে দেখানো হবে। খালি রাখলে ডিফল্ট লেখা দেখাবে।",
  "adminSettings.heroTitle": "হোমপেজের হিরো স্লাইডার",
  "adminSettings.heroDescription":
    "হোমপেজের উপরের স্লাইডারটি এখান থেকে সম্পাদনা করুন। প্রতিটি স্লাইডের ছবি, শিরোনাম, বিবরণ ও বাটনের লেখা বদলাতে পারবেন। স্লাইড সরাসরি ওয়েবসাইটে দেখতে “প্রিভিউ” ব্যবহার করুন।",
  "adminSettings.slideAddTitle": "নতুন স্লাইড যোগ করুন",
  "adminSettings.slideAddDescription":
    "ছবি আপলোড করুন এবং বাংলা লেখা দিন। ইংরেজি লেখা খালি রাখলে বাংলা লেখাই ইংরেজি মোডে দেখাবে।",
  "adminSettings.slidesEmpty":
    "এখনো কোনো স্লাইড নেই। উপরের ফর্ম থেকে প্রথম স্লাইড যোগ করুন।",
  "adminSettings.slideCount": "{count}টি স্লাইড • {active}টি দৃশ্যমান",
  "adminSettings.slideNumber": "স্লাইড {number}",
  "adminSettings.slideHiddenBadge": "লুকানো",
  "adminSettings.image": "ছবি",
  "adminSettings.imageRequired": "স্লাইডের ছবি আপলোড করুন",
  "adminSettings.uploadImage": "ছবি আপলোড করুন",
  "adminSettings.changeImage": "ছবি বদলান",
  "adminSettings.removeImage": "ছবি সরান",
  "adminSettings.imageHint":
    "ওয়াইড ছবি (১৬:৯ বা তার চেয়ে চওড়া) ব্যবহার করুন। লেখা ডান দিকে বসে, তাই ছবির মূল বিষয় বাঁ দিকে থাকলে ভালো দেখায়।",
  "adminSettings.slideLink": "বাটনে ক্লিক করলে কোথায় যাবে (লিংক)",
  "adminSettings.slideLinkHint":
    "যেমন: /products, /products?category=bridal অথবা /contact",
  "adminSettings.bnFields": "বাংলা লেখা",
  "adminSettings.enFields": "ইংরেজি লেখা (ঐচ্ছিক)",
  "adminSettings.eyebrow": "উপরের ছোট ট্যাগ",
  "adminSettings.eyebrowPlaceholder": "বিয়ের বিশেষ গয়না",
  "adminSettings.title1": "শিরোনাম — প্রথম লাইন",
  "adminSettings.title2": "শিরোনাম — দ্বিতীয় লাইন (ঐচ্ছিক)",
  "adminSettings.tagline": "ট্যাগলাইন",
  "adminSettings.slideDescription": "বিবরণ",
  "adminSettings.badge": "নিচের ছোট লেখা",
  "adminSettings.ctaLabel": "বাটনের লেখা",
  "adminSettings.addSlide": "স্লাইড যোগ করুন",
  "adminSettings.saveSlide": "স্লাইড সংরক্ষণ করুন",
  "adminSettings.editSlide": "সম্পাদনা",
  "adminSettings.moveUp": "স্লাইড উপরে সরান",
  "adminSettings.moveDown": "স্লাইড নিচে সরান",
  "adminSettings.hideSlide": "স্লাইড লুকান",
  "adminSettings.showSlide": "স্লাইড দৃশ্যমান করুন",
  "adminSettings.deleteSlide": "স্লাইড মুছে ফেলুন",
  "adminSettings.deleteSlideConfirm": "এই স্লাইডটি কি স্থায়ীভাবে মুছে ফেলবেন?",
  "adminSettings.slideActionFailed": "কাজটি সম্পন্ন করা যায়নি।",
  "adminSettings.slideNoImage": "ছবি নেই",
  "adminSettings.logoTitle": "দোকানের লোগো (Store Logo)",
  "adminSettings.logoDescription":
    "আপনার দোকানের কাস্টম লোগো আপলোড করুন। আপলোড না থাকলে ডিফল্ট AKSJ এম্বলেম লোগো প্রদর্শিত হবে।",
  "adminSettings.logoUrl": "লোগো URL",
  "adminSettings.uploadLogo": "লোগো আপলোড করুন",
  "adminSettings.removeLogo": "কাস্টম লোগো সরান",
  "adminSettings.defaultLogo": "ডিফল্ট AKSJ এম্বলেম ব্যবহৃত হচ্ছে",
  "adminSettings.logoPreviewAlt": "দোকানের লোগো প্রিভিউ",
  "adminSettings.logoHint":
    "প্রস্তাবিত: বর্গাকার (৫১২×৫১২ বা অনুরূপ), স্বচ্ছ PNG বা WebP ফরম্যাট।",
  "adminSettings.uploading": "আপলোড হচ্ছে...",
  "adminSettings.save": "সেটিংস সংরক্ষণ করুন",
  "adminSettings.saveHint":
    "সংরক্ষণ করলে ওয়েবসাইটের সব পাতা সর্বশেষ তথ্য দিয়ে আপডেট হবে।",
  "adminSettings.lastUpdated": "সর্বশেষ আপডেট:",
  "adminSettings.viewSite": "ওয়েবসাইটে পরিবর্তন দেখুন",
  "adminSettings.saved": "দোকানের সেটিংস সংরক্ষণ করা হয়েছে।",

  "adminPages.title": "কনটেন্ট পেজ",
  "adminPages.subtitle":
    "ওয়েবসাইটের কাস্টম পেজ তৈরি করুন ও সম্পাদনা করুন—যেমন গোপনীয়তা নীতি, শর্তাবলী ও বুকিং নীতি।",
  "adminPages.addTitle": "নতুন পেজ যোগ করুন",
  "adminPages.addDescription":
    "পেজের শিরোনাম, URL স্লাগ ও বিষয়বস্তু দিন। প্রকাশ করলে সাথে সাথে ওয়েবসাইটে দেখা যাবে।",
  "adminPages.emptyTitle": "এখনো কোনো পেজ নেই",
  "adminPages.emptyDescription":
    "প্রথম কনটেন্ট পেজটি যোগ করুন—যেমন গোপনীয়তা নীতি বা শর্তাবলী।",
  "adminPages.count": "{count}টি পেজ • {published}টি প্রকাশিত",
  "adminPages.slug": "URL স্লাগ",
  "adminPages.slugHint":
    "শুধু ছোট ইংরেজি অক্ষর, সংখ্যা ও হাইফেন। যেমন: privacy-policy",
  "adminPages.slugPlaceholder": "privacy-policy",
  "adminPages.titleBn": "শিরোনাম (বাংলা)",
  "adminPages.titleBnPlaceholder": "গোপনীয়তা নীতি",
  "adminPages.titleEn": "শিরোনাম (English)",
  "adminPages.titleEnPlaceholder": "Privacy Policy",
  "adminPages.contentBn": "বিষয়বস্তু (বাংলা)",
  "adminPages.contentEn": "বিষয়বস্তু (English)",
  "adminPages.contentHint":
    "শিরোনাম, তালিকা, লিংক, টেবিল—এডিটরের টুলবার দিয়ে লেখা সাজান।",
  "adminPages.contentEnHint":
    "খালি রাখলে ইংরেজি সাইটে বাংলা বিষয়বস্তুই দেখানো হবে।",
  "adminPages.metaBn": "SEO বিবরণ (বাংলা)",
  "adminPages.metaEn": "SEO বিবরণ (English)",
  "adminPages.metaHint":
    "সর্বোচ্চ ৩০০ অক্ষর। খালি রাখলে বিষয়বস্তু থেকেই সারসংক্ষেপ তৈরি হবে।",
  "adminPages.published": "প্রকাশিত",
  "adminPages.publishedHint": "প্রকাশিত পেজ ওয়েবসাইটে দেখা যাবে।",
  "adminPages.showInFooter": "ফুটারে দেখান",
  "adminPages.showInFooterHint":
    "পেজটির লিংক ওয়েবসাইটের ফুটারে যোগ হবে।",
  "adminPages.save": "পেজ সংরক্ষণ করুন",
  "adminPages.add": "পেজ যোগ করুন",
  "adminPages.edit": "সম্পাদনা",
  "adminPages.delete": "পেজ মুছে ফেলুন",
  "adminPages.deleteConfirm": "এই পেজটি কি স্থায়ীভাবে মুছে ফেলবেন?",
  "adminPages.publish": "পেজ প্রকাশ করুন",
  "adminPages.unpublish": "পেজ অপ্রকাশিত করুন",
  "adminPages.moveUp": "পেজ উপরে সরান",
  "adminPages.moveDown": "পেজ নিচে সরান",
  "adminPages.active": "প্রকাশিত",
  "adminPages.inactive": "অপ্রকাশিত",
  "adminPages.footerBadge": "ফুটার",
  "adminPages.view": "পেজ দেখুন",
  "adminPages.actionFailed": "কাজটি সম্পন্ন করা যায়নি।",
  "adminPages.lastUpdated": "সর্বশেষ আপডেট:",
  "adminPages.editorLoading": "এডিটর লোড হচ্ছে...",
  "adminPages.editorAria": "সমৃদ্ধ টেক্সট এডিটর",
  "adminPages.newPage": "নতুন পেজ",
  "adminPages.createTitle": "নতুন কনটেন্ট পেজ",
  "adminPages.createSubtitle":
    "শিরোনাম ও বিষয়বস্তু দিয়ে নতুন পেজ তৈরি করুন। প্রকাশ করলে সাথে সাথে ওয়েবসাইটে দেখা যাবে।",
  "adminPages.editTitle": "পেজ সম্পাদনা",
  "adminPages.editSubtitle":
    "বিষয়বস্তু ও সেটিংস পরিবর্তন করে সংরক্ষণ করুন।",
  "adminPages.backToList": "সব পেজে ফিরুন",
  "adminPages.saved": "পেজ সংরক্ষণ করা হয়েছে।",
  "adminPages.created": "নতুন পেজ তৈরি হয়েছে।",
  "adminPages.notFoundTitle": "পেজটি পাওয়া যায়নি",
  "adminPages.notFoundDescription":
    "এই আইডিতে কোনো পেজ নেই। হয়তো পেজটি মুছে ফেলা হয়েছে।",
  "adminPages.statsTotal": "মোট পেজ",
  "adminPages.statsPublished": "প্রকাশিত",
  "adminPages.statsDraft": "খসড়া",
  "adminPages.statsFooter": "ফুটার লিংক",
  "adminPages.searchPlaceholder": "পেজের নাম বা স্লাগ খুঁজুন",
  "adminPages.noResults": "কোনো পেজ পাওয়া যায়নি",
  "adminPages.noResultsHint":
    "অন্য নাম দিয়ে খুঁজুন অথবা নতুন পেজ তৈরি করুন।",
  "adminPages.tabBn": "বাংলা",
  "adminPages.tabEn": "English",
  "adminPages.bnSectionTitle": "বাংলা বিষয়বস্তু",
  "adminPages.bnSectionHint":
    "সাইটে বাংলা ভাষা নির্বাচন করলে এই লেখা দেখানো হবে।",
  "adminPages.enSectionTitle": "English content",
  "adminPages.enSectionHint":
    "খালি রাখলে ইংরেজি সাইটে বাংলা বিষয়বস্তুই দেখানো হবে।",
  "adminPages.settingsTitle": "পেজ সেটিংস",
  "adminPages.publishTitle": "প্রকাশ",
  "adminPages.linkTitle": "পাবলিক লিংক",
  "adminPages.linkDescription":
    "এই পেজটি ওয়েবসাইটে যে ঠিকানায় দেখা যাবে।",
  "adminPages.regenerateSlug": "শিরোনাম থেকে তৈরি",
  "adminPages.viewLive": "লাইভ পেজ দেখুন",
  "adminPages.seoTitle": "SEO",
  "adminPages.seoDescription":
    "সার্চ ইঞ্জিন ও সোশ্যাল শেয়ারে দেখানো সংক্ষিপ্ত বিবরণ।",
  "adminPages.contentPlaceholder": "এখানে পেজের বিষয়বস্তু লিখুন...",
  "adminPages.statusLabel": "অবস্থা",
  "adminPages.titleLabel": "পেজের শিরোনাম",
  "adminPages.helpTitle": "লেখার টিপস",
  "adminPages.helpTip1":
    "শিরোনাম ছোট ও স্পষ্ট রাখুন—এটি মেনু ও SEO-তে কাজে লাগে।",
  "adminPages.helpTip2":
    "বড় অংশকে H2/H3 শিরোনামে ভাগ করুন, যাতে পড়তে সহজ হয়।",
  "adminPages.helpTip3":
    "প্রয়োজনীয় লিংক ও তালিকা যোগ করুন; মোবাইলেও যাচাই করুন।",
  "adminPages.actions": "কাজ",
  "adminPages.draftBadge": "খসড়া",
  "adminPages.emptyHint": "প্রথম কনটেন্ট পেজ তৈরি করুন",
  "adminPages.slugLabel": "স্লাগ",
  "adminPages.slugAutoHint": "শিরোনাম থেকে স্বয়ংক্রিয়ভাবে তৈরি হয়",

  "adminFaqs.title": "সাধারণ প্রশ্ন",
  "adminFaqs.subtitle":
    "গ্রাহকদের সাধারণ প্রশ্ন ও উত্তর বাংলা এবং ইংরেজিতে পরিচালনা করুন। এগুলো ওয়েবসাইটের /faq পেজে অ্যাকর্ডিয়নে দেখা যায়।",
  "adminFaqs.count": "{count}টি প্রশ্ন • {active}টি সক্রিয়",
  "adminFaqs.addTitle": "নতুন প্রশ্ন",
  "adminFaqs.emptyTitle": "এখনো কোনো প্রশ্ন নেই",
  "adminFaqs.emptyDescription":
    "প্রথম প্রশ্ন-উত্তর যোগ করুন—যেমন গয়নার হলমার্ক, পুরাতন সোনা বদল বা বুকিং সম্পর্কে।",
  "adminFaqs.statsTotal": "মোট প্রশ্ন",
  "adminFaqs.statsActive": "সক্রিয়",
  "adminFaqs.searchPlaceholder": "প্রশ্ন খুঁজুন",
  "adminFaqs.noResults": "কোনো প্রশ্ন পাওয়া যায়নি",
  "adminFaqs.noResultsHint":
    "অন্য শব্দ দিয়ে খুঁজুন অথবা নতুন প্রশ্ন যোগ করুন।",
  "adminFaqs.newPage": "নতুন প্রশ্ন",
  "adminFaqs.createTitle": "নতুন প্রশ্ন যোগ করুন",
  "adminFaqs.createSubtitle":
    "প্রশ্ন ও উত্তর দুই ভাষায় লিখুন। সক্রিয় রাখলে সাথে সাথে /faq পেজে দেখা যাবে।",
  "adminFaqs.editTitle": "প্রশ্ন সম্পাদনা",
  "adminFaqs.editSubtitle": "প্রশ্ন, উত্তর ও দৃশ্যমানতা পরিবর্তন করুন।",
  "adminFaqs.back": "প্রশ্নের তালিকায় ফিরুন",
  "adminFaqs.contentTitle": "প্রশ্ন ও উত্তর",
  "adminFaqs.contentSubtitle":
    "সংক্ষিপ্ত প্রশ্ন এবং সহজ ভাষায় উত্তর লিখুন।",
  "adminFaqs.bnSection": "বাংলা প্রশ্ন ও উত্তর",
  "adminFaqs.enSection": "English question and answer",
  "adminFaqs.questionBn": "প্রশ্ন (বাংলা)",
  "adminFaqs.questionEn": "প্রশ্ন (English)",
  "adminFaqs.answerBn": "উত্তর (বাংলা)",
  "adminFaqs.answerEn": "উত্তর (English)",
  "adminFaqs.questionBnPlaceholder": "যেমন: গয়না কি হলমার্কযুক্ত?",
  "adminFaqs.questionEnPlaceholder": "e.g. Is the jewellery hallmarked?",
  "adminFaqs.answerBnPlaceholder":
    "গ্রাহকের প্রশ্নের সরাসরি, সহজ ও তথ্যপূর্ণ উত্তর লিখুন।",
  "adminFaqs.answerEnPlaceholder":
    "Write a direct, simple and informative answer.",
  "adminFaqs.questionHint": "সর্বোচ্চ ৩০০ অক্ষর",
  "adminFaqs.answerHint":
    "সর্বোচ্চ ৫,০০০ অক্ষর • নতুন লাইন ব্যবহার করতে পারেন",
  "adminFaqs.visibilityTitle": "দৃশ্যমানতা",
  "adminFaqs.active": "সক্রিয়",
  "adminFaqs.inactive": "নিষ্ক্রিয়",
  "adminFaqs.activeHint":
    "সক্রিয় প্রশ্ন ওয়েবসাইটের /faq পেজে দেখা যায়।",
  "adminFaqs.edit": "সম্পাদনা",
  "adminFaqs.delete": "প্রশ্ন মুছুন",
  "adminFaqs.deleteConfirm": "এই প্রশ্নটি স্থায়ীভাবে মুছে ফেলবেন?",
  "adminFaqs.publish": "প্রশ্ন সক্রিয় করুন",
  "adminFaqs.hide": "প্রশ্ন নিষ্ক্রিয় করুন",
  "adminFaqs.moveUp": "প্রশ্ন উপরে সরান",
  "adminFaqs.moveDown": "প্রশ্ন নিচে সরান",
  "adminFaqs.save": "প্রশ্ন সংরক্ষণ করুন",
  "adminFaqs.add": "প্রশ্ন যোগ করুন",
  "adminFaqs.saved": "প্রশ্ন সংরক্ষণ করা হয়েছে।",
  "adminFaqs.added": "নতুন প্রশ্ন যোগ করা হয়েছে।",
  "adminFaqs.notFoundTitle": "প্রশ্নটি পাওয়া যায়নি",
  "adminFaqs.notFoundDescription":
    "এই আইডিতে কোনো প্রশ্ন নেই। হয়তো এটি মুছে ফেলা হয়েছে।",
  "adminFaqs.actionFailed": "কাজটি সম্পন্ন করা যায়নি।",
  "adminFaqs.tipsTitle": "ভালো FAQ লেখার টিপস",
  "adminFaqs.tip1":
    "গ্রাহক যেভাবে প্রশ্ন করেন, সেই ভাষাতেই প্রশ্নটি লিখুন।",
  "adminFaqs.tip2":
    "উত্তর শুরুতে সরাসরি উত্তর দিন, তারপর বিস্তারিত লিখুন।",
  "adminFaqs.tip3":
    "ইংরেজি সংস্করণ দিন—ইংরেজি ভাষার গ্রাহকরাও যেন পড়তে পারেন।",
  "adminFaqs.answerPreview": "উত্তরের ঝলক",

  "validation.product.titleMin": "গয়নার নাম কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.product.titleMax": "গয়নার নাম ১৬০ অক্ষরের মধ্যে হতে হবে",
  "validation.product.titleEnMin": "গয়নার ইংরেজি নাম কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.product.titleEnMax": "ইংরেজি নাম ১৬০ অক্ষরের মধ্যে হতে হবে",
  "validation.product.codeMin": "প্রোডাক্ট কোড কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.product.codeMax": "প্রোডাক্ট কোড ৪০ অক্ষরের মধ্যে হতে হবে",
  "validation.product.codeFormat":
    "কোডে শুধু ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন",
  "validation.product.categoryRequired": "একটি ক্যাটাগরি নির্বাচন করুন",
  "validation.product.descriptionMax": "বিবরণ ২০০০ অক্ষরের মধ্যে হতে হবে",
  "validation.product.specMax": "স্পেসিফিকেশন ২০০ অক্ষরের মধ্যে হতে হবে",
  "validation.product.priceMax": "মূল্য নোট ১২০ অক্ষরের মধ্যে হতে হবে",
  "validation.product.imageRequired": "গয়নার ছবি আপলোড করুন",
  "validation.product.imageInvalid": "ছবির URL সঠিক নয়",
  "validation.category.nameMin": "ক্যাটাগরির নাম কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.category.nameMax": "ক্যাটাগরির নাম ৬০ অক্ষরের মধ্যে হতে হবে",
  "validation.category.nameEnMin": "ক্যাটাগরির ইংরেজি নাম কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.category.nameEnMax": "ইংরেজি নাম ৬০ অক্ষরের মধ্যে হতে হবে",
  "validation.category.slugMin": "স্লাগ কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.category.slugMax": "স্লাগ ৬০ অক্ষরের মধ্যে হতে হবে",
  "validation.category.slugFormat":
    "স্লাগে শুধু ছোট ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন",
  "validation.offer.titleMin": "অফারের শিরোনাম কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.offer.titleMax": "অফারের শিরোনাম ১৪০ অক্ষরের মধ্যে হতে হবে",
  "validation.offer.descriptionMax": "অফারের বিবরণ ৩০০ অক্ষরের মধ্যে হতে হবে",
  "validation.offer.imageInvalid": "ছবির URL সঠিক নয়",
  "validation.offer.hrefInvalid": "লিংক সঠিক নয়",
  "validation.cms.slugMin": "স্লাগ কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.cms.slugMax": "স্লাগ ৮০ অক্ষরের মধ্যে হতে হবে",
  "validation.cms.slugFormat":
    "স্লাগে শুধু ছোট ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন",
  "validation.cms.slugReserved":
    "এই স্লাগটি সাইটের অন্য একটি পেজে ব্যবহৃত হয়েছে। অন্য স্লাগ দিন।",
  "validation.cms.titleMin": "পেজের শিরোনাম কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.cms.titleMax": "শিরোনাম ১৬০ অক্ষরের মধ্যে হতে হবে",
  "validation.cms.contentRequired": "পেজের বিষয়বস্তু লিখুন",
  "validation.cms.contentMax": "বিষয়বস্তু ২,০০,০০০ অক্ষরের মধ্যে হতে হবে",
  "validation.cms.metaMax": "SEO বিবরণ ৩০০ অক্ষরের মধ্যে হতে হবে",
  "validation.faq.questionMin": "প্রশ্ন কমপক্ষে ৪ অক্ষরের হতে হবে",
  "validation.faq.questionMax": "প্রশ্ন ৩০০ অক্ষরের মধ্যে হতে হবে",
  "validation.faq.answerMin": "উত্তর লিখুন",
  "validation.faq.answerMax": "উত্তর ৫,০০০ অক্ষরের মধ্যে হতে হবে",
  "validation.settings.storeNameMin": "দোকানের নাম কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.settings.storeNameMax": "দোকানের নাম ১২০ অক্ষরের মধ্যে হতে হবে",
  "validation.settings.whatsappInvalid":
    "সঠিক WhatsApp নম্বর দিন (১০–১৫ সংখ্যা)",
  "validation.settings.hoursRequired": "খোলার সময় লিখুন",
  "validation.settings.hoursMax": "খোলার সময় ১২০ অক্ষরের মধ্যে হতে হবে",
  "validation.settings.addressRequired": "ঠিকানা লিখুন",
  "validation.settings.addressMax": "ঠিকানা ৩০০ অক্ষরের মধ্যে হতে হবে",
  "validation.settings.offerMax": "অফারের লেখা ২২০ অক্ষরের মধ্যে হতে হবে",
  "validation.settings.logoUrlInvalid": "লোগো URL সঠিক নয়",
  "validation.heroSlide.imageRequired": "স্লাইডের জন্য একটি ছবি দিন",
  "validation.heroSlide.imageInvalid": "ছবির URL সঠিক নয়",
  "validation.heroSlide.hrefRequired": "বাটনের লিংক দিন",
  "validation.heroSlide.hrefInvalid": "লিংক সঠিক নয়",
  "validation.heroSlide.eyebrowMax": "ছোট ট্যাগ ৮০ অক্ষরের মধ্যে হতে হবে",
  "validation.heroSlide.titleRequired": "শিরোনামের প্রথম লাইন লিখুন",
  "validation.heroSlide.titleMax": "শিরোনাম ৮০ অক্ষরের মধ্যে হতে হবে",
  "validation.heroSlide.taglineMax": "ট্যাগলাইন ১৪০ অক্ষরের মধ্যে হতে হবে",
  "validation.heroSlide.descriptionMax": "বিবরণ ৪০০ অক্ষরের মধ্যে হতে হবে",
  "validation.heroSlide.badgeMax": "নিচের লেখা ২০০ অক্ষরের মধ্যে হতে হবে",
  "validation.heroSlide.ctaMax": "বাটনের লেখা ৬০ অক্ষরের মধ্যে হতে হবে",
  "validation.login.emailRequired": "ইমেইল লিখুন",
  "validation.login.emailInvalid": "সঠিক ইমেইল ঠিকানা দিন",
  "validation.login.passwordMin": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে",
  "validation.inquiry.nameMin": "আপনার নাম কমপক্ষে ২ অক্ষরের হতে হবে",
  "validation.inquiry.nameMax": "নাম ৮০ অক্ষরের মধ্যে হতে হবে",
  "validation.inquiry.phoneInvalid": "সঠিক ফোন নম্বর দিন",
  "validation.inquiry.messageMin": "আপনার প্রশ্ন বা বার্তা লিখুন",
  "validation.inquiry.messageMax": "বার্তা ৮০০ অক্ষরের মধ্যে হতে হবে",
  "validation.image.type": "শুধু ছবি ফাইল আপলোড করুন (JPG, PNG বা WebP)।",
  "validation.image.size": "ছবির সাইজ {size}-এর কম হতে হবে।",
  "validation.image.compressFailed":
    "ছবিটি ৩০০ KB-এর মধ্যে আনা যায়নি। অনুগ্রহ করে ছোট বা কম রেজোলিউশনের ছবি দিন।",
  "upload.bucketMissing":
    "স্টোরেজ বাকেট পাওয়া যায়নি। Supabase Storage কনফিগারেশন যাচাই করুন।",
  "upload.failed": "ছবি আপলোড করা যায়নি। আবার চেষ্টা করুন।",

  "whatsapp.greeting": "নমস্কার {store},",
  "whatsapp.productIntro": "আমি এই গয়নাটি সম্পর্কে জানতে চাই:",
  "whatsapp.product": "গয়না: {title}",
  "whatsapp.code": "কোড: {code}",
  "whatsapp.category": "ক্যাটাগরি: {category}",
  "whatsapp.spec": "স্পেসিফিকেশন: {spec}",
  "whatsapp.price": "মূল্য: {price}",
  "whatsapp.link": "লিংক: {url}",
  "whatsapp.productFooter": "অনুগ্রহ করে বিস্তারিত ও বুকিংয়ের তথ্য জানাবেন।",
  "whatsapp.shortlistIntro": "আমি নিচের {count}টি গয়না সম্পর্কে জানতে চাই:",
  "whatsapp.shortlistItem": "{index}. {title} ({code})",
  "whatsapp.shortlistSpec": "   স্পেসিফিকেশন: {spec}",
  "whatsapp.shortlistPrice": "   মূল্য: {price}",
  "whatsapp.shortlistLink": "   লিংক: {url}",
  "whatsapp.shortlistFooter":
    "অনুগ্রহ করে উপরের গয়নাগুলোর বিস্তারিত ও বুকিংয়ের তথ্য জানাবেন।",
  "whatsapp.generalName": "আমার নাম: {name}",
  "whatsapp.generalPhone": "ফোন: {phone}",
  "whatsapp.generalFooter": "অনুগ্রহ করে আমাকে বিস্তারিত জানাবেন।",

  "common.skipToContent": "মূল কনটেন্টে যান",
  "common.breadcrumbAria": "ব্রেডক্রাম্ব",

  "adminActions.sessionExpired":
    "আপনার সেশন শেষ হয়েছে। অনুগ্রহ করে আবার লগইন করুন।",
  "adminActions.formInvalid":
    "কিছু তথ্য সঠিক নয়। নিচের ত্রুটিগুলো দেখুন।",
  "adminActions.invalidProductId": "পণ্যের আইডি সঠিক নয়।",
  "adminActions.productNotFound": "পণ্যটি পাওয়া যায়নি।",
  "adminActions.productFetchFailed": "পণ্যের তথ্য পাওয়া যায়নি।",
  "adminActions.productSaveFailed":
    "পণ্য সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.duplicateCode":
    "এই প্রোডাক্ট কোডটি আগে থেকেই ব্যবহৃত হয়েছে। অন্য কোড দিন।",
  "adminActions.duplicateCodeField": "এই কোডটি ইতিমধ্যে ব্যবহৃত হয়েছে",
  "adminActions.productDeleted": "পণ্যটি মুছে ফেলা হয়েছে।",
  "adminActions.productDeleteFailed": "পণ্য মোছা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.stockNowAvailable": "পণ্যটি স্টকে আছে।",
  "adminActions.stockNowOut": "পণ্যটি স্টক আউট করা হয়েছে।",
  "adminActions.stockFailed": "স্টকের অবস্থা পরিবর্তন করা যায়নি।",
  "adminActions.invalidCategoryId": "ক্যাটাগরির আইডি সঠিক নয়।",
  "adminActions.categoryDataInvalid": "ক্যাটাগরির তথ্য সঠিক নয়।",
  "adminActions.categoryAdded": "নতুন ক্যাটাগরি যোগ করা হয়েছে।",
  "adminActions.duplicateSlug":
    "এই স্লাগটি আগে থেকেই ব্যবহৃত হয়েছে। অন্য স্লাগ দিন।",
  "adminActions.duplicateSlugField": "এই স্লাগটি ইতিমধ্যে ব্যবহৃত হয়েছে",
  "adminActions.categoryAddFailed":
    "ক্যাটাগরি যোগ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.categoryToggleFailed":
    "ক্যাটাগরির অবস্থা পরিবর্তন করা যায়নি।",
  "adminActions.categoryVisible": "ক্যাটাগরিটি এখন দৃশ্যমান।",
  "adminActions.categoryHidden": "ক্যাটাগরিটি লুকানো হয়েছে।",
  "adminActions.categoryListFailed": "ক্যাটাগরি তালিকা পাওয়া যায়নি।",
  "adminActions.moveBoundary": "এই দিকে সরানো সম্ভব নয়।",
  "adminActions.categoryMoveFailed": "ক্রম পরিবর্তন করা যায়নি।",
  "adminActions.categoryOrderUpdated": "ক্রম আপডেট করা হয়েছে।",
  "adminActions.categoryUsageFailed":
    "ক্যাটাগরি ব্যবহারের তথ্য পাওয়া যায়নি।",
  "adminActions.categoryHasProducts":
    "এই ক্যাটাগরিতে পণ্য রয়েছে। আগে পণ্যগুলো অন্য ক্যাটাগরিতে সরান বা মুছে ফেলুন।",
  "adminActions.categoryDeleteFailed": "ক্যাটাগরি মোছা যায়নি।",
  "adminActions.categoryDeleted": "ক্যাটাগরি মুছে ফেলা হয়েছে।",
  "adminActions.settingsSaveFailed":
    "সেটিংস সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.settingsSaved": "দোকানের সেটিংস সংরক্ষণ করা হয়েছে।",
  "adminActions.invalidHeroSlideId": "স্লাইডের আইডি সঠিক নয়।",
  "adminActions.heroSlideNotFound": "স্লাইডটি পাওয়া যায়নি।",
  "adminActions.heroSlideFetchFailed": "স্লাইডের তথ্য পাওয়া যায়নি।",
  "adminActions.heroSlideAddFailed":
    "স্লাইড যোগ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.heroSlideAdded": "নতুন স্লাইড যোগ করা হয়েছে।",
  "adminActions.heroSlideSaved": "স্লাইড সংরক্ষণ করা হয়েছে।",
  "adminActions.heroSlideSaveFailed":
    "স্লাইড সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.heroSlideToggleFailed": "স্লাইডের অবস্থা পরিবর্তন করা যায়নি।",
  "adminActions.heroSlideVisible": "স্লাইডটি এখন দৃশ্যমান।",
  "adminActions.heroSlideHidden": "স্লাইডটি লুকানো হয়েছে।",
  "adminActions.heroSlideListFailed": "স্লাইড তালিকা পাওয়া যায়নি।",
  "adminActions.heroSlideMoveFailed": "স্লাইডের ক্রম পরিবর্তন করা যায়নি।",
  "adminActions.heroSlideOrderUpdated": "স্লাইডের ক্রম আপডেট হয়েছে।",
  "adminActions.heroSlideDeleteFailed": "স্লাইড মোছা যায়নি।",
  "adminActions.heroSlideDeleted": "স্লাইড মুছে ফেলা হয়েছে।",
  "adminActions.invalidOfferId": "অফারের আইডি সঠিক নয়।",
  "adminActions.offerNotFound": "অফারটি পাওয়া যায়নি।",
  "adminActions.offerFetchFailed": "অফারের তথ্য পাওয়া যায়নি।",
  "adminActions.offerAdded": "নতুন অফার যোগ করা হয়েছে।",
  "adminActions.offerAddFailed":
    "অফার যোগ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.offerSaved": "অফার সংরক্ষণ করা হয়েছে।",
  "adminActions.offerSaveFailed":
    "অফার সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.offerToggleFailed": "অফারের অবস্থা পরিবর্তন করা যায়নি।",
  "adminActions.offerActivated": "অফারটি সক্রিয় করা হয়েছে।",
  "adminActions.offerDeactivated": "অফারটি নিষ্ক্রিয় করা হয়েছে।",
  "adminActions.offerListFailed": "অফার তালিকা পাওয়া যায়নি।",
  "adminActions.offerMoveFailed": "অফারের ক্রম পরিবর্তন করা যায়নি।",
  "adminActions.offerOrderUpdated": "অফারের ক্রম আপডেট হয়েছে।",
  "adminActions.offerDeleteFailed": "অফার মোছা যায়নি।",
  "adminActions.offerDeleted": "অফার মুছে ফেলা হয়েছে।",
  "adminActions.invalidCmsPageId": "পেজের আইডি সঠিক নয়।",
  "adminActions.cmsPageNotFound": "পেজটি পাওয়া যায়নি।",
  "adminActions.cmsPageFetchFailed": "পেজের তথ্য পাওয়া যায়নি।",
  "adminActions.cmsPageAdded": "নতুন পেজ যোগ করা হয়েছে।",
  "adminActions.cmsPageAddFailed":
    "পেজ যোগ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.cmsPageSaved": "পেজ সংরক্ষণ করা হয়েছে।",
  "adminActions.cmsPageSaveFailed":
    "পেজ সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.cmsPageToggleFailed":
    "পেজের অবস্থা পরিবর্তন করা যায়নি।",
  "adminActions.cmsPagePublished": "পেজটি প্রকাশ করা হয়েছে।",
  "adminActions.cmsPageUnpublished": "পেজটি অপ্রকাশিত করা হয়েছে।",
  "adminActions.cmsPageListFailed": "পেজ তালিকা পাওয়া যায়নি।",
  "adminActions.cmsPageMoveFailed": "পেজের ক্রম পরিবর্তন করা যায়নি।",
  "adminActions.cmsPageOrderUpdated": "পেজের ক্রম আপডেট হয়েছে।",
  "adminActions.cmsPageDeleteFailed": "পেজ মোছা যায়নি।",
  "adminActions.cmsPageDeleted": "পেজ মুছে ফেলা হয়েছে।",
  "adminActions.cmsDuplicateSlug":
    "এই স্লাগটি আগে থেকেই ব্যবহৃত হয়েছে। অন্য স্লাগ দিন।",
  "adminActions.cmsDuplicateSlugField": "এই স্লাগটি ইতিমধ্যে ব্যবহৃত হয়েছে",
  "adminActions.invalidFaqId": "প্রশ্নের আইডি সঠিক নয়।",
  "adminActions.faqNotFound": "প্রশ্নটি পাওয়া যায়নি।",
  "adminActions.faqFetchFailed": "প্রশ্নের তথ্য পাওয়া যায়নি।",
  "adminActions.faqAdded": "নতুন প্রশ্ন যোগ করা হয়েছে।",
  "adminActions.faqAddFailed":
    "প্রশ্ন যোগ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.faqSaved": "প্রশ্ন সংরক্ষণ করা হয়েছে।",
  "adminActions.faqSaveFailed":
    "প্রশ্ন সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।",
  "adminActions.faqToggleFailed": "প্রশ্নের অবস্থা পরিবর্তন করা যায়নি।",
  "adminActions.faqPublished": "প্রশ্নটি সক্রিয় করা হয়েছে।",
  "adminActions.faqUnpublished": "প্রশ্নটি নিষ্ক্রিয় করা হয়েছে।",
  "adminActions.faqListFailed": "প্রশ্নের তালিকা পাওয়া যায়নি।",
  "adminActions.faqMoveFailed": "প্রশ্নের ক্রম পরিবর্তন করা যায়নি।",
  "adminActions.faqOrderUpdated": "প্রশ্নের ক্রম আপডেট হয়েছে।",
  "adminActions.faqDeleted": "প্রশ্ন মুছে ফেলা হয়েছে।",
  "adminActions.faqDeleteFailed": "প্রশ্ন মোছা যায়নি।",
  "adminActions.productImagesSaveFailed":
    "পণ্যের অতিরিক্ত ছবি সংরক্ষণ করা যায়নি।",
  "adminActions.categoryRequired": "আগে একটি ক্যাটাগরি যোগ করুন",
  "adminActions.categoryRequiredHint":
    "নতুন পণ্য যোগ করার জন্য কমপক্ষে একটি সক্রিয় ক্যাটাগরি থাকতে হবে।",
  "adminActions.goToCategories": "ক্যাটাগরি ব্যবস্থাপনায় যান",

  "deleteProduct.aria": "{name} মুছে ফেলুন",
  "deleteProduct.title": "পণ্যটি মুছে ফেলবেন?",
  "deleteProduct.description":
    "“{name}” স্থায়ীভাবে মুছে যাবে। এর সাথে যুক্ত ছবিটিও Supabase Storage থেকে মুছে ফেলা হবে। এই কাজটি ফিরিয়ে আনা যাবে না।",
  "deleteProduct.confirm": "হ্যাঁ, মুছে ফেলুন",
  "deleteProduct.closeDialog": "ডায়ালগ বন্ধ করুন",
  "deleteProduct.failed": "পণ্য মোছা যায়নি।",

  "availabilityToggle.markOut": "স্টক আউট করুন",
  "availabilityToggle.markIn": "স্টকে ফিরিয়ে আনুন",
  "availabilityToggle.failed": "পরিবর্তন করা যায়নি।",

  "imageUploader.previewAlt": "পণ্যের ছবির প্রিভিউ",
  "imageUploader.removeAria": "ছবি সরান",
  "imageUploader.currentImage": "বর্তমান ছবি",
  "imageUploader.uploadTitle": "ছবি আপলোড করুন",
  "imageUploader.uploadHint":
    "ক্লিক করুন অথবা ছবি টেনে এখানে ছাড়ুন",
  "imageUploader.maxSize": "JPG, PNG, WebP • সর্বোচ্চ ৮ MB",
  "imageUploader.changeImage": "ছবি বদলান",
  "imageUploader.selectImage": "ছবি নির্বাচন",
  "imageUploader.compressHint":
    "স্বয়ংক্রিয়ভাবে ৩০০ KB-এর মধ্যে কম্প্রেস হবে",

  "adminAbout.title": "আমাদের সম্পর্কে",
  "adminAbout.subtitle":
    "ওয়েবসাইটের /about পেজ এবং হোমপেজের About সেকশনের কনটেন্ট বাংলা ও ইংরেজিতে পরিচালনা করুন।",
  "adminAbout.viewLive": "পেজটি লাইভ দেখুন",
  "adminAbout.saved": "আমাদের সম্পর্কে তথ্য সফলভাবে সংরক্ষিত হয়েছে।",
  "adminAbout.save": "পরিবর্তন সংরক্ষণ করুন",
  "adminAbout.tabGeneral": "সাধারণ ও হেডার",
  "adminAbout.tabStory": "মূল গল্প ও স্টোরি",
  "adminAbout.tabValues": "মূল্যবোধ (Values)",
  "adminAbout.tabJourney": "পথচলা (Timeline)",
  "adminAbout.tabCta": "কল টু অ্যাকশন (CTA)",
  "adminAbout.headerTitle": "পেজের মূল হেডার",
  "adminAbout.headerHint": "/about পেজের একদম উপরের শিরোনাম ও বর্ণনা।",
  "adminAbout.storyTitle": "স্টোরি ও পরিচিতি সেকশন",
  "adminAbout.storyHint": "দোকানের ইতিহাস, পরিচিতি ছবি এবং অভিজ্ঞতার ব্যাজ।",
  "adminAbout.imageTitle": "দোকান / কারিগরি ছবি",
  "adminAbout.imageHint": "স্টোরফ্রন্ট বা কারিগরির ছবি আপলোড করুন।",
  "adminAbout.valuesTitle": "মূল্যবোধ ও স্তম্ভ",
  "adminAbout.valuesHint": "৪টি বা তার বেশি মূল স্তম্ভ (যেমন: বিশুদ্ধতা, কারিগরি, ঐতিহ্য, সেবা)।",
  "adminAbout.addValue": "নতুন মূল্যবোধ যোগ করুন",
  "adminAbout.journeyTitle": "পথচলা ও মাইলফলক",
  "adminAbout.journeyHint": "দোকানের শুরুর সময় থেকে আজকের অগ্রযাত্রার মাইলফলক।",
  "adminAbout.addMilestone": "নতুন মাইলফলক যোগ করুন",
  "adminAbout.ctaTitle": "নিচের কল-টু-অ্যাকশন ব্যানার",
  "adminAbout.ctaHint": "WhatsApp যোগাযোগ ও ক্যাটালগ লিংকের ব্যানার।",
  "adminAbout.removeItem": "মুছে ফেলুন",
  "adminAbout.icon": "আইকন",
  "adminAbout.year": "বছর / সময়কাল",
  "adminAbout.valueTitle": "শিরোনাম",
  "adminAbout.valueDesc": "বিবরণ",
  "adminAbout.eyebrow": "ছোট ট্যাগ (Eyebrow)",
  "adminAbout.pageTitle": "পেজের মূল শিরোনাম",
  "adminAbout.pageDescription": "পেজের সংক্ষিপ্ত বিবরণ",
  "adminAbout.yearsBadge": "অভিজ্ঞতার সংখ্যা (যেমন: ৩০+)",
  "adminAbout.yearsLabel": "অভিজ্ঞতার লেবেল (যেমন: বছরের ঐতিহ্য)",
  "adminAbout.storyHeading": "গল্পের শিরোনাম",
  "adminAbout.storyP1": "প্রথম অনুচ্ছেদ",
  "adminAbout.storyP2": "দ্বিতীয় অনুচ্ছেদ",
  "adminAbout.storyP3": "তৃতীয় অনুচ্ছেদ",
  "adminAbout.stat1Value": "প্রথম পরিসংখ্যান মান (যেমন: ১০,০০০+)",
  "adminAbout.stat1Label": "প্রথম পরিসংখ্যান লেবেল (যেমন: সুখী গ্রাহক)",
  "adminAbout.stat2Value": "দ্বিতীয় পরিসংখ্যান মান (যেমন: ৫,০০০+)",
  "adminAbout.stat2Label": "দ্বিতীয় পরিসংখ্যান লেবেল (যেমন: ডিজাইনের সংগ্রহ)",
  "adminAbout.sectionHeading": "সেকশন শিরোনাম",
  "adminAbout.sectionSubtitle": "সেকশন সাবটাইটেল",
  "adminAbout.ctaBannerTitle": "ব্যানার শিরোনাম",
  "adminAbout.ctaBannerDesc": "ব্যানার বিবরণ",
  "adminAbout.englishOptional": "ইংরেজি লেখা (ঐচ্ছিক)",
  "adminAbout.bengaliRequired": "বাংলা লেখা",
  "adminActions.aboutSaved": "আমাদের সম্পর্কে তথ্য সফলভাবে আপডেট হয়েছে।",
  "adminActions.aboutSaveFailed":
    "তথ্য সংরক্ষণ করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",

  "goldRate.title": "আজকের সোনার দর (রাজবলহাট)",
  "goldRate.updated": "প্রতিদিনের বাজার দর",
  "goldRate.24k": "২৪ ক্যারেট সোনা (৯৯.৯%)",
  "goldRate.22k": "২২ ক্যারেট হলমার্ক সোনা (৯১.৬%)",
  "goldRate.18k": "১৮ ক্যারেট সোনা (৭৫.০%)",
  "goldRate.silver": "খাঁটি রুপো (১০০ গ্রাম)",
  "goldRate.calculatorBtn": "সোনার মূল্য ক্যালকুলেটর",
  "goldRate.perGram": "প্রতি গ্রাম",
  "goldRate.note": "*জিএসটি ও মেকিং চার্জ আলাদা। বিশদ তথ্যের জন্য দোকানে যোগাযোগ করুন।",

  "calc.modalTitle": "স্বচ্ছ সোনার মূল্য ও মেকিং ক্যালকুলেটর",
  "calc.subtitle": "স্বচ্ছ হিসাব • জিরো লুকানো খরচ • ১০০% হলমার্ক নিশ্চয়তা",
  "calc.selectKarat": "সোনার ক্যারেট নির্বাচন করুন",
  "calc.weightLabel": "গয়নার আনুমানিক ওজন (গ্রাম)",
  "calc.makingCharge": "মেকিং চার্জ",
  "calc.goldValue": "সোনার মূল দাম:",
  "calc.makingValue": "মেকিং চার্জ:",
  "calc.gstValue": "জিএসটি (৩%):",
  "calc.estTotal": "মোট আনুমানিক মূল্য:",
  "calc.inquireWhatsApp": "এই বাজেটে WhatsApp-এ পরামর্শ নিন",
  "calc.disclaimer": "বি.দ্র.: এই হিসাব আনুমানিক। প্রতিদিনের বাজার দর ও নিখুঁত ওজন অনুযায়ী চূড়ান্ত বিল নির্ধারিত হয়।",

  "concierge.btnLabel": "ভিআইপি সহায়তা",
  "concierge.title": "ভিআইপি জুয়েলারি কনসিয়ার্জ",
  "concierge.greeting": "নমস্কার! অজয় কুমার সানা জুয়েলার্সে আপনাকে স্বাগত।",
  "concierge.subtitle": "গয়না নির্বাচন, কাস্টম অর্ডার বা সোনার দর জানতে আমরা সার্বক্ষণিক প্রস্তুত।",
  "concierge.chatExpert": "জুয়েলারি বিশেষজ্ঞের সাথে চ্যাট",
  "concierge.callStore": "সরাসরি দোকানে ফোন করুন",
  "concierge.checkRate": "আজকের সোনার দর ও ক্যালকুলেটর",
  "concierge.viewSaved": "সংরক্ষিত পছন্দের গয়না",
  "concierge.storeVisit": "দোকানে আসার ঠিকানা ও ম্যাপ",

  "bridalHeritage.eyebrow": "বাঙালির রাজকীয় ঐতিহ্য",
  "bridalHeritage.title": "বাঙালি বিয়ের রাজকীয় সোনার সাজ",
  "bridalHeritage.subtitle": "ঐতিহ্যের সীতাহার থেকে আধুনিক কানবালা—প্রতিটি বাঙালি কনের স্বপ্নের ব্রাইডাল কালেকশন।",
  "bridalHeritage.sitahar": "সীতাহার ও কণ্ঠহার",
  "bridalHeritage.sitaharDesc": "অভিজাত কারিগরির সুদৃশ্য সীতাহার ও চওড়া রাজকীয় নেকলেস সেট।",
  "bridalHeritage.kanbala": "কানবালা ও ঝুমকো",
  "bridalHeritage.kanbalaDesc": "ময়ূর ও কলকা মোটিফের ঐতিহ্যবাহী কানবালা ও নিখুঁত ঝুমকো।",
  "bridalHeritage.bala": "সোনার বালা ও বাউটি",
  "bridalHeritage.balaDesc": "ঘন খাঁটি সোনার বালা, বাউটি ও রত্নখচিত চুড়ির চিরায়ত রূপ।",
  "bridalHeritage.ratanchur": "রতনচূড় ও আংটি",
  "bridalHeritage.ratanchurDesc": "কনের হাতের শোভা বাড়াতে সূক্ষ্ম কাজের রতনচূড় ও রাজকীয় আংটি।",
  "bridalHeritage.consultBtn": "ব্রাইডাল জুয়েলারি স্পেশাল বুকিং",

  "testimonials.eyebrow": "গ্রাহকদের ভালোবাসা ও আস্থা",
  "testimonials.title": "প্রজন্মের পর প্রজন্ম যারা আমাদের বেছে নেন",
  "testimonials.subtitle": "হুগলি ও বাংলার হাজারো পরিবারের অটুট আস্থা ও তৃপ্তির কথা।",
  "testimonials.verified": "যাচাইকৃত গ্রাহক",

  "purityAssurance.eyebrow": "১০০% হলমার্ক নিশ্চয়তা",
  "purityAssurance.title": "খাঁটি সোনার বিশুদ্ধতা ও সরকারি নিশ্চয়তা",
  "purityAssurance.subtitle": "প্রত্যেকটি গয়নায় রয়েছে ব্যুরো অব ইন্ডিয়ান স্ট্যান্ডার্ডস (BIS) অনুমোদিত ত্রিভুজ চিহ্ন, ২২K৯১৬ বিশুদ্ধতার প্রমাণ ও ইউনিক ৬ সংখ্যার HUID কোড।",
  "purityAssurance.bisHuid": "৬ সংখ্যার ইউনিক HUID কোড",
  "purityAssurance.bisHuidDesc": "প্রত্যেক গহনার জন্য ইউনিক আলফানিউমেরিক হলমার্ক আইডেন্টিফায়ার।",
  "purityAssurance.caratometer": "ক্যারেটোমিটার দ্বারা পরীক্ষা",
  "purityAssurance.caratometerDesc": "আধুনিক প্রযুক্তির মাধ্যমে সোনার সূক্ষ্ম বিশুদ্ধতা নিশ্চিতকরণ।",
  "purityAssurance.exchange": "পুরাতন সোনার ১০০% সঠিক মূল্য",
  "purityAssurance.exchangeDesc": "পুরাতন যেকোনো সোনার গয়না বদল করে পান নতুন ডিজাইনের সুবিধা।",
  "purityAssurance.transparent": "স্বচ্ছ বিল ও জিরো হিডেন চার্জ",
  "purityAssurance.transparentDesc": "জিএসটি, মেকিং চার্জ ও খাঁটি সোনার ওজনের স্বচ্ছতম লিখিত হিসাব।",

  "adminGoldRates.title": "দৈনিক সোনার দর",
  "adminGoldRates.subtitle": "প্রতিদিনের সোনার দর ও ওয়েবসাইটে প্রদর্শন নির্ধারণ করুন।",
  "adminGoldRates.showToggle": "ওয়েবসাইটে সোনার দর ও ক্যালকুলেটর দেখান",
  "adminGoldRates.rate24k": "২৪ ক্যারেট সোনা (৯৯.৯%)",
  "adminGoldRates.rate22k": "২২ ক্যারেট হলমার্ক (৯১.৬%)",
  "adminGoldRates.rate18k": "১৮ ক্যারেট সোনা (৭৫.০%)",
  "adminGoldRates.rateSilver": "খাঁটি রুপো (প্রতি গ্রাম)",
  "adminGoldRates.saved": "সোনার দর সফলভাবে সংরক্ষিত হয়েছে।",

  "adminReviews.title": "গ্রাহকদের রিভিউ",
  "adminReviews.subtitle": "ওয়েবসাইটে প্রাপ্ত রিভিউ অনুমোদন করুন এবং প্রদর্শন নিয়ন্ত্রণ করুন।",
  "adminReviews.showToggle": "ওয়েবসাইটে রিভিউ সেকশন দেখান",
  "adminReviews.total": "মোট রিভিউ",
  "adminReviews.approved": "অনুমোদিত",
  "adminReviews.pending": "অপেক্ষমান",
  "adminReviews.approve": "অনুমোদন করুন",
  "adminReviews.unapprove": "লুকান",
  "adminReviews.delete": "মুছে ফেলুন",
  "adminReviews.empty": "কোনো রিভিউ পাওয়া যায়নি।",
  "adminReviews.saved": "রিভিউ সেটিংস আপডেট হয়েছে।",

  "reviewForm.btnLabel": "রিভিউ দিন",
  "reviewForm.title": "একটি রিভিউ দিন",
  "reviewForm.subtitle": "অজয় কুমার সানা জুয়েলার্স নিয়ে আপনার মূল্যবান মতামত শেয়ার করুন।",
  "reviewForm.name": "আপনার নাম",
  "reviewForm.location": "এলাকা / শহর",
  "reviewForm.purchase": "ক্রয়কৃত গয়না",
  "reviewForm.rating": "রেটিং দিন",
  "reviewForm.comment": "আপনার অভিজ্ঞতা ও মন্তব্য",
  "reviewForm.submit": "রিভিউ জমা দিন",
  "reviewForm.submitting": "জমা দেওয়া হচ্ছে...",
  "reviewForm.success": "ধন্যবাদ! আপনার রিভিউ সফলভাবে জমা হয়েছে।",

  "adminContact.title": "যোগাযোগ পেজের কনটেন্ট",
  "adminContact.subtitle": "ফোন, ইমেইল, ঠিকানা ও গুগল ম্যাপের বিবরণ পরিচালনা করুন।",
  "adminContact.secondaryPhone": "দ্বিতীয় / হেল্পলাইন নম্বর",
  "adminContact.email": "দোকানের ইমেইল",
  "adminContact.googleMapsEmbed": "Google Maps Embed URL / Link",
  "adminContact.saved": "যোগাযোগের তথ্য সংরক্ষিত হয়েছে।",
} as const;

export type TranslationKey = keyof typeof bn;
type Dictionary = Record<TranslationKey, string>;

const en: Dictionary = {
  "common.home": "Home",
  "common.products": "Jewellery Collection",
  "common.about": "About Us",
  "common.contact": "Contact",
  "common.admin": "Admin",
  "common.viewAll": "View all",
  "common.details": "Details",
  "common.code": "Code",
  "common.category": "Category",
  "common.price": "Price",
  "common.call": "Call now",
  "common.whatsapp": "WhatsApp",
  "common.search": "Search",
  "common.clear": "Clear",
  "common.cancel": "Cancel",
  "common.save": "Save",
  "common.saving": "Saving...",
  "common.back": "Go back",
  "common.close": "Close",
  "common.loading": "Loading...",
  "common.featured": "Featured",
  "common.outOfStock": "Out of stock",
  "common.inStock": "In stock",
  "common.contactForPrice": "Contact us for price",
  "common.notAvailable": "—",
  "common.edit": "Edit",
  "common.delete": "Delete",
  "common.add": "Add",
  "common.preview": "Preview",
  "common.copy": "Copy link",
  "common.copied": "Copied",
  "common.print": "Print",
  "common.remove": "Remove",
  "common.yes": "Yes",
  "common.no": "No",
  "common.all": "All",
  "common.new": "New",
  "common.email": "Email",
  "common.password": "Password",
  "common.name": "Name",
  "common.phone": "Phone",
  "common.message": "Message",
  "common.required": "required",
  "common.actions": "Actions",
  "common.status": "Status",
  "common.date": "Date",
  "common.order": "Order",
  "common.slug": "Slug",
  "common.image": "Image",
  "common.specification": "Specification",
  "common.description": "Description",
  "common.priceNote": "Price note",
  "common.weightSpec": "Weight / specification",

  "nav.home": "Home",
  "nav.collection": "Jewellery Collection",
  "nav.bridal": "Bridal Jewellery",
  "nav.puja": "Puja Collection",
  "nav.new": "New Arrivals",
  "nav.offer": "Special Offers",
  "nav.about": "About Us",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",
  "nav.jewelryTypes": "Jewellery types",
  "nav.allJewelry": "All jewellery",
  "nav.hallmark": "Hallmark gold assurance",
  "nav.mainAria": "Main navigation",
  "nav.mobileAria": "Mobile navigation",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "nav.adminPanel": "Admin panel",
  "nav.adminAria": "Admin",
  "nav.siteHomeAria": "Homepage",

  "topbar.callAria": "Call",
  "topbar.whatsapp": "WhatsApp",

  "footer.tagline": "Jewellery of trust, a companion for generations",
  "footer.about":
    "Rajbalhat's trusted destination for gold jewellery. We combine hallmark gold, traditional design and modern craftsmanship to make your special day even more special.",
  "footer.quickLinks": "Quick links",
  "footer.collection": "Jewellery collection",
  "footer.address": "Our address",
  "footer.viewMaps": "View on Google Maps",
  "footer.rights": "All rights reserved.",
  "footer.note": "Hallmark gold • A legacy of trust • Rajbalhat, Hooghly",
  "footer.adminPanel": "Admin panel",

  "language.label": "Language",
  "language.bengali": "বাংলা",
  "language.english": "English",
  "language.switchTo": "Change language",

  "hero.location": "Rajbalhat, Hooghly",
  "hero.years": "30+ years of trust",
  "hero.title1": "Ajay Kumar Sana",
  "hero.title2": "Jewellers",
  "hero.tagline": "Jewellery of trust, a companion for generations",
  "hero.description":
    "Your home for gold jewellery built on trust and tradition. Explore our collection of hallmark gold necklaces, bangles, earrings, rings and bridal sets.",
  "hero.viewCollection": "Explore our collection",
  "hero.contactWhatsApp": "Chat on WhatsApp",
  "hero.highlights":
    "100% Hallmark gold • Old gold exchange • Zero-payment WhatsApp inquiry • Rajbalhat",
  "hero.imageAlt":
    "Bengali woman wearing gold jewellery and a traditional jewellery collection",
  "hero.slide1.eyebrow": "Exclusive Bridal Jewellery",
  "hero.slide1.title1": "Royal Bengali",
  "hero.slide1.title2": "Bridal Sets",
  "hero.slide1.tagline": "Timeless Elegance For Your Special Day",
  "hero.slide1.description":
    "Exquisite handcrafted necklaces, sitahars, jhumkas and bangles crafted for unforgettable wedding grandeur.",
  "hero.slide1.cta": "Explore Bridal Collection",
  "hero.slide1.badge":
    "Custom Orders • Master Craftsmanship • Zero-Payment Reservation",
  "hero.slide2.eyebrow": "Festive Celebrations",
  "hero.slide2.title1": "Festive Puja &",
  "hero.slide2.title2": "Occasion Sets",
  "hero.slide2.tagline": "Celebrate Every Milestone In Pure Gold",
  "hero.slide2.description":
    "Auspicious hallmarked gold ornaments designed for Durga Puja, Dhanteras, weddings and cherished family moments.",
  "hero.slide2.cta": "Explore Festive Collection",
  "hero.slide2.badge":
    "Old Gold Exchange • Easy Instalments • Instant WhatsApp Consultation",
  "hero.prevSlide": "Previous slide",
  "hero.nextSlide": "Next slide",
  "hero.slideAria": "Slide {current} of {total}",

  "trust.aria": "Our assurances",
  "trust.purity.title": "Assured purity",
  "trust.purity.subtitle": "Hallmark gold",
  "trust.design.title": "Modern & traditional",
  "trust.design.subtitle": "Designs",
  "trust.exchange.title": "Old gold",
  "trust.exchange.subtitle": "Exchange facility",
  "trust.emi.title": "Easy instalment buying",
  "trust.emi.subtitle": "(EMI)",
  "trust.delivery.title": "Safe delivery",
  "trust.delivery.subtitle": "(select areas)",

  "services.title": "Our special services",
  "services.subtitle":
    "We are here to make buying jewellery simple, transparent and enjoyable.",
  "services.exchange.title": "Old gold exchange",
  "services.exchange.description": "Exchange old jewellery for something new",
  "services.custom.title": "Custom design",
  "services.custom.description": "Jewellery made to your taste",
  "services.booking.title": "Zero-payment inquiry & booking",
  "services.booking.description":
    "Inquire or reserve designs on WhatsApp with zero upfront payment",
  "services.emi.title": "EMI facility",
  "services.emi.description": "Buy jewellery in easy instalments",

  "stats.customers.value": "10,000+",
  "stats.customers.label": "Happy customers",
  "stats.years.value": "30+ years",
  "stats.years.label": "A legacy of trust",
  "stats.designs.value": "5,000+",
  "stats.designs.label": "Designs in our collection",
  "stats.offers.value": "Regular",
  "stats.offers.label": "Special offers",

  "categoryGrid.title": "Our jewellery collection",
  "categoryGrid.subtitle":
    "Every piece is crafted with care and love, blending tradition with modern taste.",
  "categoryGrid.empty":
    "A new collection is coming soon. Please check back in a little while.",
  "categoryGrid.viewAll": "View the full collection",

  "collections.badge": "Special collection",
  "collections.bridal.title": "Bridal jewellery collection",
  "collections.bridal.description": "Special jewellery for your special day",
  "collections.bridal.cta": "View now",
  "collections.puja.title": "Puja collection",
  "collections.puja.description": "Special designs for Durga Puja",
  "collections.puja.cta": "View collection",

  "aboutSection.title": "About us",
  "aboutSection.years": "30+",
  "aboutSection.yearsLabel": "years of trust",
  "aboutSection.location": "Rajbalhat, Hooghly",
  "aboutSection.p1":
    "Rajbalhat's trusted and well-known gold jewellery house. For more than three decades we have brought our customers a unique collection that combines pure gold, modern design and fine craftsmanship.",
  "aboutSection.p2":
    "From bridal and puja jewellery to everyday pieces and special gifts, you will find a carefully selected design for every occasion. We also offer old gold exchange, custom design and easy instalments.",
  "aboutSection.badges.purity.title": "Pure gold & hallmark",
  "aboutSection.badges.purity.description": "Purity assured in every piece",
  "aboutSection.badges.craft.title": "Experienced artisans",
  "aboutSection.badges.craft.description": "Designs made by skilled hands",
  "aboutSection.badges.service.title": "Trusted customer care",
  "aboutSection.badges.service.description": "30+ years of trust and relationships",
  "aboutSection.badges.local.title": "A familiar name in Rajbalhat",
  "aboutSection.badges.local.description": "Your neighbourhood's trusted jeweller",
  "aboutSection.learnMore": "Learn more",
  "aboutSection.imageAlt": "Ajay Kumar Sana Jewellers storefront",

  "daily.newFilter": "New filter",
  "daily.title": "Lightweight",
  "daily.description":
    "Comfortable, delicate gold jewellery for everyday wear, the office or gifting.",
  "daily.point1": "Lightweight designs, usually up to 18 grams",
  "daily.point2": "Perfect for office, everyday and gifting",
  "daily.point3": "Ask in store for current gold rate and making charges",
  "daily.cta": "View lightweight pieces",
  "daily.available": "{count} lightweight pieces available now",
  "daily.sectionTitle": "Everyday lightweight jewellery",
  "daily.sectionSubtitle":
    "Carefully chosen light designs that are easy to wear—take a look.",
  "daily.viewAll": "View all",
  "daily.empty": "New lightweight designs will be added soon.",

  "offer.badge": "Special offer",
  "offer.fallback":
    "Special discounts on the new collection and old gold exchange",
  "offer.subtitle": "Contact us today for more details.",
  "offer.cta": "View the new collection",

  "homeShowcase.featured.title": "Featured jewellery",
  "homeShowcase.featured.subtitle":
    "A selection of special designs from our collection that you can add to your shortlist.",
  "homeShowcase.featured.cta": "All featured pieces",
  "homeShowcase.new.title": "New arrivals",
  "homeShowcase.new.subtitle":
    "Discover our latest designs—each piece crafted with care and hallmarked.",
  "homeShowcase.new.cta": "All new arrivals",
  "homeShowcase.empty": "New jewellery will be added to this section soon.",

  "products.breadcrumbHome": "Home",
  "products.breadcrumbCurrent": "Jewellery collection",
  "products.eyebrow": "Ajay Kumar Sana Jewellers",
  "products.title": "Our jewellery collection",
  "products.description":
    "Explore our complete collection of traditional and modern hallmark gold designs. Find your favourite by category, name or code.",
  "products.all": "All jewellery",
  "products.featured": "Featured",
  "products.daily": "Lightweight",
  "products.dailyInfo":
    "Lightweight jewellery chosen for everyday wear, the office or gifting—usually up to 18 grams. You will also find light sets and smaller pieces here.",
  "products.categoryCount":
    "{count} categories • Filter by jewellery type",
  "products.categoryFilterHint": "Filter by jewellery type",
  "products.sortLabel": "Sort:",
  "products.sortNew": "Newest first",
  "products.sortFeatured": "Featured first",
  "products.sortAria": "Sort jewellery",
  "products.resultCount": "{count} pieces found",
  "products.resultCountDaily": "{count} lightweight pieces found",
  "products.searchChip": "Search: “{query}”",
  "products.featuredChip": "Featured",
  "products.dailyChip": "Lightweight",
  "products.clearFilters": "Clear filters",
  "products.emptyTitle": "No jewellery found",
  "products.emptyDescription":
    "There are no pieces matching that name, code or category. Try another search or view the full collection.",
  "products.emptyDailyTitle": "No lightweight jewellery in this filter",
  "products.emptyDailyNarrow":
    "There are no lightweight pieces in the selected category or search right now. View all lightweight pieces or browse the full collection.",
  "products.emptyDailyNone":
    "No lightweight jewellery is in stock right now. New light designs will be added soon—contact the store for details.",
  "products.showAllDaily": "View all lightweight pieces",
  "products.showAll": "View the full collection",
  "products.phoneticPrefix": "Banglish search",
  "products.phoneticHint": "“{query}” → “{bengali}”",
  "products.phoneticAction": "Search for “{bengali}”",
  "products.searchAria": "Search jewellery",

  "product.notFoundTitle": "Jewellery not found",
  "product.breadcrumbHome": "Home",
  "product.breadcrumbProducts": "Jewellery collection",
  "product.featuredCollection": "Featured collection",
  "product.inStock": "In stock",
  "product.outOfStock": "Out of stock",
  "product.codeLabel": "Product code:",
  "product.priceLabel": "Price",
  "product.priceNote":
    "Price may vary based on the current gold rate and weight.",
  "product.contactForPrice": "Contact us to know the price",
  "product.specLabel": "Specification",
  "product.descriptionTitle": "About this piece",
  "product.bookWhatsApp": "Book on WhatsApp",
  "product.call": "Call now",
  "product.addShortlist": "Add to shortlist",
  "product.addedShortlist": "In your shortlist",
  "product.guarantees.hallmark": "Hallmark gold",
  "product.guarantees.exchange": "Old gold exchange",
  "product.guarantees.emi": "Easy instalments",
  "product.guarantees.delivery": "Safe delivery",
  "product.disclaimer":
    "* No online payment. Contact us on WhatsApp or by phone to confirm booking and price.",
  "product.zeroPaymentTitle": "Zero-payment WhatsApp inquiry & booking",
  "product.zeroPaymentDesc":
    "No upfront online payment required. Connect directly on WhatsApp to check today's gold rate, exact weight, making charges, or reserve for an in-store view at our Rajbalhat showroom.",
  "product.relatedBadge": "From the same collection",
  "product.relatedTitle": "More jewellery to explore",
  "product.viewAll": "View all",
  "product.zoomBadge": "View larger",
  "product.galleryHint":
    "Hover over the image to zoom • Click to open the full image",
  "product.galleryThumbsAria": "More images of the piece",
  "product.galleryThumbAria": "View image {current} of {total}",
  "product.lightboxClose": "Close full image",
  "product.invalid": "Invalid jewellery ID",

  "shortlist.openAria": "Booking list",
  "shortlist.bookingList": "Booking list",
  "shortlist.bookingListAria": "Booking list ({count} pieces)",
  "shortlist.title": "Booking list",
  "shortlist.eyebrow": "Your selection",
  "shortlist.selected": "{count} pieces selected",
  "shortlist.noneSelected": "No pieces selected yet",
  "shortlist.emptyTitle": "Your shortlist is empty",
  "shortlist.emptyDescription":
    "Tap the heart on any piece to add it to your shortlist. You can then send a single booking request on WhatsApp.",
  "shortlist.browse": "Browse the collection",
  "shortlist.removeAria": "Remove {name} from the list",
  "shortlist.removeAllConfirm": "Remove all pieces from the booking list?",
  "shortlist.removeAll": "Remove all pieces",
  "shortlist.noPayment":
    "No online payment. Send your selected list on WhatsApp to request a booking.",
  "shortlist.sendWhatsApp": "Send booking request on WhatsApp",
  "shortlist.more": "View more jewellery",
  "shortlist.close": "Close booking list",
  "shortlist.saved": "In your shortlist",
  "shortlist.addFull": "Add to shortlist",
  "shortlist.addAria": "Add {name} to shortlist",
  "shortlist.removeSavedAria": "Remove {name} from shortlist",
  "shortlist.countAria": "{label} ({count} pieces)",
  "shortlist.favorite": "Shortlist",

  "search.placeholder": "Search jewellery, designs or codes...",
  "search.aria": "Search jewellery",
  "search.clear": "Clear search",
  "search.submit": "Search",
  "search.loading": "Searching...",
  "search.noResults": "No jewellery found. Try another name or code.",
  "search.viewAll": "View all results",
  "search.resultsAria": "Search results",
  "search.phoneticTry": "Search in Bengali: “{bengali}”",
  "search.banglishHint": "You can also search in Banglish: bala, angti, sonar har",

  "inquiry.title": "Ask us directly on WhatsApp",
  "inquiry.description":
    "Fill in the form and your message will open in WhatsApp. No online payment or account is needed.",
  "inquiry.name": "Your name",
  "inquiry.namePlaceholder": "e.g. Sumita Das",
  "inquiry.phone": "Phone number",
  "inquiry.phonePlaceholder": "e.g. 9876543210",
  "inquiry.message": "Your question or message",
  "inquiry.messagePlaceholder":
    "e.g. I would like to know about a bridal gold necklace.",
  "inquiry.send": "Send message on WhatsApp",
  "inquiry.sent":
    "WhatsApp has opened. Press “Send” there to deliver your message. If it did not open, use the WhatsApp button below.",

  "contactPage.eyebrow": "We are here for you",
  "contactPage.title": "Contact",
  "contactPage.description":
    "Reach out to us directly for any jewellery question, booking or custom design.",
  "contactPage.addressTitle": "Store address",
  "contactPage.hoursTitle": "Opening hours",
  "contactPage.phoneTitle": "Phone & WhatsApp",
  "contactPage.hoursNote":
    "Hours may change on special occasions. Please call ahead to confirm.",
  "contactPage.whatsappMessage": "Message on WhatsApp",
  "contactPage.bookingTitle": "Zero-payment WhatsApp inquiry & booking",
  "contactPage.bookingDescription":
    "Inquire about any piece with zero upfront online payment, check hallmark certifications, or schedule a viewing at our Rajbalhat showroom. Old gold exchange and custom orders welcome.",
  "contactPage.browse": "Browse the jewellery collection",
  "contactPage.mapTitle": "Find us on the map",
  "contactPage.openMap": "Open larger map",
  "contactPage.iframeTitle":
    "Rajbalhat, Hooghly — location of Ajay Kumar Sana Jewellers",
  "contactPage.sectionTitle": "Our address & hours",
  "contactPage.viewMaps": "View on Google Maps",

  "aboutPage.eyebrow": "Our identity",
  "aboutPage.title": "About us",
  "aboutPage.description":
    "A unique blend of trust, tradition and craftsmanship—by your side in the heart of Rajbalhat for more than three decades.",
  "aboutPage.years": "30+",
  "aboutPage.yearsLabel": "years of tradition",
  "aboutPage.heading": "Jewellery of trust, a companion for generations",
  "aboutPage.p1":
    "We are more than a jewellery store—we are part of countless Rajbalhat families' special moments. Weddings, annaprashan, puja or gifts: our jewellery is woven into memories of love.",
  "aboutPage.p2":
    "We believe buying jewellery is not just buying gold; it is an emotion, a relationship and a tradition passed from generation to generation. That is why we care for every customer like a member of our family.",
  "aboutPage.p3":
    "Hallmark gold, transparent pricing, skilled craftsmanship and heartfelt service—these four pillars guide everything we do.",
  "aboutPage.customers": "Happy customers",
  "aboutPage.designs": "Designs in our collection",
  "aboutPage.contact": "Contact us",
  "aboutPage.valuesTitle": "Our values",
  "aboutPage.valuesSubtitle":
    "Every piece is made with care; every relationship is built on trust.",
  "aboutPage.value.purity.title": "Purity",
  "aboutPage.value.purity.description":
    "Every piece is made with hallmark-verified gold. Our customers' trust is our greatest asset.",
  "aboutPage.value.craft.title": "Craftsmanship",
  "aboutPage.value.craft.description":
    "Skilled artisans bring Bengal's traditional motifs and modern designs to life.",
  "aboutPage.value.heritage.title": "Heritage",
  "aboutPage.value.heritage.description":
    "For more than three decades, Rajbalhat families have trusted us on their special days.",
  "aboutPage.value.service.title": "Service",
  "aboutPage.value.service.description":
    "Old gold exchange, custom design, booking and easy instalments—all under one roof.",
  "aboutPage.journeyTitle": "Our journey",
  "aboutPage.journeySubtitle":
    "A story of trust, hard work and love across three decades.",
  "aboutPage.journey.start.year": "Beginning",
  "aboutPage.journey.start.title": "Our journey in Rajbalhat",
  "aboutPage.journey.start.description":
    "We began on a small scale. The trust and affection of local families carried us forward.",
  "aboutPage.journey.grow.year": "Growth",
  "aboutPage.journey.grow.title": "A collection of new designs",
  "aboutPage.journey.grow.description":
    "Alongside traditional Bengali jewellery, we added modern designs to enrich the collection.",
  "aboutPage.journey.today.year": "Today",
  "aboutPage.journey.today.title": "Trusted across generations",
  "aboutPage.journey.today.description":
    "With 10,000+ happy customers, 5,000+ designs and three decades of trust, we are here for you.",
  "aboutPage.ctaTitle": "Your special day is our responsibility",
  "aboutPage.ctaDescription":
    "Bridal jewellery, puja jewellery or a custom design—talk to us about the piece you have in mind. We are ready to offer our best advice.",
  "aboutPage.talkWhatsApp": "Talk on WhatsApp",
  "aboutPage.viewCollection": "View collection",
  "aboutPage.imageAlt": "Inside the Ajay Kumar Sana Jewellers store",

  "cmsPage.eyebrow": "Information",
  "cmsPage.lastUpdated": "Last updated:",
  "cmsPage.notFoundTitle": "Page not found",
  "cmsPage.notFoundDescription":
    "There is no published page at this address. It may have been removed or the link is incorrect.",
  "cmsPage.backHome": "Back to home",
  "cmsPage.browseCollection": "Browse the collection",
  "cmsPage.contactCtaTitle": "Need more information?",
  "cmsPage.contactCtaDescription":
    "Contact us for any question, booking request or advice.",
  "cmsPage.contact": "Contact us",
  "cmsPage.readTime": "{count} min read",
  "cmsPage.moreInfo": "More information",
  "cmsPage.moreInfoDescription":
    "Other policies and essential information on this website",
  "cmsPage.helpEyebrow": "Help",
  "cmsPage.information": "Information",

  "faqPage.eyebrow": "Help",
  "faqPage.title": "Frequently Asked Questions",
  "faqPage.subtitle":
    "Answers to the questions customers ask most about jewellery, booking, pricing and old gold exchange—all in one place.",
  "faqPage.searchPlaceholder": "Search questions...",
  "faqPage.searchAria": "Search questions",
  "faqPage.count": "{count} questions",
  "faqPage.noResultsTitle": "No answer found for that question",
  "faqPage.noResultsDescription":
    "Try another word or contact us directly.",
  "faqPage.clearSearch": "Clear search",
  "faqPage.showAnswer": "Show answer",
  "faqPage.hideAnswer": "Hide answer",
  "faqPage.stillTitle": "Didn't find your answer?",
  "faqPage.stillDescription":
    "Call us or send a message on WhatsApp—we will do our best to reply quickly.",
  "faqPage.call": "Call us",
  "faqPage.whatsapp": "Message on WhatsApp",
  "faqPage.browse": "Browse the collection",
  "faqPage.moreInfo": "More information",
  "faqPage.moreInfoDescription":
    "Read our policies and other essential information.",
  "faqPage.helpEyebrow": "Personal help",
  "faqPage.lastUpdated": "Last updated:",
  "faqPage.emptyTitle": "Questions coming soon",
  "faqPage.emptyDescription":
    "There are no published questions right now. We are always happy to help you directly.",

  "qr.pageTitle": "Store QR code",
  "qr.pageDescription":
    "QR code for the Ajay Kumar Sana Jewellers website—scan it at the store counter to browse the full jewellery collection.",
  "qr.scan": "Scan",
  "qr.collection": "Explore our full collection",
  "qr.scanHint": "Scan the QR code with your mobile camera",
  "qr.copy": "Copy link",
  "qr.copied": "Link copied",
  "qr.print": "Print",
  "qr.printHint": "Print this and place it as a stand at the store counter.",
  "qr.howTitle": "How to use",
  "qr.how":
    "Press “Print”, then print on A4 paper and place it as a stand at the store counter. The QR code is generated from the live website address.",
  "qr.back": "Back to the website",
  "qr.storeSince": "Since Rajbalhat",
  "qr.tagline": "Jewellery of trust, a companion for generations",
  "qr.noJs":
    "Enable JavaScript to see the QR image, or enter {url} directly in your browser.",
  "qr.aria": "Store QR code",

  "notFound.badge": "404 • Page not found",
  "notFound.title": "We couldn't find this page",
  "notFound.description":
    "The jewellery or page you are looking for has been moved or the link is incorrect. Please return to the homepage or browse our collection.",
  "notFound.home": "Back to homepage",
  "notFound.products": "Jewellery collection",
  "notFound.help": "Need help? Contact us",

  "error.badge": "Temporary issue",
  "error.title": "Something went wrong",
  "error.description":
    "There was a problem loading this page. Please try again. If the problem continues, let us know on WhatsApp.",
  "error.retry": "Try again",

  "filters.all": "All jewellery",
  "filters.featured": "Featured",
  "filters.daily": "Lightweight",
  "filters.categoryCount":
    "{count} categories • Filter by jewellery type",
  "filters.filterHint": "Filter by jewellery type",
  "filters.sortLabel": "Sort:",
  "filters.sortNew": "Newest first",
  "filters.sortFeatured": "Featured first",
  "filters.sortAria": "Sort jewellery",

  "admin.panel": "Admin panel",
  "admin.navAria": "Admin navigation",
  "admin.viewSite": "View website",
  "admin.qr": "Store QR code",
  "admin.loggedIn": "Signed in",
  "admin.logout": "Log out",
  "admin.menuOpen": "Open admin menu",
  "admin.menuClose": "Close admin menu",
  "admin.eyebrow": "Admin",

  "adminLogin.title": "Admin login",
  "adminLogin.description":
    "Sign in with your Supabase admin account to manage the store.",
  "adminLogin.email": "Email address",
  "adminLogin.password": "Password",
  "adminLogin.showPassword": "Show password",
  "adminLogin.hidePassword": "Hide password",
  "adminLogin.submit": "Sign in to admin panel",
  "adminLogin.invalid": "Incorrect email or password. Please try again.",
  "adminLogin.failed": "Could not sign in. Please try again shortly.",
  "adminLogin.forgot":
    "Forgot your password? Reset it from the Supabase dashboard.",
  "adminLogin.backToSite": "Back to site",
  "adminLogin.website": "Return to website",
  "adminLogin.storeManagement": "Store management",
  "adminLogin.heroTitle": "Your jewellery collection, under your control",
  "adminLogin.heroDescription":
    "Add products, upload images, update stock and manage store details—all in one place.",
  "adminLogin.featureProducts": "Simple product management",
  "adminLogin.featureImages": "Automatic image optimisation",
  "adminLogin.featureAuth": "Secure Supabase authentication",

  "adminProducts.title": "Product management",
  "adminProducts.subtitle":
    "{products} products • {categories} categories • {unavailable} out of stock",
  "adminProducts.add": "Add new product",
  "adminProducts.saved": "Product saved successfully.",
  "adminProducts.searchPlaceholder": "Search by name or code...",
  "adminProducts.searchAria": "Search products",
  "adminProducts.search": "Search",
  "adminProducts.clear": "Clear",
  "adminProducts.noCategories": "There are no categories yet.",
  "adminProducts.addCategory": "Add a category",
  "adminProducts.noCategoriesSuffix":
    "Create a category before adding a new product.",
  "adminProducts.emptySearchTitle": "No products found",
  "adminProducts.emptyTitle": "No products added yet",
  "adminProducts.emptySearchDescription":
    "No products match that name or code. Try another search.",
  "adminProducts.emptyDescription":
    "Add your first product to start building your online collection.",
  "adminProducts.showAll": "View all products",
  "adminProducts.tableProduct": "Product",
  "adminProducts.tableCategory": "Category",
  "adminProducts.tablePrice": "Price",
  "adminProducts.tableStock": "Stock",
  "adminProducts.tableAdded": "Added",
  "adminProducts.tableActions": "Actions",
  "adminProducts.featuredAria": "Featured",
  "adminProducts.editAria": "Edit {name}",
  "adminProducts.editTitle": "Edit",
  "adminProducts.priceMissing": "Price not listed",

  "productForm.back": "Back to product list",
  "productForm.createTitle": "Add new product",
  "productForm.editTitle": "Edit product",
  "productForm.description":
    "Enter the jewellery details in Bengali. Images are optimised automatically.",
  "productForm.cancel": "Cancel",
  "productForm.save": "Save",
  "productForm.uploading": "Uploading image...",
  "productForm.saved": "Saved successfully.",
  "productForm.basicInfo": "Basic information",
  "productForm.bnSection": "Bengali content",
  "productForm.enSection": "English content",
  "productForm.titleLabel": "Jewellery name (Bengali)",
  "productForm.titlePlaceholder": "e.g. Royal gold necklace",
  "productForm.titleEnLabel": "Jewellery name (English)",
  "productForm.titleEnPlaceholder": "e.g. Royal gold necklace",
  "productForm.codeLabel": "Product code",
  "productForm.codeHint": "Use English letters, numbers and hyphens.",
  "productForm.categoryLabel": "Category",
  "productForm.categoryPlaceholder": "Select a category",
  "productForm.specLabel": "Weight / specification (Bengali)",
  "productForm.specPlaceholder": "২২ ক্যারেট হলমার্ক সোনা • ওজন ১৮.৫ গ্রাম",
  "productForm.specEnLabel": "Weight / specification (English)",
  "productForm.specEnPlaceholder": "22K hallmark gold • 18.5 g",
  "productForm.priceLabel": "Price note (Bengali)",
  "productForm.pricePlaceholder": "₹১,২০,০০০ (আনুমানিক)",
  "productForm.priceEnLabel": "Price note (English)",
  "productForm.priceEnPlaceholder": "₹1,20,000 (approximate)",
  "productForm.priceHint":
    "Shown on the product card. Leave blank to display “Contact us for price”.",
  "productForm.descriptionLabel": "Description (Bengali)",
  "productForm.descriptionPlaceholder":
    "গয়নার ডিজাইন, কারিগরি, উপাদান ও অন্যান্য তথ্য লিখুন...",
  "productForm.descriptionEnLabel": "Description (English)",
  "productForm.descriptionEnPlaceholder":
    "Describe the design, craftsmanship, materials and other details...",
  "productForm.enHint":
    "If English is left blank, the Bengali text is shown in English mode.",
  "productForm.publishing": "Publishing & stock",
  "productForm.availableTitle": "In stock",
  "productForm.availableDescription":
    "When off, this product will not appear on the public website.",
  "productForm.featuredTitle": "Show as featured",
  "productForm.featuredDescription":
    "Appears in the “Featured jewellery” section on the homepage.",
  "productForm.imageTitle": "Main image",
  "productForm.imageDescription":
    "Use a clear, well-lit photo. Images are automatically compressed to WebP before upload.",
  "productForm.galleryTitle": "Additional angle images",
  "productForm.galleryDescription":
    "Let customers see the piece from every side—add front, side, close-up and back shots. Images added first are shown first.",
  "productForm.galleryAdd": "Add image",
  "productForm.galleryRemove": "Remove image",
  "productForm.galleryEmpty":
    "No extra images yet. Add multiple angles so customers can see the piece from every side.",
  "productForm.gallerySaveHint":
    "Extra images are updated as soon as you save the product.",
  "productForm.tipsTitle": "Tips",
  "productForm.tip1": "The product code must be unique.",
  "productForm.tip2":
    "Add names and descriptions in both Bengali and English so every customer understands.",
  "productForm.tip3": "A darker background makes the gold colour stand out.",
  "productForm.imageRequired": "Please upload a jewellery image",

  "adminCategories.title": "Category management",
  "adminCategories.subtitle":
    "{count} categories • {active} visible on the website",
  "adminCategories.addTitle": "Add a new category",
  "adminCategories.addDescription":
    "Enter the category name in both Bengali and English, plus an English slug (used in the URL).",
  "adminCategories.name": "Name (Bengali)",
  "adminCategories.namePlaceholder": "e.g. নেকলেস",
  "adminCategories.nameEn": "Name (English)",
  "adminCategories.nameEnPlaceholder": "e.g. Necklace",
  "adminCategories.slug": "Slug",
  "adminCategories.slugHint": "Lowercase English letters, numbers and hyphens only",
  "adminCategories.add": "Add",
  "adminCategories.orderHint": "New categories are added at the end of the list; reorder them later with the arrow buttons.",
  "adminCategories.emptyTitle": "No categories yet",
  "adminCategories.emptyDescription":
    "Add your first category using the form above. For example: necklace, bangles, earrings, rings, bracelets or mangalsutra.",
  "adminCategories.tableOrder": "Order",
  "adminCategories.tableCategory": "Category",
  "adminCategories.tableSlug": "Slug",
  "adminCategories.tableProducts": "Products",
  "adminCategories.tableStatus": "Status",
  "adminCategories.tableActions": "Actions",
  "adminCategories.visible": "Visible",
  "adminCategories.hidden": "Hidden",
  "adminCategories.tips": "Tips:",
  "adminCategories.tipText":
    "Use the arrow buttons to change category order. Hidden categories do not appear in website navigation or filters, but old links keep working. The six main homepage cards prioritise the necklace, bala, earrings, rings, churi and mangalsutra slugs.",
  "adminCategories.linkLabel": "Category link:",
  "adminCategories.productCount": "{count}",
  "adminCategories.productCountLabel": "{count} products",
  "adminCategories.moveUp": "Move {name} up",
  "adminCategories.moveDown": "Move {name} down",
  "adminCategories.hide": "Hide {name}",
  "adminCategories.show": "Show {name}",
  "adminCategories.delete": "Delete {name}",
  "adminCategories.deleteConfirm":
    "Delete the “{name}” category permanently?",
  "adminCategories.hasProducts":
    "This category contains products. Move or delete those products first.",
  "adminCategories.actionFailed": "The action could not be completed.",

  "adminOffers.title": "Offers & promotions",
  "adminOffers.subtitle":
    "Offers added here appear on the homepage. Only active offers are shown on the website.",
  "adminOffers.addTitle": "Add a new offer",
  "adminOffers.addDescription":
    "Enter the offer title and description in Bengali and (optionally) English. You can add an image and a link.",
  "adminOffers.emptyTitle": "No offers yet",
  "adminOffers.emptyDescription":
    "Add your first offer using the form above. For example: Durga Puja special discount, extra value on old gold exchange.",
  "adminOffers.count": "{count} offers • {active} active",
  "adminOffers.titleBn": "Title (Bengali)",
  "adminOffers.titleBnPlaceholder": "দুর্গাপূজা বিশেষ ছাড়",
  "adminOffers.titleEn": "Title (English)",
  "adminOffers.titleEnPlaceholder": "Durga Puja special discount",
  "adminOffers.descriptionBn": "Description (Bengali)",
  "adminOffers.descriptionEn": "Description (English)",
  "adminOffers.hrefLabel": "Link (optional)",
  "adminOffers.hrefHint": "e.g. /products?category=bridal or /contact",
  "adminOffers.href": "Link",
  "adminOffers.image": "Offer image (optional)",
  "adminOffers.imageHint": "Use a wide image. Without an image, only the text is shown.",
  "adminOffers.uploadImage": "Upload image",
  "adminOffers.changeImage": "Change image",
  "adminOffers.removeImage": "Remove image",
  "adminOffers.add": "Add offer",
  "adminOffers.save": "Save offer",
  "adminOffers.edit": "Edit",
  "adminOffers.delete": "Delete offer",
  "adminOffers.deleteConfirm": "Delete this offer permanently?",
  "adminOffers.hide": "Hide offer",
  "adminOffers.show": "Activate offer",
  "adminOffers.moveUp": "Move offer up",
  "adminOffers.moveDown": "Move offer down",
  "adminOffers.active": "Active",
  "adminOffers.inactive": "Inactive",
  "adminOffers.actionFailed": "The action could not be completed.",

  "adminSettings.title": "Store settings",
  "adminSettings.subtitle":
    "This information is used across the website—header, footer, contact page and WhatsApp links.",
  "adminSettings.storeInfo": "Store information",
  "adminSettings.storeName": "Store name",
  "adminSettings.whatsapp": "WhatsApp number",
  "adminSettings.whatsappHint":
    "Include the country code (e.g. 91...) or enter a 10-digit number.",
  "adminSettings.openingHours": "Opening hours",
  "adminSettings.openingHoursPlaceholder": "Open daily: 10 AM – 8 PM",
  "adminSettings.address": "Address",
  "adminSettings.addressPlaceholder": "Rajbalhat, Hooghly, West Bengal",
  "adminSettings.offerText": "Offer text",
  "adminSettings.offerPlaceholder":
    "Special discounts on the new collection and old gold exchange",
  "adminSettings.offerHint":
    "Shown in the homepage offer banner. Leave blank to use the default text.",
  "adminSettings.heroTitle": "Homepage hero slider",
  "adminSettings.heroDescription":
    "Edit the slider at the top of the homepage here. Change each slide's image, heading, description and button text. Use Preview to view the website.",
  "adminSettings.slideAddTitle": "Add a new slide",
  "adminSettings.slideAddDescription":
    "Upload an image and enter the Bengali text. If the English text is left blank, the Bengali text is shown in English mode.",
  "adminSettings.slidesEmpty":
    "No slides yet. Add the first slide using the form above.",
  "adminSettings.slideCount": "{count} slides • {active} visible",
  "adminSettings.slideNumber": "Slide {number}",
  "adminSettings.slideHiddenBadge": "Hidden",
  "adminSettings.image": "Image",
  "adminSettings.imageRequired": "Upload a slide image",
  "adminSettings.uploadImage": "Upload image",
  "adminSettings.changeImage": "Change image",
  "adminSettings.removeImage": "Remove image",
  "adminSettings.imageHint":
    "Use a wide image (16:9 or wider). The text sits on the right, so the main subject looks best on the left.",
  "adminSettings.slideLink": "Button link (where it goes)",
  "adminSettings.slideLinkHint":
    "For example: /products, /products?category=bridal or /contact",
  "adminSettings.bnFields": "Bengali text",
  "adminSettings.enFields": "English text (optional)",
  "adminSettings.eyebrow": "Top small tag",
  "adminSettings.eyebrowPlaceholder": "Exclusive Bridal Jewellery",
  "adminSettings.title1": "Heading — first line",
  "adminSettings.title2": "Heading — second line (optional)",
  "adminSettings.tagline": "Tagline",
  "adminSettings.slideDescription": "Description",
  "adminSettings.badge": "Bottom small text",
  "adminSettings.ctaLabel": "Button text",
  "adminSettings.addSlide": "Add slide",
  "adminSettings.saveSlide": "Save slide",
  "adminSettings.editSlide": "Edit",
  "adminSettings.moveUp": "Move slide up",
  "adminSettings.moveDown": "Move slide down",
  "adminSettings.hideSlide": "Hide slide",
  "adminSettings.showSlide": "Show slide",
  "adminSettings.deleteSlide": "Delete slide",
  "adminSettings.deleteSlideConfirm": "Delete this slide permanently?",
  "adminSettings.slideActionFailed": "The action could not be completed.",
  "adminSettings.slideNoImage": "No image",
  "adminSettings.logoTitle": "Store logo",
  "adminSettings.logoDescription":
    "Upload a custom store logo. If empty, the default royal AKSJ emblem will be displayed.",
  "adminSettings.logoUrl": "Logo URL",
  "adminSettings.uploadLogo": "Upload logo",
  "adminSettings.removeLogo": "Remove custom logo",
  "adminSettings.defaultLogo": "Default AKSJ emblem in use",
  "adminSettings.logoPreviewAlt": "Store logo preview",
  "adminSettings.logoHint":
    "Recommended: Square format (512×512 or similar), transparent PNG or WebP.",
  "adminSettings.uploading": "Uploading...",
  "adminSettings.save": "Save settings",
  "adminSettings.saveHint":
    "Saving updates every page of the website with the latest information.",
  "adminSettings.lastUpdated": "Last updated:",
  "adminSettings.viewSite": "View changes on the website",
  "adminSettings.saved": "Store settings saved.",

  "adminPages.title": "Content pages",
  "adminPages.subtitle":
    "Create and edit custom website pages—such as the privacy policy, terms and booking policy.",
  "adminPages.addTitle": "Add a new page",
  "adminPages.addDescription":
    "Enter the page title, URL slug and content. Publish it to make it visible on the website immediately.",
  "adminPages.emptyTitle": "No pages yet",
  "adminPages.emptyDescription":
    "Add your first content page—for example a privacy policy or terms.",
  "adminPages.count": "{count} pages • {published} published",
  "adminPages.slug": "URL slug",
  "adminPages.slugHint":
    "Use lowercase English letters, numbers and hyphens only. Example: privacy-policy",
  "adminPages.slugPlaceholder": "privacy-policy",
  "adminPages.titleBn": "Title (Bengali)",
  "adminPages.titleBnPlaceholder": "গোপনীয়তা নীতি",
  "adminPages.titleEn": "Title (English)",
  "adminPages.titleEnPlaceholder": "Privacy Policy",
  "adminPages.contentBn": "Content (Bengali)",
  "adminPages.contentEn": "Content (English)",
  "adminPages.contentHint":
    "Use the editor toolbar to add headings, lists, links and tables.",
  "adminPages.contentEnHint":
    "Leave empty to show the Bengali content on the English site.",
  "adminPages.metaBn": "SEO description (Bengali)",
  "adminPages.metaEn": "SEO description (English)",
  "adminPages.metaHint":
    "Maximum 300 characters. Leave empty to generate a summary from the content.",
  "adminPages.published": "Published",
  "adminPages.publishedHint": "A published page is visible on the website.",
  "adminPages.showInFooter": "Show in footer",
  "adminPages.showInFooterHint":
    "Add a link to this page in the website footer.",
  "adminPages.save": "Save page",
  "adminPages.add": "Add page",
  "adminPages.edit": "Edit",
  "adminPages.delete": "Delete page",
  "adminPages.deleteConfirm": "Delete this page permanently?",
  "adminPages.publish": "Publish page",
  "adminPages.unpublish": "Unpublish page",
  "adminPages.moveUp": "Move page up",
  "adminPages.moveDown": "Move page down",
  "adminPages.active": "Published",
  "adminPages.inactive": "Unpublished",
  "adminPages.footerBadge": "Footer",
  "adminPages.view": "View page",
  "adminPages.actionFailed": "The action could not be completed.",
  "adminPages.lastUpdated": "Last updated:",
  "adminPages.editorLoading": "Loading editor...",
  "adminPages.editorAria": "Rich text editor",
  "adminPages.newPage": "New page",
  "adminPages.createTitle": "Create a new page",
  "adminPages.createSubtitle":
    "Create a page with a title and content. Publish it to make it visible on the website immediately.",
  "adminPages.editTitle": "Edit page",
  "adminPages.editSubtitle":
    "Update the content and settings, then save your changes.",
  "adminPages.backToList": "Back to all pages",
  "adminPages.saved": "Page saved.",
  "adminPages.created": "The new page has been created.",
  "adminPages.notFoundTitle": "Page not found",
  "adminPages.notFoundDescription":
    "There is no page with this id. It may have been deleted.",
  "adminPages.statsTotal": "Total pages",
  "adminPages.statsPublished": "Published",
  "adminPages.statsDraft": "Drafts",
  "adminPages.statsFooter": "Footer links",
  "adminPages.searchPlaceholder": "Search pages by name or slug",
  "adminPages.noResults": "No pages found",
  "adminPages.noResultsHint":
    "Try another name or create a new page.",
  "adminPages.tabBn": "বাংলা",
  "adminPages.tabEn": "English",
  "adminPages.bnSectionTitle": "Bengali content",
  "adminPages.bnSectionHint":
    "This text is shown when Bengali is selected on the website.",
  "adminPages.enSectionTitle": "English content",
  "adminPages.enSectionHint":
    "Leave empty to show the Bengali content on the English site.",
  "adminPages.settingsTitle": "Page settings",
  "adminPages.publishTitle": "Publishing",
  "adminPages.linkTitle": "Public link",
  "adminPages.linkDescription":
    "The address where visitors will find this page.",
  "adminPages.regenerateSlug": "Generate from title",
  "adminPages.viewLive": "View live page",
  "adminPages.seoTitle": "SEO",
  "adminPages.seoDescription":
    "The summary shown in search results and social shares.",
  "adminPages.contentPlaceholder": "Write the page content here...",
  "adminPages.statusLabel": "Status",
  "adminPages.titleLabel": "Page title",
  "adminPages.helpTitle": "Writing tips",
  "adminPages.helpTip1":
    "Keep the title short and clear—it appears in menus and SEO.",
  "adminPages.helpTip2":
    "Break long sections into H2/H3 headings so they are easy to scan.",
  "adminPages.helpTip3":
    "Add useful links and lists, and check the page on mobile.",
  "adminPages.actions": "Actions",
  "adminPages.draftBadge": "Draft",
  "adminPages.emptyHint": "Create your first content page",
  "adminPages.slugLabel": "Slug",
  "adminPages.slugAutoHint": "Generated automatically from the title",

  "adminFaqs.title": "Frequently asked questions",
  "adminFaqs.subtitle":
    "Manage the questions and answers customers ask most, in Bengali and English. They appear in an accordion on the /faq page.",
  "adminFaqs.count": "{count} questions • {active} active",
  "adminFaqs.addTitle": "New question",
  "adminFaqs.emptyTitle": "No questions yet",
  "adminFaqs.emptyDescription":
    "Add your first question and answer—for example about hallmarking, old gold exchange or booking.",
  "adminFaqs.statsTotal": "Total questions",
  "adminFaqs.statsActive": "Active",
  "adminFaqs.searchPlaceholder": "Search questions",
  "adminFaqs.noResults": "No questions found",
  "adminFaqs.noResultsHint":
    "Try another word or add a new question.",
  "adminFaqs.newPage": "New question",
  "adminFaqs.createTitle": "Add a new question",
  "adminFaqs.createSubtitle":
    "Write the question and answer in both languages. Keep it active to show it on the /faq page immediately.",
  "adminFaqs.editTitle": "Edit question",
  "adminFaqs.editSubtitle":
    "Update the question, answer and visibility.",
  "adminFaqs.back": "Back to the question list",
  "adminFaqs.contentTitle": "Question and answer",
  "adminFaqs.contentSubtitle":
    "Use a short question and a clear, plain-language answer.",
  "adminFaqs.bnSection": "Bengali question and answer",
  "adminFaqs.enSection": "English question and answer",
  "adminFaqs.questionBn": "Question (Bengali)",
  "adminFaqs.questionEn": "Question (English)",
  "adminFaqs.answerBn": "Answer (Bengali)",
  "adminFaqs.answerEn": "Answer (English)",
  "adminFaqs.questionBnPlaceholder": "e.g. গয়না কি হলমার্কযুক্ত?",
  "adminFaqs.questionEnPlaceholder": "e.g. Is the jewellery hallmarked?",
  "adminFaqs.answerBnPlaceholder":
    "Write a direct, simple and informative answer to the customer's question.",
  "adminFaqs.answerEnPlaceholder":
    "Write a direct, simple and informative answer.",
  "adminFaqs.questionHint": "Maximum 300 characters",
  "adminFaqs.answerHint": "Maximum 5,000 characters • new lines allowed",
  "adminFaqs.visibilityTitle": "Visibility",
  "adminFaqs.active": "Active",
  "adminFaqs.inactive": "Inactive",
  "adminFaqs.activeHint":
    "Active questions are visible on the /faq page of the website.",
  "adminFaqs.edit": "Edit",
  "adminFaqs.delete": "Delete question",
  "adminFaqs.deleteConfirm": "Delete this question permanently?",
  "adminFaqs.publish": "Activate question",
  "adminFaqs.hide": "Deactivate question",
  "adminFaqs.moveUp": "Move question up",
  "adminFaqs.moveDown": "Move question down",
  "adminFaqs.save": "Save question",
  "adminFaqs.add": "Add question",
  "adminFaqs.saved": "Question saved.",
  "adminFaqs.added": "New question added.",
  "adminFaqs.notFoundTitle": "Question not found",
  "adminFaqs.notFoundDescription":
    "There is no question with this id. It may have been deleted.",
  "adminFaqs.actionFailed": "The action could not be completed.",
  "adminFaqs.tipsTitle": "Tips for a good FAQ",
  "adminFaqs.tip1":
    "Write the question in the same words customers use when they ask it.",
  "adminFaqs.tip2":
    "Answer directly in the first sentence, then add the details.",
  "adminFaqs.tip3":
    "Add an English version so English-speaking customers can read it too.",
  "adminFaqs.answerPreview": "Answer preview",
  "adminActions.invalidHeroSlideId": "The slide id is not valid.",
  "adminActions.heroSlideNotFound": "The slide was not found.",
  "adminActions.heroSlideFetchFailed": "The slide data could not be loaded.",
  "adminActions.heroSlideAddFailed":
    "The slide could not be added. Please try again.",
  "adminActions.heroSlideAdded": "New slide added.",
  "adminActions.heroSlideSaved": "Slide saved.",
  "adminActions.heroSlideSaveFailed":
    "The slide could not be saved. Please try again.",
  "adminActions.heroSlideToggleFailed":
    "The slide visibility could not be changed.",
  "adminActions.heroSlideVisible": "The slide is now visible.",
  "adminActions.heroSlideHidden": "The slide has been hidden.",
  "adminActions.heroSlideListFailed": "The slide list could not be loaded.",
  "adminActions.heroSlideMoveFailed": "The slide order could not be changed.",
  "adminActions.heroSlideOrderUpdated": "The slide order was updated.",
  "adminActions.heroSlideDeleteFailed": "The slide could not be deleted.",
  "adminActions.heroSlideDeleted": "The slide has been deleted.",
  "adminActions.invalidOfferId": "The offer id is not valid.",
  "adminActions.offerNotFound": "The offer was not found.",
  "adminActions.offerFetchFailed": "The offer data could not be loaded.",
  "adminActions.offerAdded": "New offer added.",
  "adminActions.offerAddFailed":
    "The offer could not be added. Please try again.",
  "adminActions.offerSaved": "Offer saved.",
  "adminActions.offerSaveFailed":
    "The offer could not be saved. Please try again.",
  "adminActions.offerToggleFailed": "The offer status could not be changed.",
  "adminActions.offerActivated": "The offer is now active.",
  "adminActions.offerDeactivated": "The offer has been deactivated.",
  "adminActions.offerListFailed": "The offer list could not be loaded.",
  "adminActions.offerMoveFailed": "The offer order could not be changed.",
  "adminActions.offerOrderUpdated": "The offer order was updated.",
  "adminActions.offerDeleteFailed": "The offer could not be deleted.",
  "adminActions.offerDeleted": "The offer has been deleted.",
  "adminActions.invalidCmsPageId": "The page id is not valid.",
  "adminActions.cmsPageNotFound": "The page was not found.",
  "adminActions.cmsPageFetchFailed": "The page data could not be loaded.",
  "adminActions.cmsPageAdded": "New page added.",
  "adminActions.cmsPageAddFailed":
    "The page could not be added. Please try again.",
  "adminActions.cmsPageSaved": "Page saved.",
  "adminActions.cmsPageSaveFailed":
    "The page could not be saved. Please try again.",
  "adminActions.cmsPageToggleFailed":
    "The page status could not be changed.",
  "adminActions.cmsPagePublished": "The page is now published.",
  "adminActions.cmsPageUnpublished": "The page has been unpublished.",
  "adminActions.cmsPageListFailed": "The page list could not be loaded.",
  "adminActions.cmsPageMoveFailed": "The page order could not be changed.",
  "adminActions.cmsPageOrderUpdated": "The page order was updated.",
  "adminActions.cmsPageDeleteFailed": "The page could not be deleted.",
  "adminActions.cmsPageDeleted": "The page has been deleted.",
  "adminActions.cmsDuplicateSlug":
    "This slug is already in use. Please choose another slug.",
  "adminActions.cmsDuplicateSlugField": "This slug is already in use",
  "adminActions.invalidFaqId": "The question id is not valid.",
  "adminActions.faqNotFound": "The question was not found.",
  "adminActions.faqFetchFailed": "The question data could not be loaded.",
  "adminActions.faqAdded": "New question added.",
  "adminActions.faqAddFailed":
    "The question could not be added. Please try again.",
  "adminActions.faqSaved": "Question saved.",
  "adminActions.faqSaveFailed":
    "The question could not be saved. Please try again.",
  "adminActions.faqToggleFailed":
    "The question status could not be changed.",
  "adminActions.faqPublished": "The question is now active.",
  "adminActions.faqUnpublished": "The question has been deactivated.",
  "adminActions.faqListFailed": "The question list could not be loaded.",
  "adminActions.faqMoveFailed": "The question order could not be changed.",
  "adminActions.faqOrderUpdated": "The question order was updated.",
  "adminActions.faqDeleted": "The question has been deleted.",
  "adminActions.faqDeleteFailed": "The question could not be deleted.",
  "adminActions.productImagesSaveFailed":
    "The extra product images could not be saved.",
  "validation.product.titleMin": "Jewellery name must be at least 2 characters",
  "validation.product.titleMax": "Jewellery name must be within 160 characters",
  "validation.product.titleEnMin": "English jewellery name must be at least 2 characters",
  "validation.product.titleEnMax": "English name must be within 160 characters",
  "validation.product.codeMin": "Product code must be at least 2 characters",
  "validation.product.codeMax": "Product code must be within 40 characters",
  "validation.product.codeFormat":
    "Use only English letters, numbers and hyphens in the code",
  "validation.product.categoryRequired": "Select a category",
  "validation.product.descriptionMax": "Description must be within 2000 characters",
  "validation.product.specMax": "Specification must be within 200 characters",
  "validation.product.priceMax": "Price note must be within 120 characters",
  "validation.product.imageRequired": "Please upload a jewellery image",
  "validation.product.imageInvalid": "The image URL is not valid",
  "validation.category.nameMin": "Category name must be at least 2 characters",
  "validation.category.nameMax": "Category name must be within 60 characters",
  "validation.category.nameEnMin": "English category name must be at least 2 characters",
  "validation.category.nameEnMax": "English name must be within 60 characters",
  "validation.category.slugMin": "Slug must be at least 2 characters",
  "validation.category.slugMax": "Slug must be within 60 characters",
  "validation.category.slugFormat":
    "Use only lowercase English letters, numbers and hyphens in the slug",
  "validation.offer.titleMin": "Offer title must be at least 2 characters",
  "validation.offer.titleMax": "Offer title must be within 140 characters",
  "validation.offer.descriptionMax": "Offer description must be within 300 characters",
  "validation.offer.imageInvalid": "The image URL is not valid",
  "validation.offer.hrefInvalid": "The link is not valid",
  "validation.cms.slugMin": "The slug must be at least 2 characters.",
  "validation.cms.slugMax": "The slug must be 80 characters or fewer.",
  "validation.cms.slugFormat":
    "Use lowercase English letters, numbers and hyphens in the slug.",
  "validation.cms.slugReserved":
    "This slug is already used by another page on the site. Choose a different slug.",
  "validation.cms.titleMin": "The page title must be at least 2 characters.",
  "validation.cms.titleMax": "The title must be 160 characters or fewer.",
  "validation.cms.contentRequired": "Write the page content.",
  "validation.cms.contentMax":
    "The content must be 200,000 characters or fewer.",
  "validation.cms.metaMax":
    "The SEO description must be 300 characters or fewer.",
  "validation.faq.questionMin":
    "The question must be at least 4 characters.",
  "validation.faq.questionMax":
    "The question must be 300 characters or fewer.",
  "validation.faq.answerMin": "Write the answer.",
  "validation.faq.answerMax":
    "The answer must be 5,000 characters or fewer.",
  "validation.settings.storeNameMin": "Store name must be at least 2 characters",
  "validation.settings.storeNameMax": "Store name must be within 120 characters",
  "validation.settings.whatsappInvalid":
    "Enter a valid WhatsApp number (10–15 digits)",
  "validation.settings.hoursRequired": "Enter the opening hours",
  "validation.settings.hoursMax": "Opening hours must be within 120 characters",
  "validation.settings.addressRequired": "Enter the address",
  "validation.settings.addressMax": "Address must be within 300 characters",
  "validation.settings.offerMax": "Offer text must be within 220 characters",
  "validation.settings.logoUrlInvalid": "The logo URL is not valid",
  "validation.heroSlide.imageRequired": "Provide an image for the slide",
  "validation.heroSlide.imageInvalid": "The image URL is not valid",
  "validation.heroSlide.hrefRequired": "Enter the button link",
  "validation.heroSlide.hrefInvalid": "The link is not valid",
  "validation.heroSlide.eyebrowMax": "The small tag must be within 80 characters",
  "validation.heroSlide.titleRequired": "Enter the first line of the heading",
  "validation.heroSlide.titleMax": "The heading must be within 80 characters",
  "validation.heroSlide.taglineMax": "The tagline must be within 140 characters",
  "validation.heroSlide.descriptionMax":
    "The description must be within 400 characters",
  "validation.heroSlide.badgeMax": "The bottom text must be within 200 characters",
  "validation.heroSlide.ctaMax":
    "The button text must be within 60 characters",
  "validation.login.emailRequired": "Enter your email",
  "validation.login.emailInvalid": "Enter a valid email address",
  "validation.login.passwordMin": "Password must be at least 6 characters",
  "validation.inquiry.nameMin": "Your name must be at least 2 characters",
  "validation.inquiry.nameMax": "Name must be within 80 characters",
  "validation.inquiry.phoneInvalid": "Enter a valid phone number",
  "validation.inquiry.messageMin": "Enter your question or message",
  "validation.inquiry.messageMax": "Message must be within 800 characters",
  "validation.image.type": "Please upload an image file (JPG, PNG or WebP).",
  "validation.image.size": "Image size must be under {size}.",
  "validation.image.compressFailed":
    "The image could not be compressed under 300 KB. Please use a smaller or lower-resolution image.",
  "upload.bucketMissing":
    "Storage bucket not found. Check your Supabase Storage configuration.",
  "upload.failed": "Image upload failed. Please try again.",

  "whatsapp.greeting": "Hello {store},",
  "whatsapp.productIntro": "I would like to know more about this piece:",
  "whatsapp.product": "Jewellery: {title}",
  "whatsapp.code": "Code: {code}",
  "whatsapp.category": "Category: {category}",
  "whatsapp.spec": "Specification: {spec}",
  "whatsapp.price": "Price: {price}",
  "whatsapp.link": "Link: {url}",
  "whatsapp.productFooter":
    "Please share the details and booking information.",
  "whatsapp.shortlistIntro":
    "I would like to know more about these {count} pieces:",
  "whatsapp.shortlistItem": "{index}. {title} ({code})",
  "whatsapp.shortlistSpec": "   Specification: {spec}",
  "whatsapp.shortlistPrice": "   Price: {price}",
  "whatsapp.shortlistLink": "   Link: {url}",
  "whatsapp.shortlistFooter":
    "Please share the details and booking information for the pieces above.",
  "whatsapp.generalName": "My name: {name}",
  "whatsapp.generalPhone": "Phone: {phone}",
  "whatsapp.generalFooter": "Please share more details with me.",

  "common.skipToContent": "Skip to main content",
  "common.breadcrumbAria": "Breadcrumb",

  "adminActions.sessionExpired":
    "Your session has expired. Please log in again.",
  "adminActions.formInvalid":
    "Some details are not valid. Please check the errors below.",
  "adminActions.invalidProductId": "The product ID is not valid.",
  "adminActions.productNotFound": "The product could not be found.",
  "adminActions.productFetchFailed":
    "The product details could not be loaded.",
  "adminActions.productSaveFailed":
    "The product could not be saved. Please try again.",
  "adminActions.duplicateCode":
    "This product code is already in use. Please choose another code.",
  "adminActions.duplicateCodeField": "This code is already in use",
  "adminActions.productDeleted": "The product has been deleted.",
  "adminActions.productDeleteFailed":
    "The product could not be deleted. Please try again.",
  "adminActions.stockNowAvailable": "The product is back in stock.",
  "adminActions.stockNowOut": "The product has been marked out of stock.",
  "adminActions.stockFailed":
    "The stock status could not be changed.",
  "adminActions.invalidCategoryId": "The category ID is not valid.",
  "adminActions.categoryDataInvalid":
    "The category details are not valid.",
  "adminActions.categoryAdded": "A new category has been added.",
  "adminActions.duplicateSlug":
    "This slug is already in use. Please choose another slug.",
  "adminActions.duplicateSlugField": "This slug is already in use",
  "adminActions.categoryAddFailed":
    "The category could not be added. Please try again.",
  "adminActions.categoryToggleFailed":
    "The category status could not be changed.",
  "adminActions.categoryVisible": "The category is now visible.",
  "adminActions.categoryHidden": "The category has been hidden.",
  "adminActions.categoryListFailed":
    "The category list could not be loaded.",
  "adminActions.moveBoundary": "It cannot be moved further in that direction.",
  "adminActions.categoryMoveFailed":
    "The order could not be changed.",
  "adminActions.categoryOrderUpdated": "The order has been updated.",
  "adminActions.categoryUsageFailed":
    "The category usage details could not be loaded.",
  "adminActions.categoryHasProducts":
    "This category contains products. Move or delete those products first.",
  "adminActions.categoryDeleteFailed":
    "The category could not be deleted.",
  "adminActions.categoryDeleted": "The category has been deleted.",
  "adminActions.settingsSaveFailed":
    "The settings could not be saved. Please try again.",
  "adminActions.settingsSaved": "Store settings saved.",
  "adminActions.categoryRequired": "Add a category first",
  "adminActions.categoryRequiredHint":
    "You need at least one active category before adding a new product.",
  "adminActions.goToCategories": "Go to category management",

  "deleteProduct.aria": "Delete {name}",
  "deleteProduct.title": "Delete this product?",
  "deleteProduct.description":
    "“{name}” will be permanently deleted. Its image will also be removed from Supabase Storage. This action cannot be undone.",
  "deleteProduct.confirm": "Yes, delete",
  "deleteProduct.closeDialog": "Close dialog",
  "deleteProduct.failed": "The product could not be deleted.",

  "availabilityToggle.markOut": "Mark out of stock",
  "availabilityToggle.markIn": "Mark in stock",
  "availabilityToggle.failed": "Could not update the stock status.",

  "imageUploader.previewAlt": "Product image preview",
  "imageUploader.removeAria": "Remove image",
  "imageUploader.currentImage": "Current image",
  "imageUploader.uploadTitle": "Upload an image",
  "imageUploader.uploadHint": "Click or drag and drop an image here",
  "imageUploader.maxSize": "JPG, PNG, WebP • max 8 MB",
  "imageUploader.changeImage": "Change image",
  "imageUploader.selectImage": "Select image",
  "imageUploader.compressHint":
    "Automatically compressed to under 300 KB",

  "adminAbout.title": "About Us",
  "adminAbout.subtitle":
    "Manage content for the /about page and homepage about section in Bengali and English.",
  "adminAbout.viewLive": "View Live Page",
  "adminAbout.saved": "About Us settings saved successfully.",
  "adminAbout.save": "Save Changes",
  "adminAbout.tabGeneral": "General & Header",
  "adminAbout.tabStory": "Main Story",
  "adminAbout.tabValues": "Values",
  "adminAbout.tabJourney": "Journey (Timeline)",
  "adminAbout.tabCta": "Call to Action",
  "adminAbout.headerTitle": "Page Header",
  "adminAbout.headerHint": "Top title and description on the /about page.",
  "adminAbout.storyTitle": "Story & Identity Section",
  "adminAbout.storyHint": "Store heritage, featured photo and experience badge.",
  "adminAbout.imageTitle": "Store / Workshop Image",
  "adminAbout.imageHint": "Upload a storefront or artisan workshop photo.",
  "adminAbout.valuesTitle": "Core Values & Pillars",
  "adminAbout.valuesHint": "4 or more core pillars (e.g. Purity, Craftsmanship, Heritage, Service).",
  "adminAbout.addValue": "Add New Value",
  "adminAbout.journeyTitle": "Journey & Milestones",
  "adminAbout.journeyHint": "Key milestones from humble beginnings to present day.",
  "adminAbout.addMilestone": "Add New Milestone",
  "adminAbout.ctaTitle": "Bottom Call-to-Action Banner",
  "adminAbout.ctaHint": "Banner for WhatsApp contact and catalogue exploration.",
  "adminAbout.removeItem": "Remove",
  "adminAbout.icon": "Icon",
  "adminAbout.year": "Year / Period",
  "adminAbout.valueTitle": "Title",
  "adminAbout.valueDesc": "Description",
  "adminAbout.eyebrow": "Eyebrow Tag",
  "adminAbout.pageTitle": "Main Page Title",
  "adminAbout.pageDescription": "Short Description",
  "adminAbout.yearsBadge": "Experience Count (e.g. 30+)",
  "adminAbout.yearsLabel": "Experience Label (e.g. Years of Heritage)",
  "adminAbout.storyHeading": "Story Heading",
  "adminAbout.storyP1": "First Paragraph",
  "adminAbout.storyP2": "Second Paragraph",
  "adminAbout.storyP3": "Third Paragraph",
  "adminAbout.stat1Value": "First Stat Value (e.g. 10,000+)",
  "adminAbout.stat1Label": "First Stat Label (e.g. Happy Customers)",
  "adminAbout.stat2Value": "Second Stat Value (e.g. 5,000+)",
  "adminAbout.stat2Label": "Second Stat Label (e.g. Design Collection)",
  "adminAbout.sectionHeading": "Section Heading",
  "adminAbout.sectionSubtitle": "Section Subtitle",
  "adminAbout.ctaBannerTitle": "Banner Heading",
  "adminAbout.ctaBannerDesc": "Banner Description",
  "adminAbout.englishOptional": "English text (optional)",
  "adminAbout.bengaliRequired": "Bengali text",
  "adminActions.aboutSaved": "About Us settings updated successfully.",
  "adminActions.aboutSaveFailed": "Could not save settings. Please try again.",

  "goldRate.title": "Today's Gold Rate (Rajbalhat)",
  "goldRate.updated": "Daily Market Rates",
  "goldRate.24k": "24K Fine Gold (99.9%)",
  "goldRate.22k": "22K BIS Hallmark Gold (91.6%)",
  "goldRate.18k": "18K Jewellery Gold (75.0%)",
  "goldRate.silver": "Fine Silver (per 100g)",
  "goldRate.calculatorBtn": "Gold Price Estimator",
  "goldRate.perGram": "per gram",
  "goldRate.note": "*GST & making charges extra. Contact store for final quotes.",

  "calc.modalTitle": "Transparent Gold Price & Making Estimator",
  "calc.subtitle": "Transparent Billing • Zero Hidden Charges • 100% BIS Hallmarked",
  "calc.selectKarat": "Select Gold Karat",
  "calc.weightLabel": "Approximate Jewellery Weight (Grams)",
  "calc.makingCharge": "Making Charges",
  "calc.goldValue": "Gold Value:",
  "calc.makingValue": "Making Charges:",
  "calc.gstValue": "GST (3%):",
  "calc.estTotal": "Estimated Total Price:",
  "calc.inquireWhatsApp": "Inquire with this Budget on WhatsApp",
  "calc.disclaimer": "Note: This estimate is indicative. Final invoice is calculated based on exact scale weight and daily bullion rate at the store.",

  "concierge.btnLabel": "VIP Concierge",
  "concierge.title": "VIP Jewellery Concierge",
  "concierge.greeting": "Namaskar! Welcome to Ajay Kumar Sana Jewellers.",
  "concierge.subtitle": "Need advice on bridal sets, custom orders, or today's gold rate? We are at your service.",
  "concierge.chatExpert": "Chat with Jewellery Expert",
  "concierge.callStore": "Call Store Directly",
  "concierge.checkRate": "Check Gold Rates & Estimator",
  "concierge.viewSaved": "View Saved Shortlist",
  "concierge.storeVisit": "Store Location & Directions",

  "bridalHeritage.eyebrow": "Royal Bengali Heritage",
  "bridalHeritage.title": "Royal Bengali Bridal Jewellery",
  "bridalHeritage.subtitle": "From royal Sitahars to timeless Kanbalas—handcrafted 22K gold for the quintessential Bengali bride.",
  "bridalHeritage.sitahar": "Sitahar & Royal Sets",
  "bridalHeritage.sitaharDesc": "Intricately detailed royal necklaces and heavy bridal sets.",
  "bridalHeritage.kanbala": "Kanbala & Jhumkas",
  "bridalHeritage.kanbalaDesc": "Peacock and paisley motif Kanbalas and exquisite traditional jhumkas.",
  "bridalHeritage.bala": "Bala, Bauti & Churi",
  "bridalHeritage.balaDesc": "Solid 22K gold bangles, carved bautis and gemstone-accented bracelets.",
  "bridalHeritage.ratanchur": "Ratanchur & Rings",
  "bridalHeritage.ratanchurDesc": "Delicate hand ornaments and statement cocktail rings.",
  "bridalHeritage.consultBtn": "Book Bridal Jewellery Consultation",

  "testimonials.eyebrow": "Client Love & Trust",
  "testimonials.title": "Loved Across Hooghly & Bengal",
  "testimonials.subtitle": "Stories of trust, craftsmanship and joy from thousands of families.",
  "testimonials.verified": "Verified Buyer",

  "purityAssurance.eyebrow": "100% Hallmark Assurance",
  "purityAssurance.title": "Uncompromised Purity & Official Guarantee",
  "purityAssurance.subtitle": "Every piece comes with the Bureau of Indian Standards (BIS) hallmark logo, 22K916 purity stamp, and unique 6-digit HUID code.",
  "purityAssurance.bisHuid": "Unique 6-Digit HUID Code",
  "purityAssurance.bisHuidDesc": "Laser-etched unique identifier guaranteeing individual tracing and authenticity.",
  "purityAssurance.caratometer": "Caratometer Purity Testing",
  "purityAssurance.caratometerDesc": "Precision electronic testing ensuring exact karat without harming the ornament.",
  "purityAssurance.exchange": "100% Value Old Gold Exchange",
  "purityAssurance.exchangeDesc": "Exchange any old gold jewellery for contemporary designs with full transparent value.",
  "purityAssurance.transparent": "Transparent Billing & Zero Hidden Fees",
  "purityAssurance.transparentDesc": "Complete printed breakdown of gold weight, purity, making charges and GST.",

  "adminGoldRates.title": "Daily Gold Rates",
  "adminGoldRates.subtitle": "Manage daily bullion rates and show/hide on website.",
  "adminGoldRates.showToggle": "Show Gold Rates & Calculator on Website",
  "adminGoldRates.rate24k": "24K Fine Gold (99.9%)",
  "adminGoldRates.rate22k": "22K BIS Hallmark (91.6%)",
  "adminGoldRates.rate18k": "18K Gold (75.0%)",
  "adminGoldRates.rateSilver": "Fine Silver (per gram)",
  "adminGoldRates.saved": "Gold rates saved successfully.",

  "adminReviews.title": "Customer Reviews",
  "adminReviews.subtitle": "Moderate customer feedback and review visibility.",
  "adminReviews.showToggle": "Show Reviews Section on Website",
  "adminReviews.total": "Total Reviews",
  "adminReviews.approved": "Approved",
  "adminReviews.pending": "Pending",
  "adminReviews.approve": "Approve",
  "adminReviews.unapprove": "Hide",
  "adminReviews.delete": "Delete",
  "adminReviews.empty": "No reviews found.",
  "adminReviews.saved": "Review settings updated.",

  "reviewForm.btnLabel": "Write a Review",
  "reviewForm.title": "Write a Review",
  "reviewForm.subtitle": "Share your experience with Ajay Kumar Sana Jewellers.",
  "reviewForm.name": "Your Name",
  "reviewForm.location": "Town / City",
  "reviewForm.purchase": "Jewellery Purchased",
  "reviewForm.rating": "Your Rating",
  "reviewForm.comment": "Your Experience & Review",
  "reviewForm.submit": "Submit Review",
  "reviewForm.submitting": "Submitting...",
  "reviewForm.success": "Thank you! Your review has been submitted.",

  "adminContact.title": "Contact Us Page Settings",
  "adminContact.subtitle": "Manage phone, email, address, and Google Map details.",
  "adminContact.secondaryPhone": "Secondary / Helpline Phone",
  "adminContact.email": "Store Email",
  "adminContact.googleMapsEmbed": "Google Maps Embed URL / Link",
  "adminContact.saved": "Contact settings saved successfully.",
};

const dictionaries: Record<Locale, Dictionary> = { bn, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

export function translate(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  const template = getDictionary(locale)[key] ?? bn[key];

  if (!params) return template;

  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = params[name];
    return value === undefined ? match : String(value);
  });
}

export function createTranslator(locale: Locale) {
  return (key: TranslationKey, params?: Record<string, string | number>) =>
    translate(locale, key, params);
}

export type Translator = ReturnType<typeof createTranslator>;

export function formatNumber(value: string | number, locale: Locale): string {
  return locale === "bn" ? toBengaliDigits(value) : String(value);
}

export function formatDate(
  value: string | null | undefined,
  locale: Locale,
): string {
  if (!value) return "—";

  try {
    return new Intl.DateTimeFormat(locale === "bn" ? "bn-IN" : "en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return "—";
  }
}

const CATEGORY_LABELS_EN: Record<string, string> = {
  necklace: "Necklace",
  bala: "Bangles",
  earrings: "Earrings",
  rings: "Rings",
  churi: "Bracelets",
  mangalsutra: "Mangalsutra",
  bridal: "Bridal",
  puja: "Puja collection",
  bangle: "Bangles",
  bracelet: "Bracelets",
  anklet: "Anklets",
  pendant: "Pendants",
  chain: "Chains",
  nose: "Nose pins",
  "nose-pin": "Nose pins",
  earring: "Earrings",
  ring: "Rings",
  necklace_set: "Necklace sets",
  "necklace-set": "Necklace sets",
};

export function categoryLabel(
  category:
    | { name: string; name_en?: string | null; slug?: string | null }
    | null
    | undefined,
  locale: Locale,
): string {
  if (!category) return "";
  if (locale === "bn") return category.name;

  const english = category.name_en?.trim();
  if (english) return english;

  return (
    (category.slug ? CATEGORY_LABELS_EN[category.slug] : undefined) ??
    category.name
  );
}

type BilingualProduct = {
  title: string;
  title_en?: string | null;
  description?: string | null;
  description_en?: string | null;
  weight_or_spec?: string | null;
  weight_or_spec_en?: string | null;
  price_note?: string | null;
  price_note_en?: string | null;
};

/**
 * Picks a product field for the active locale. Bengali is the primary
 * language, so English mode falls back to the Bengali value when no English
 * translation has been entered.
 */
function productField(
  bn: string | null | undefined,
  en: string | null | undefined,
  locale: Locale,
): string | null {
  if (locale === "en") {
    const english = en?.trim();
    if (english) return english;
  }

  return bn?.trim() || en?.trim() || null;
}

export function productTitle(product: BilingualProduct, locale: Locale): string {
  return productField(product.title, product.title_en, locale) ?? "";
}

export function productDescription(
  product: BilingualProduct,
  locale: Locale,
): string | null {
  return productField(
    product.description,
    product.description_en,
    locale,
  );
}

export function productSpec(
  product: BilingualProduct,
  locale: Locale,
): string | null {
  return productField(
    product.weight_or_spec,
    product.weight_or_spec_en,
    locale,
  );
}

export function productPriceNote(
  product: BilingualProduct,
  locale: Locale,
): string | null {
  return productField(product.price_note, product.price_note_en, locale);
}

/**
 * Store settings are stored as free text in Bengali. Translate the seeded
 * defaults for English mode, while leaving custom values untouched.
 */
export function localizeStoreText(value: string, locale: Locale): string {
  if (locale === "bn" || !value) return value;

  const text = value.trim();

  if (/রাজবলহাট/.test(text) && /হুগলি/.test(text)) {
    return "Rajbalhat, Hooghly, West Bengal";
  }

  if (/প্রতিদিন/.test(text) && /১০টা/.test(text) && /৮টা/.test(text)) {
    return "Open daily: 10 AM – 8 PM";
  }

  if (/নতুন সংগ্রহে বিশেষ ছাড়/.test(text)) {
    return "Special discounts on the new collection and old gold exchange";
  }

  return value;
}
