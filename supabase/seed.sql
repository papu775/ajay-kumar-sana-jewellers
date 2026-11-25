-- ============================================================
-- অজয় কুমার সানা জুয়েলার্স — ডেমো/প্রোডাকশন সিড ডেটা
-- চালান: supabase db reset   অথবা   supabase db push (প্রথমবার)
-- সতর্কতা: এই ফাইলটি বিদ্যমান পণ্য/ক্যাটাগরি মুছবে না; শুধু যোগ বা
-- একই slug/code থাকলে আপডেট করবে।
-- ============================================================

-- ১. ক্যাটাগরি
INSERT INTO public.categories (name, slug, display_order, is_active)
VALUES
  ('নেকলেস',        'necklace',   0, true),
  ('বালা',          'bala',       1, true),
  ('কানের দুল',     'earrings',   2, true),
  ('আংটি',          'rings',      3, true),
  ('চুড়ি',          'churi',      4, true),
  ('মঙ্গলসূত্র',     'mangalsutra',5, true),
  ('বিয়ের গয়না',   'bridal',     6, true),
  ('পূজা কালেকশন',  'puja',       7, true)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  display_order = EXCLUDED.display_order,
  is_active = EXCLUDED.is_active;

-- ২. পণ্য
WITH category_map AS (
  SELECT id, slug FROM public.categories
)
INSERT INTO public.products
  (title, code, category_id, description, weight_or_spec, price_note,
   image_url, is_available, is_featured, created_at)
