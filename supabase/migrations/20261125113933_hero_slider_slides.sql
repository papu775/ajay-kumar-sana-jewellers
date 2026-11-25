-- হোমপেজ হিরো স্লাইডার: প্রতিটি স্লাইডের ছবি ও লেখা অ্যাডমিন থেকে সম্পাদনাযোগ্য
CREATE TABLE public.hero_slides (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  href TEXT NOT NULL DEFAULT '/products',
  eyebrow_bn TEXT,
  eyebrow_en TEXT,
  title1_bn TEXT NOT NULL,
  title1_en TEXT,
  title2_bn TEXT,
  title2_en TEXT,
  tagline_bn TEXT,
  tagline_en TEXT,
  description_bn TEXT,
  description_en TEXT,
  badge_bn TEXT,
  badge_en TEXT,
  cta_label_bn TEXT,
  cta_label_en TEXT,
  display_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_hero_slides_order ON public.hero_slides(display_order);

ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;

-- পাবলিক শুধু দৃশ্যমান (active) স্লাইড পড়তে পারে
CREATE POLICY "Public can view active hero slides"
  ON public.hero_slides FOR SELECT
  USING (is_active = true);

-- লগইন করা অ্যাডমিন সম্পূর্ণ অ্যাক্সেস পায়
CREATE POLICY "Admin full access on hero slides"
  ON public.hero_slides FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- বর্তমানে হার্ডকোড করা তিনটি স্লাইড ডিফল্ট হিসেবে যোগ করা হচ্ছে
INSERT INTO public.hero_slides (
  id, image_url, href,
  eyebrow_bn, eyebrow_en,
  title1_bn, title1_en, title2_bn, title2_en,
  tagline_bn, tagline_en,
  description_bn, description_en,
  badge_bn, badge_en,
  cta_label_bn, cta_label_en,
  display_order, is_active
) VALUES
  (
    '11111111-1111-4111-8111-111111111111',
    '/images/hero.webp',
    '/products',
    '৩০+ বছরের বিশ্বাস', '30+ years of trust',
    'অজয় কুমার সানা', 'Ajay Kumar Sana',
    'জুয়েলার্স', 'Jewellers',
    'বিশ্বাসের গয়না, প্রজন্মের সঙ্গী',
    'Jewellery of trust, a companion for generations',
    'সোনার গয়নায় বিশ্বাস ও ঐতিহ্যের একমাত্র ঠিকানা। হলমার্ক সোনার নেকলেস, বালা, কানের দুল, আংটি ও বিয়ের গয়নার বিশাল সংগ্রহ।',
    'Your home for gold jewellery built on trust and tradition. Explore our collection of hallmark gold necklaces, bangles, earrings, rings and bridal sets.',
    'হলমার্ক সোনা • পুরাতন সোনা বদল • জিরো-পেমেন্ট WhatsApp ইনকোয়ারি • রাজবলহাট',
    '100% Hallmark gold • Old gold exchange • Zero-payment WhatsApp inquiry • Rajbalhat',
    'আমাদের সংগ্রহ দেখুন', 'Explore our collection',
    0, true
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    '/images/bridal.webp',
    '/products?category=bridal',
    'বিয়ের বিশেষ গয়না', 'Exclusive Bridal Jewellery',
    'রাজকীয় ব্রাইডাল', 'Royal Bengali',
    'কালেকশন', 'Bridal Sets',
    'বাঙালির ঐতিহ্য ও আভিজাত্যের সাজ',
    'Timeless Elegance For Your Special Day',
    'বিয়ের শুভ দিনে অপরূপ সাজের জন্য নিখুঁত কারিগরির সোনার হার, সীতাহার, ঝুমকো ও বালার অপূর্ব ব্রাইডাল সেট।',
    'Exquisite handcrafted necklaces, sitahars, jhumkas and bangles crafted for unforgettable wedding grandeur.',
    'কাস্টম ডিজাইন সুবিধা • নিখুঁত হস্তশিল্প • জিরো-পেমেন্ট রিজার্ভেশন',
    'Custom Orders • Master Craftsmanship • Zero-Payment Reservation',
    'ব্রাইডাল কালেকশন দেখুন', 'Explore Bridal Collection',
    1, true
  ),
  (
    '33333333-3333-4333-8333-333333333333',
    '/images/puja.webp',
    '/products?category=puja',
    'উৎসবের শুভ সূচনা', 'Festive Celebrations',
    'পূজা ও শুভ উৎসব', 'Festive Puja &',
    'কালেকশন', 'Occasion Sets',
    'বিশুদ্ধ সোনার আলোয় প্রতিটি উৎসব হোক উজ্জ্বল',
    'Celebrate Every Milestone In Pure Gold',
    'দুর্গাপূজা, ধনতেরাস, বিবাহ ও পারিবারিক অনুষ্ঠানের জন্য বিশেষ নকশার হলমার্কযুক্ত সোনার গয়না।',
    'Auspicious hallmarked gold ornaments designed for Durga Puja, Dhanteras, weddings and cherished family moments.',
    'পুরাতন সোনা বদল • সহজ কিস্তি • তাৎক্ষণিক WhatsApp পরামর্শ',
    'Old Gold Exchange • Easy Instalments • Instant WhatsApp Consultation',
    'পূজা কালেকশন দেখুন', 'Explore Festive Collection',
    2, true
  );

-- ব্যানার URL আর আলাদা ফিল্ড হিসেবে দরকার নেই; স্লাইডারই হিরো ছবি নিয়ন্ত্রণ করে
ALTER TABLE public.store_settings
DROP COLUMN IF EXISTS hero_banner_url;
