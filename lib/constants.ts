export const STORE_FALLBACKS = {
  storeName: "অজয় কুমার সানা জুয়েলার্স",
  whatsappNumber: "919732457348",
  openingHours: "প্রতিদিন খোলা: সকাল ১০টা – রাত ৮টা",
  address: "রাজবলহাট, হুগলি, পশ্চিমবঙ্গ",
  offerText: "নতুন সংগ্রহে বিশেষ ছাড় ও পুরাতন সোনা বদলের সুবিধা",
  heroBannerUrl: "/images/hero.webp",
} as const;

export const NAV_LINKS = [
  { label: "হোম", href: "/" },
  { label: "গয়নার সংগ্রহ", href: "/products", hasDropdown: true },
  { label: "বিয়ের গয়না", href: "/products?category=bridal" },
  { label: "পূজা কালেকশন", href: "/products?category=puja" },
  { label: "নতুন সংগ্রহ", href: "/products?sort=new" },
  { label: "বিশেষ অফার", href: "/#offer" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "যোগাযোগ", href: "/contact" },
] as const;

export const TRUST_ITEMS = [
  {
    title: "বিশুদ্ধতার নিশ্চয়তা",
    subtitle: "হলমার্ক সোনা",
    icon: "shield",
  },
  {
    title: "আধুনিক ও ঐতিহ্যবাহী",
    subtitle: "ডিজাইন",
    icon: "gem",
  },
  {
    title: "পুরাতন সোনা",
    subtitle: "বদলের সুবিধা",
    icon: "refresh",
  },
  {
    title: "সহজ কিস্তিতে কেনার সুবিধা",
    subtitle: "(EMI)",
    icon: "card",
  },
  {
    title: "নিরাপদ ডেলিভারি",
    subtitle: "(নির্দিষ্ট এলাকায়)",
    icon: "truck",
  },
] as const;

export const SERVICE_HIGHLIGHTS = [
  {
    title: "পুরাতন সোনা বদল",
    description: "পুরোনো গয়না দিয়ে নতুন গয়না নিন",
    icon: "refresh",
  },
  {
    title: "কাস্টম ডিজাইন",
    description: "আপনার পছন্দমতো গয়না তৈরি",
    icon: "scissors",
  },
  {
    title: "গয়না আগে বুকিং",
    description: "বিশেষ অনুষ্ঠানের জন্য আগে বুকিং করুন",
    icon: "calendar",
  },
  {
    title: "EMI সুবিধা",
    description: "সহজ কিস্তিতে গয়না কেনার সুযোগ",
    icon: "card",
  },
] as const;

export const TRUST_STATS = [
  { value: "১০,০০০+", label: "সুখী গ্রাহক", icon: "gem" },
  { value: "৩০+ বছর", label: "বিশ্বাসের ঐতিহ্য", icon: "crown" },
  { value: "৫,০০০+", label: "ডিজাইনের সংগ্রহ", icon: "sparkles" },
  { value: "নিয়মিত", label: "বিশেষ অফার", icon: "users" },
] as const;

export const HOME_CATEGORY_SLUGS = [
  "necklace",
  "bala",
  "earrings",
  "rings",
  "churi",
  "mangalsutra",
] as const;

export const COLLECTION_SLUGS = ["bridal", "puja"] as const;

export const ADMIN_NAV = [
  { label: "পণ্য", href: "/admin/products", icon: "package" },
  { label: "ক্যাটাগরি", href: "/admin/categories", icon: "tags" },
  { label: "সেটিংস", href: "/admin/settings", icon: "settings" },
] as const;

export const CATEGORY_ICON: Record<string, string> = {
  necklace: "necklace",
  bala: "bangle",
  earrings: "earrings",
  rings: "ring",
  churi: "bangle",
  mangalsutra: "mangalsutra",
  bridal: "crown",
  puja: "sparkles",
};

export const PRODUCT_IMAGE_FALLBACK = "/images/categories/necklace.webp";
export const CATEGORY_IMAGE_FALLBACK = "/images/categories/necklace.webp";