VALUES
  -- নেকলেস
  (
    'রাজকীয় সোনার হার',
    'AKSJ-NK-001',
    (SELECT id FROM category_map WHERE slug = 'necklace'),
    'ঐতিহ্যবাহী বাংলা নকশার রাজকীয় সোনার হার। দক্ষ কারিগরদের হাতে তৈরি ফিলিগ্রি কাজ ও নিখুঁত পালিশ এটিকে বিশেষ দিনের জন্য আদর্শ করেছে।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ২৪.৫ গ্রাম',
    '₹১,২৫,০০০ (আনুমানিক)',
    '/images/categories/necklace.webp',
    true, true, now() - interval '2 days'
  ),
  (
    'বাংলা ঐতিহ্যবাহী নেকলেস',
    'AKSJ-NK-002',
    (SELECT id FROM category_map WHERE slug = 'necklace'),
    'সাদা ও সোনালি মিশ্রণে তৈরি ক্লাসিক বাংলা নেকলেস। অন্নপ্রাশন, পূজা বা পারিবারিক অনুষ্ঠানে পরার জন্য উপযুক্ত।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ১৮.২ গ্রাম',
    '₹৯৫,০০০ (আনুমানিক)',
    '/images/categories/necklace.webp',
    true, false, now() - interval '12 days'
  ),
  (
    'মিনাকারি সোনার হার',
    'AKSJ-NK-003',
    (SELECT id FROM category_map WHERE slug = 'necklace'),
    'রঙিন মিনাকারি এনামেল কাজের সোনার হার। ঐতিহ্যবাহী নকশার সাথে আধুনিক ছোঁয়ায় তৈরি।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ২১.০ গ্রাম',
    '₹১,১০,০০০ (আনুমানিক)',
    '/images/categories/necklace.webp',
    true, true, now() - interval '1 day'
  ),

  -- বালা
  (
    'পারিজাত সোনার বালা',
    'AKSJ-BL-001',
    (SELECT id FROM category_map WHERE slug = 'bala'),
    'মোটা গড়নের ঐতিহ্যবাহী বাংলা বালা। খোদাই করা প্যায়েসলি নকশা ও লাল পাথরের ছোঁয়ায় অভিজাত দেখায়।',
    '২২ ক্যারেট হলমার্ক সোনা • জোড়া ওজন ৩২.৫ গ্রাম',
    '₹১,৫০,০০০ (আনুমানিক)',
    '/images/categories/bala.webp',
    true, true, now() - interval '3 days'
  ),
  (
    'নকশি বালা জোড়া',
    'AKSJ-BL-002',
    (SELECT id FROM category_map WHERE slug = 'bala'),
    'সূক্ষ্ম নকশার হালকা বালা জোড়া। প্রতিদিনের ব্যবহার ও উপহারের জন্য আদর্শ।',
    '২২ ক্যারেট হলমার্ক সোনা • জোড়া ওজন ২২.৮ গ্রাম',
    '₹১,০৫,০০০ (আনুমানিক)',
    '/images/categories/bala.webp',
    true, false, now() - interval '20 days'
  ),

  -- কানের দুল
  (
    'ঝুমকা কানের দুল',
    'AKSJ-ER-001',
    (SELECT id FROM category_map WHERE slug = 'earrings'),
    'সোনার ফিলিগ্রি কাজের ঝুমকা কানের দুল। ছোট মুক্তার ঝুল ও লাল পাথরের অলংকরণে উৎসবের আবহ।',
    '২২ ক্যারেট হলমার্ক সোনা • জোড়া ওজন ১১.৪ গ্রাম',
    '₹৫৫,০০০ (আনুমানিক)',
    '/images/categories/earrings.webp',
    true, true, now() - interval '5 days'
  ),
  (
    'কুণ্ডল ঝুমকা',
    'AKSJ-ER-002',
    (SELECT id FROM category_map WHERE slug = 'earrings'),
    'ঐতিহ্যবাহী কুণ্ডল আকৃতির ঝুমকা। বিয়ে বা পূজার অনুষ্ঠানে পরার জন্য বিশেষভাবে তৈরি।',
    '২২ ক্যারেট হলমার্ক সোনা • জোড়া ওজন ৯.৮ গ্রাম',
    '₹৪৮,০০০ (আনুমানিক)',
    '/images/categories/earrings.webp',
    true, false, now() - interval '16 days'
  ),

  -- আংটি
  (
    'রুবি পালিশ আংটি',
    'AKSJ-RG-001',
    (SELECT id FROM category_map WHERE slug = 'rings'),
    'গভীর লাল রুবি পাথর বসানো সোনার আংটি। ফুলের নকশার সেটিং ও মসৃণ পালিশে চোখে পড়ার মতো।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ৪.৬ গ্রাম',
    '₹২৪,৫০০ (আনুমানিক)',
    '/images/categories/rings.webp',
    true, false, now() - interval '8 days'
  ),
  (
    'ফুলনকশি আংটি',
    'AKSJ-RG-002',
    (SELECT id FROM category_map WHERE slug = 'rings'),
    'সূক্ষ্ম ফুলের নকশা করা হালকা সোনার আংটি। প্রতিদিনের ব্যবহারের জন্য আরামদায়ক।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ৩.২ গ্রাম',
    '₹১৭,৫০০ (আনুমানিক)',
    '/images/categories/rings.webp',
    true, false, now() - interval '26 days'
  ),

  -- চুড়ি
  (
    'সোনার চুড়ি সেট',
    'AKSJ-CH-001',
    (SELECT id FROM category_map WHERE slug = 'churi'),
    'চার পিসের সোনার চুড়ি সেট। সূক্ষ্ম খোদাই ও আরামদায়ক গড়ন—উৎসবের জন্য আদর্শ।',
    '২২ ক্যারেট হলমার্ক সোনা • সেট ওজন ২৮.০ গ্রাম',
    '₹১,৩৫,০০০ (আনুমানিক)',
    '/images/categories/churi.webp',
    true, true, now() - interval '4 days'
  ),
  (
    'ফিলিগ্রি চুড়ি',
    'AKSJ-CH-002',
    (SELECT id FROM category_map WHERE slug = 'churi'),
    'হালকা ফিলিগ্রি কাজের চুড়ি। একসাথে কয়েকটি পরে স্তরে স্তরে সাজানো যায়।',
    '২২ ক্যারেট হলমার্ক সোনা • জোড়া ওজন ১৪.৫ গ্রাম',
    '₹৭০,০০০ (আনুমানিক)',
    '/images/categories/churi.webp',
    true, false, now() - interval '30 days'
  ),

  -- মঙ্গলসূত্র
  (
    'সোনার মঙ্গলসূত্র',
    'AKSJ-MS-001',
    (SELECT id FROM category_map WHERE slug = 'mangalsutra'),
    'কালো পুঁতির চেইন ও সোনার অলংকৃত লকেটযুক্ত মঙ্গলসূত্র। দাম্পত্য জীবনের শুভ প্রতীক।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ১২.৮ গ্রাম',
    '₹৬২,০০০ (আনুমানিক)',
    '/images/categories/mangalsutra.webp',
    true, true, now() - interval '6 days'
  ),
  (
    'কালো পুঁতি মঙ্গলসূত্র',
    'AKSJ-MS-002',
    (SELECT id FROM category_map WHERE slug = 'mangalsutra'),
    'সরল ও হালকা নকশার মঙ্গলসূত্র। প্রতিদিন পরার জন্য আরামদায়ক এবং টেকসই।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ৮.৪ গ্রাম',
    '₹৪২,০০০ (আনুমানিক)',
    '/images/categories/mangalsutra.webp',
    true, false, now() - interval '22 days'
  ),

  -- বিয়ের গয়না
  (
    'বিয়ের সোনার সেট',
    'AKSJ-BR-001',
    (SELECT id FROM category_map WHERE slug = 'bridal'),
    'কনের জন্য সম্পূর্ণ বিয়ের সোনার সেট—হার, কানের দুল ও বালা। ঐতিহ্যবাহী বাংলা নকশায় তৈরি।',
    '২২ ক্যারেট হলমার্ক সোনা • সেট ওজন ৬৮.০ গ্রাম',
    '₹৩,৪০,০০০ (আনুমানিক)',
    '/images/bridal.webp',
    true, true, now() - interval '7 days'
  ),
  (
    'কনের সোনার হার',
    'AKSJ-BR-002',
    (SELECT id FROM category_map WHERE slug = 'bridal'),
    'বিয়ের অনুষ্ঠানের জন্য ভারী ও রাজকীয় নকশার সোনার হার।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ৩৫.৫ গ্রাম',
    '₹১,৮০,০০০ (আনুমানিক)',
    '/images/bridal.webp',
    true, false, now() - interval '18 days'
  ),

  -- পূজা কালেকশন
  (
    'পূজার সোনার হার',
    'AKSJ-PJ-001',
    (SELECT id FROM category_map WHERE slug = 'puja'),
    'দুর্গাপূজা ও পারিবারিক পূজার জন্য শুভ নকশার সোনার হার। হালকা ও আরামদায়ক।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ১৫.০ গ্রাম',
    '₹৭৮,০০০ (আনুমানিক)',
    '/images/puja.webp',
    true, true, now() - interval '1 day'
  ),
  (
    'দেবীর গয়না সেট',
    'AKSJ-PJ-002',
    (SELECT id FROM category_map WHERE slug = 'puja'),
    'পূজার মণ্ডপে দেবীর অলংকার হিসেবে ব্যবহৃত সোনার সেট। ছোট মূর্তি ও ঠাকুরঘরের জন্য উপযুক্ত।',
    '২২ ক্যারেট হলমার্ক সোনা • সেট ওজন ২২.০ গ্রাম',
    '₹১,১০,০০০ (আনুমানিক)',
    '/images/puja.webp',
    true, false, now() - interval '10 days'
  ),

  -- নতুন সংযোজন
  (
    'নতুন ডিজাইন সোনার হার',
    'AKSJ-NK-004',
    (SELECT id FROM category_map WHERE slug = 'necklace'),
    'আধুনিক ও হালকা নকশার সদ্য এসেছে নতুন সোনার হার। অফিস বা প্রতিদিনের ব্যবহারে মানানসই।',
    '২২ ক্যারেট হলমার্ক সোনা • ওজন ১৩.৫ গ্রাম',
    '₹৭২,০০০ (আনুমানিক)',
    '/images/categories/necklace.webp',
    true, false, now() - interval '6 hours'
  )
ON CONFLICT (code) DO UPDATE SET
  title = EXCLUDED.title,
  category_id = EXCLUDED.category_id,
  description = EXCLUDED.description,
  weight_or_spec = EXCLUDED.weight_or_spec,
  price_note = EXCLUDED.price_note,
  image_url = EXCLUDED.image_url,
  is_available = EXCLUDED.is_available,
  is_featured = EXCLUDED.is_featured;

-- ৩. দোকানের সেটিংস (একক সারি)
INSERT INTO public.store_settings
  (id, store_name, whatsapp_number, offer_text,
   opening_hours, address, updated_at)
VALUES (
  1,
  'অজয় কুমার সানা জুয়েলার্স',
  '919732457348',
  'নতুন সংগ্রহে বিশেষ ছাড় ও পুরাতন সোনা বদলের সুবিধা',
  'প্রতিদিন খোলা: সকাল ১০টা – রাত ৮টা',
  'রাজবলহাট, হুগলি, পশ্চিমবঙ্গ',
  now()
)
ON CONFLICT (id) DO UPDATE SET
  store_name = EXCLUDED.store_name,
  whatsapp_number = EXCLUDED.whatsapp_number,
  offer_text = EXCLUDED.offer_text,
  opening_hours = EXCLUDED.opening_hours,
  address = EXCLUDED.address,
  updated_at = now();

-- ৪. হোমপেজ হিরো স্লাইডার (অ্যাডমিন থেকে সম্পাদনাযোগ্য)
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
    '11111111-1111-4111-8111-111111111111', '/images/hero.webp', '/products',
    '৩০+ বছরের বিশ্বাস', '30+ years of trust',
    'অজয় কুমার সানা', 'Ajay Kumar Sana', 'জুয়েলার্স', 'Jewellers',
    'বিশ্বাসের গয়না, প্রজন্মের সঙ্গী',
    'Jewellery of trust, a companion for generations',
    'সোনার গয়নায় বিশ্বাস ও ঐতিহ্যের একমাত্র ঠিকানা। হলমার্ক সোনার নেকলেস, বালা, কানের দুল, আংটি ও বিয়ের গয়নার বিশাল সংগ্রহ।',
    'Your home for gold jewellery built on trust and tradition. Explore our collection of hallmark gold necklaces, bangles, earrings, rings and bridal sets.',
    'হলমার্ক সোনা • পুরাতন সোনা বদল • জিরো-পেমেন্ট WhatsApp ইনকোয়ারি • রাজবলহাট',
    '100% Hallmark gold • Old gold exchange • Zero-payment WhatsApp inquiry • Rajbalhat',
    'আমাদের সংগ্রহ দেখুন', 'Explore our collection', 0, true
  ),
  (
    '22222222-2222-4222-8222-222222222222', '/images/bridal.webp', '/products?category=bridal',
    'বিয়ের বিশেষ গয়না', 'Exclusive Bridal Jewellery',
    'রাজকীয় ব্রাইডাল', 'Royal Bengali', 'কালেকশন', 'Bridal Sets',
    'বাঙালির ঐতিহ্য ও আভিজাত্যের সাজ', 'Timeless Elegance For Your Special Day',
    'বিয়ের শুভ দিনে অপরূপ সাজের জন্য নিখুঁত কারিগরির সোনার হার, সীতাহার, ঝুমকো ও বালার অপূর্ব ব্রাইডাল সেট।',
    'Exquisite handcrafted necklaces, sitahars, jhumkas and bangles crafted for unforgettable wedding grandeur.',
    'কাস্টম ডিজাইন সুবিধা • নিখুঁত হস্তশিল্প • জিরো-পেমেন্ট রিজার্ভেশন',
    'Custom Orders • Master Craftsmanship • Zero-Payment Reservation',
    'ব্রাইডাল কালেকশন দেখুন', 'Explore Bridal Collection', 1, true
  ),
  (
    '33333333-3333-4333-8333-333333333333', '/images/puja.webp', '/products?category=puja',
    'উৎসবের শুভ সূচনা', 'Festive Celebrations',
    'পূজা ও শুভ উৎসব', 'Festive Puja &', 'কালেকশন', 'Occasion Sets',
    'বিশুদ্ধ সোনার আলোয় প্রতিটি উৎসব হোক উজ্জ্বল',
    'Celebrate Every Milestone In Pure Gold',
    'দুর্গাপূজা, ধনতেরাস, বিবাহ ও পারিবারিক অনুষ্ঠানের জন্য বিশেষ নকশার হলমার্কযুক্ত সোনার গয়না।',
    'Auspicious hallmarked gold ornaments designed for Durga Puja, Dhanteras, weddings and cherished family moments.',
    'পুরাতন সোনা বদল • সহজ কিস্তি • তাৎক্ষণিক WhatsApp পরামর্শ',
    'Old Gold Exchange • Easy Instalments • Instant WhatsApp Consultation',
    'পূজা কালেকশন দেখুন', 'Explore Festive Collection', 2, true
  )
ON CONFLICT (id) DO UPDATE SET
  image_url = EXCLUDED.image_url,
  href = EXCLUDED.href,
  eyebrow_bn = EXCLUDED.eyebrow_bn,
  eyebrow_en = EXCLUDED.eyebrow_en,
  title1_bn = EXCLUDED.title1_bn,
  title1_en = EXCLUDED.title1_en,
  title2_bn = EXCLUDED.title2_bn,
  title2_en = EXCLUDED.title2_en,
  tagline_bn = EXCLUDED.tagline_bn,
  tagline_en = EXCLUDED.tagline_en,
  description_bn = EXCLUDED.description_bn,
  description_en = EXCLUDED.description_en,
  badge_bn = EXCLUDED.badge_bn,
  badge_en = EXCLUDED.badge_en,
  cta_label_bn = EXCLUDED.cta_label_bn,
  cta_label_en = EXCLUDED.cta_label_en,
  display_order = EXCLUDED.display_order,
  updated_at = now();
