-- ১. Categories Table
CREATE TABLE public.categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ২. Products Table
CREATE TABLE public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  description TEXT,
  weight_or_spec TEXT,
  price_note TEXT,
  image_url TEXT NOT NULL,
  is_available BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes for faster filtering & sorting
CREATE INDEX idx_products_category_id ON public.products(category_id);
CREATE INDEX idx_products_is_available ON public.products(is_available);
CREATE INDEX idx_categories_display_order ON public.categories(display_order);

-- ৩. Store Settings Table (Single Row Config)
CREATE TABLE public.store_settings (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  store_name TEXT NOT NULL DEFAULT 'Ajay Kumar Sana Jewellers',
  whatsapp_number TEXT NOT NULL DEFAULT '919000000000',
  hero_banner_url TEXT,
  offer_text TEXT,
  opening_hours TEXT DEFAULT 'সকাল ১০টা - রাত ৮টা',
  address TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Insert default store settings row
INSERT INTO public.store_settings (id, store_name) VALUES (1, 'Ajay Kumar Sana Jewellers');

-- ৪. Enable Row Level Security (RLS)
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Public can view active categories"
  ON public.categories FOR SELECT
  USING (is_active = true);

CREATE POLICY "Public can view available products"
  ON public.products FOR SELECT
  USING (is_available = true);

CREATE POLICY "Public can view store settings"
  ON public.store_settings FOR SELECT
  USING (true);

-- Authenticated Admin Full Access Policies
CREATE POLICY "Admin full access on categories"
  ON public.categories FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin full access on products"
  ON public.products FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin full access on store_settings"
  ON public.store_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ৫. Storage Bucket & Policies ('product-images')
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');

CREATE POLICY "Admin can upload product images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Admin can update product images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'product-images');

CREATE POLICY "Admin can delete product images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'product-images');-- Add logo_url to store_settings with safe fallback
ALTER TABLE public.store_settings
ADD COLUMN IF NOT EXISTS logo_url TEXT;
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
-- দ্বিভাষিক পণ্য ও ক্যাটাগরি
ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS title_en TEXT,
  ADD COLUMN IF NOT EXISTS description_en TEXT,
  ADD COLUMN IF NOT EXISTS weight_or_spec_en TEXT,
  ADD COLUMN IF NOT EXISTS price_note_en TEXT;

ALTER TABLE public.categories
  ADD COLUMN IF NOT EXISTS name_en TEXT;

-- পণ্যের একাধিক কোণ থেকে তোলা ছবি
CREATE TABLE IF NOT EXISTS public.product_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_product_images_product
  ON public.product_images(product_id, display_order);

ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view product images"
  ON public.product_images FOR SELECT
  USING (true);

CREATE POLICY "Admin full access on product images"
  ON public.product_images FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- অফার / প্রচার (অ্যাডমিন থেকে যোগ ও সম্পাদনা)
CREATE TABLE IF NOT EXISTS public.offers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title_bn TEXT NOT NULL,
  title_en TEXT,
  description_bn TEXT,
  description_en TEXT,
  image_url TEXT,
  href TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_offers_active_order
  ON public.offers(is_active, display_order);

ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active offers"
  ON public.offers FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admin full access on offers"
  ON public.offers FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- বর্তমান বাংলা ডেটা থেকে ইংরেজি নাম পূরণ (যেখানে খালি)
UPDATE public.categories SET name_en = CASE slug
  WHEN 'necklace'    THEN 'Necklace'
  WHEN 'bala'        THEN 'Bangles'
  WHEN 'earrings'    THEN 'Earrings'
  WHEN 'rings'       THEN 'Rings'
  WHEN 'churi'       THEN 'Bracelets'
  WHEN 'mangalsutra' THEN 'Mangalsutra'
  WHEN 'bridal'      THEN 'Bridal'
  WHEN 'puja'        THEN 'Puja Collection'
  ELSE name
END
WHERE name_en IS NULL;
-- CMS পেজ: অ্যাডমিন প্যানেল থেকে তৈরি ও সম্পাদনাযোগ্য কনটেন্ট পেজ
-- (গোপনীয়তা নীতি, শর্তাবলী, সাধারণ প্রশ্ন ইত্যাদি)। বিষয়বস্তু CKEditor-এ
-- লেখা HTML হিসেবে সংরক্ষিত হয় এবং পাবলিক সাইটে /<slug> ঠিকানায় দেখানো হয়।
CREATE TABLE public.cms_pages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title_bn TEXT NOT NULL,
  title_en TEXT,
  content_bn TEXT NOT NULL DEFAULT '',
  content_en TEXT,
  meta_description_bn TEXT,
  meta_description_en TEXT,
  is_published BOOLEAN NOT NULL DEFAULT true,
  show_in_footer BOOLEAN NOT NULL DEFAULT true,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT cms_pages_slug_format
    CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

-- ফুটারের লিংক ও অ্যাডমিন তালিকা—দুই জায়গাতেই প্রকাশিত পেজের ক্রম দরকার।
CREATE INDEX idx_cms_pages_published_order
  ON public.cms_pages (display_order)
  WHERE is_published = true;

ALTER TABLE public.cms_pages ENABLE ROW LEVEL SECURITY;

-- পাবলিক শুধু প্রকাশিত পেজ পড়তে পারে
CREATE POLICY "Public can view published CMS pages"
  ON public.cms_pages FOR SELECT
  USING (is_published = true);

-- লগইন করা অ্যাডমিন সম্পূর্ণ অ্যাক্সেস পায়
CREATE POLICY "Admin full access on CMS pages"
  ON public.cms_pages FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

GRANT SELECT ON public.cms_pages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cms_pages TO authenticated;

-- শুরুতে প্রয়োজনীয় কনটেন্ট পেজগুলো যোগ করা হচ্ছে। অ্যাডমিন পরে এগুলো
-- সম্পাদনা বা নতুন পেজ যোগ করতে পারবেন।
INSERT INTO public.cms_pages (
  slug, title_bn, title_en,
  content_bn, content_en,
  meta_description_bn, meta_description_en,
  is_published, show_in_footer, display_order
) VALUES
  (
    'privacy-policy',
    'গোপনীয়তা নীতি',
    'Privacy Policy',
    '<h2>আমরা কী তথ্য সংগ্রহ করি</h2>
<p>অজয় কুমার সানা জুয়েলার্স ওয়েবসাইটে আপনি যখন যোগাযোগ ফর্ম পূরণ করেন বা WhatsApp-এ বার্তা পাঠান, তখন আপনার নাম, ফোন নম্বর ও আপনার লেখা বার্তা আমাদের কাছে পৌঁছায়। আমরা শুধু আপনার প্রশ্নের উত্তর দিতে ও বুকিংয়ের অনুরোধ পরিচালনা করতে এই তথ্য ব্যবহার করি।</p>
<h2>আমরা কী তথ্য সংগ্রহ করি না</h2>
<ul>
<li>আমরা কোনো অনলাইন পেমেন্ট গ্রহণ করি না, তাই কোনো কার্ড বা ব্যাংক তথ্য সংগ্রহ করা হয় না।</li>
<li>আমরা আপনার সম্মতি ছাড়া কোনো তথ্য তৃতীয় পক্ষের কাছে বিক্রি বা বিতরণ করি না।</li>
</ul>
<h2>কুকি ও পছন্দের তালিকা</h2>
<p>ভাষা নির্বাচন ও আপনার পছন্দের তালিকা (shortlist) আপনার ব্রাউজারে সংরক্ষিত থাকে। এই তথ্য আমাদের সার্ভারে পাঠানো হয় না এবং আপনি ব্রাউজারের ডেটা মুছে ফেললে তা মুছে যায়।</p>
<h2>আপনার অধিকার</h2>
<p>আপনার সংরক্ষিত তথ্য দেখতে, সংশোধন করতে বা মুছে ফেলতে চাইলে আমাদের সাথে যোগাযোগ করুন। আমরা যুক্তিসঙ্গত সময়ের মধ্যে আপনার অনুরোধের উত্তর দেব।</p>',
    '<h2>What information we collect</h2>
<p>When you submit the contact form on the Ajay Kumar Sana Jewellers website or message us on WhatsApp, we receive your name, phone number and the message you write. We use this information only to answer your questions and manage booking requests.</p>
<h2>What we do not collect</h2>
<ul>
<li>We do not accept online payments, so we never collect card or bank details.</li>
<li>We do not sell or share your information with third parties without your consent.</li>
</ul>
<h2>Cookies and your shortlist</h2>
<p>Your language preference and shortlist are stored in your browser. This data is not sent to our servers and is removed when you clear your browser data.</p>
<h2>Your rights</h2>
<p>To view, correct or delete the information we hold, please contact us. We will respond to your request within a reasonable time.</p>',
    'অজয় কুমার সানা জুয়েলার্স কীভাবে আপনার নাম, ফোন নম্বর ও বার্তা ব্যবহার করে এবং আপনার গোপনীয়তার অধিকার কী—জানুন।',
    'How Ajay Kumar Sana Jewellers uses your name, phone number and messages, and what your privacy rights are.',
    true, true, 0
  ),
  (
    'terms-and-conditions',
    'শর্তাবলী',
    'Terms & Conditions',
    '<h2>ওয়েবসাইট ব্যবহারের শর্ত</h2>
<p>এই ওয়েবসাইটটি অজয় কুমার সানা জুয়েলার্সের গয়নার সংগ্রহ দেখার, পছন্দের তালিকা তৈরি করার এবং WhatsApp-এ বুকিংয়ের অনুরোধ পাঠানোর জন্য। ওয়েবসাইট ব্যবহার করে আপনি এই শর্তাবলীতে সম্মত হচ্ছেন।</p>
<h2>পণ্যের তথ্য ও মূল্য</h2>
<ul>
<li>ওয়েবসাইটে দেখানো ছবি ও বিবরণ প্রস্তাবিত ডিজাইনের জন্য; হাতে তৈরি গয়নায় সামান্য পার্থক্য থাকতে পারে।</li>
<li>সোনার দাম প্রতিদিন পরিবর্তিত হয়। ওয়েবসাইটে দেখানো মূল্য আনুমানিক; চূড়ান্ত মূল্য দোকানে ওজন ও দিনের রেট অনুযায়ী নির্ধারিত হয়।</li>
<li>পণ্যের স্টক ও ডিজাইন আগাম নোটিশ ছাড়াই পরিবর্তন হতে পারে।</li>
</ul>
<h2>বুকিং ও পেমেন্ট</h2>
<p>এই ওয়েবসাইটে কোনো অনলাইন পেমেন্ট নেই। WhatsApp-এ পাঠানো অনুরোধ বুকিং নিশ্চিত করে না; দোকানে এসে গয়না দেখে, ওজন ও মূল্য যাচাই করে তবেই বুকিং চূড়ান্ত হয়।</p>
<h2>যোগাযোগ</h2>
<p>শর্তাবলী সম্পর্কে কোনো প্রশ্ন থাকলে যোগাযোগ পেজে দেওয়া ফোন বা WhatsApp নম্বরে আমাদের সাথে কথা বলুন।</p>',
    '<h2>Terms of website use</h2>
<p>This website lets you browse the Ajay Kumar Sana Jewellers collection, build a shortlist and send booking requests on WhatsApp. By using the website you agree to these terms.</p>
<h2>Product information and pricing</h2>
<ul>
<li>Photographs and descriptions show the proposed design; handcrafted pieces may vary slightly.</li>
<li>Gold prices change every day. Prices shown on the website are indicative; the final price is confirmed in store based on weight and the rate of the day.</li>
<li>Stock and designs may change without prior notice.</li>
</ul>
<h2>Booking and payment</h2>
<p>There is no online payment on this website. A WhatsApp request does not confirm a booking; a booking is confirmed only after you visit the store and verify the piece, weight and price.</p>
<h2>Contact</h2>
<p>If you have any questions about these terms, call or message us using the phone or WhatsApp number on the contact page.</p>',
    'অজয় কুমার সানা জুয়েলার্স ওয়েবসাইট ব্যবহার, পণ্যের তথ্য, মূল্য, বুকিং ও পেমেন্ট সম্পর্কিত শর্তাবলী।',
    'Terms for using the Ajay Kumar Sana Jewellers website, including product information, pricing, booking and payment.',
    true, true, 1
  ),
  (
    'booking-policy',
    'বুকিং ও পেমেন্ট নীতি',
    'Booking & Payment Policy',
    '<h2>বুকিং কীভাবে কাজ করে</h2>
<ol>
<li>ওয়েবসাইটে পছন্দের গয়না বেছে নিয়ে WhatsApp-এ বুকিংয়ের অনুরোধ পাঠান।</li>
<li>আমরা ফোন বা WhatsApp-এ আপনার পছন্দ, সাইজ ও সময় নিশ্চিত করব।</li>
<li>দোকানে এসে গয়না দেখে, ওজন ও মূল্য যাচাই করে বুকিং চূড়ান্ত করুন।</li>
</ol>
<h2>পেমেন্ট</h2>
<ul>
<li>ওয়েবসাইটে কোনো অনলাইন পেমেন্ট নেই।</li>
<li>দোকানে নগদ, UPI বা কার্ড—যা সুবিধাজনক, তা দিয়েই পেমেন্ট করতে পারবেন।</li>
<li>কোনো অগ্রিম পেমেন্টের প্রয়োজন হলে দোকানে সরাসরি আলোচনা করা হবে।</li>
</ul>
<h2>বুকিং বাতিল</h2>
<p>পরিকল্পনা বদলালে যত দ্রুত সম্ভব আমাদের জানান, যাতে গয়নাটি অন্য গ্রাহকের জন্য রাখা যায়।</p>
<h2>পুরাতন সোনা বদল</h2>
<p>পুরাতন সোনা বদলাতে চাইলে গয়নাটি সঙ্গে আনুন। আমরা স্বচ্ছ ওজনে যাচাই করে দিনের রেট অনুযায়ী মূল্য নির্ধারণ করব।</p>',
    '<h2>How booking works</h2>
<ol>
<li>Choose the jewellery you like on the website and send a booking request on WhatsApp.</li>
<li>We will confirm your choice, size and preferred time by phone or WhatsApp.</li>
<li>Visit the store to see the piece and confirm the booking after checking weight and price.</li>
</ol>
<h2>Payment</h2>
<ul>
<li>There is no online payment on this website.</li>
<li>In store you can pay by cash, UPI or card, whichever is convenient.</li>
<li>If an advance payment is needed, it will be discussed with you directly in store.</li>
</ul>
<h2>Cancelling a booking</h2>
<p>If your plans change, please tell us as early as possible so the piece can be made available to other customers.</p>
<h2>Old gold exchange</h2>
<p>If you want to exchange old gold, bring the jewellery with you. We will weigh it transparently and calculate the value at the rate of the day.</p>',
    'অজয় কুমার সানা জুয়েলার্সে WhatsApp বুকিং, দোকানে মূল্য যাচাই, পেমেন্ট ও পুরাতন সোনা বদলের নীতি।',
    'How WhatsApp booking, in-store price confirmation, payment and old gold exchange work at Ajay Kumar Sana Jewellers.',
    true, true, 2
  ),
  (
    'faq',
    'সাধারণ প্রশ্ন',
    'Frequently Asked Questions',
    '<h2>আপনি কি অনলাইনে গয়না কিনতে পারেন?</h2>
<p>না। ওয়েবসাইটটি গয়না দেখার ও পছন্দের তালিকা তৈরির জন্য। বুকিং ও কেনাকাটা দোকানে এসে সম্পন্ন হয়।</p>
<h2>দাম কি ওয়েবসাইটে দেখানো হয়?</h2>
<p>কিছু গয়নায় আনুমানিক মূল্য লেখা থাকে। সোনার রেট প্রতিদিন বদলায়, তাই চূড়ান্ত মূল্য দোকানে ওজন ও দিনের রেট অনুযায়ী নির্ধারিত হয়।</p>
<h2>গয়না কি হলমার্কযুক্ত?</h2>
<p>হ্যাঁ, আমাদের সোনার গয়না হলমার্কযুক্ত। purity ও ওজন সম্পর্কে বিস্তারিত জানতে দোকানে আমাদের সাথে কথা বলুন।</p>
<h2>পুরাতন সোনা বদল করা যায়?</h2>
<p>হ্যাঁ। পুরাতন সোনা বদলে নতুন গয়না নিতে পারবেন। স্বচ্ছ ওজন ও দিনের রেট অনুযায়ী মূল্য নির্ধারণ করা হয়।</p>
<h2>কাস্টম ডিজাইন করানো যায়?</h2>
<p>হ্যাঁ। আপনার পছন্দের ডিজাইন, সাইজ ও বাজেট জানালে আমাদের কারিগররা সে অনুযায়ী গয়না তৈরি করে দিতে পারেন। বিস্তারিত সময় ও খরচ দোকানে আলোচনা করে নিশ্চিত করা হয়।</p>
<h2>কীভাবে যোগাযোগ করবেন?</h2>
<p>যোগাযোগ পেজে দেওয়া ফোন নম্বরে কল করুন অথবা WhatsApp-এ মেসেজ করুন। দোকানের ঠিকানা ও খোলার সময়ও সেখানে দেওয়া আছে।</p>',
    '<h2>Can you buy jewellery online?</h2>
<p>No. The website is for browsing the collection and building a shortlist. Booking and purchase are completed in store.</p>
<h2>Are prices shown on the website?</h2>
<p>Some pieces show an indicative price. Gold rates change daily, so the final price is confirmed in store based on weight and the rate of the day.</p>
<h2>Is the jewellery hallmarked?</h2>
<p>Yes, our gold jewellery is hallmarked. Talk to us in store for detailed purity and weight information.</p>
<h2>Can I exchange old gold?</h2>
<p>Yes. You can exchange old gold for new jewellery. The value is calculated with transparent weighing and the rate of the day.</p>
<h2>Do you make custom designs?</h2>
<p>Yes. Share your preferred design, size and budget and our craftsmen can make the piece accordingly. The final time and cost are confirmed in store.</p>
<h2>How can I contact you?</h2>
<p>Call the phone number on the contact page or message us on WhatsApp. The store address and opening hours are also listed there.</p>',
    'অজয় কুমার সানা জুয়েলার্স সম্পর্কে সাধারণ প্রশ্ন—অনলাইন কেনাকাটা, মূল্য, হলমার্ক, পুরাতন সোনা বদল ও কাস্টম ডিজাইন।',
    'Common questions about Ajay Kumar Sana Jewellers—online shopping, pricing, hallmarking, old gold exchange and custom designs.',
    true, true, 3
  )
ON CONFLICT (slug) DO NOTHING;
-- সাধারণ প্রশ্ন (FAQ) এখন কনটেন্ট পেজ নয়। অ্যাডমিন আলাদা প্রশ্ন-উত্তর
-- এন্ট্রি হিসেবে পরিচালনা করেন এবং পাবলিক সাইটে /faq পেজে অ্যাকর্ডিয়নে
-- দেখানো হয়। বাংলা ও ইংরেজি—দুই ভাষাতেই প্রশ্ন ও উত্তর সংরক্ষিত হয়।
CREATE TABLE public.faqs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  question_bn TEXT NOT NULL,
  question_en TEXT,
  answer_bn TEXT NOT NULL,
  answer_en TEXT,
  display_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_faqs_active_order
  ON public.faqs (display_order)
  WHERE is_active = true;

ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

-- পাবলিক শুধু সক্রিয় প্রশ্ন পড়তে পারে
CREATE POLICY "Public can view active FAQs"
  ON public.faqs FOR SELECT
  USING (is_active = true);

-- লগইন করা অ্যাডমিন সম্পূর্ণ অ্যাক্সেস পায়
CREATE POLICY "Admin full access on FAQs"
  ON public.faqs FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

GRANT SELECT ON public.faqs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.faqs TO authenticated;

-- আগের FAQ কনটেন্ট পেজ থেকে বিষয়বস্তু এখানে স্থানান্তর করা হচ্ছে।
INSERT INTO public.faqs (
  question_bn, question_en, answer_bn, answer_en, display_order, is_active
) VALUES
  (
    'আপনি কি অনলাইনে গয়না কিনতে পারেন?',
    'Can you buy jewellery online?',
    'না। ওয়েবসাইটটি গয়না দেখার ও পছন্দের তালিকা তৈরির জন্য। বুকিং ও কেনাকাটা দোকানে এসে সম্পন্ন হয়।',
    'No. The website is for browsing the collection and building a shortlist. Booking and purchase are completed in store.',
    0, true
  ),
  (
    'দাম কি ওয়েবসাইটে দেখানো হয়?',
    'Are prices shown on the website?',
    'কিছু গয়নায় আনুমানিক মূল্য লেখা থাকে। সোনার রেট প্রতিদিন বদলায়, তাই চূড়ান্ত মূল্য দোকানে ওজন ও দিনের রেট অনুযায়ী নির্ধারিত হয়।',
    'Some pieces show an indicative price. Gold rates change daily, so the final price is confirmed in store based on weight and the rate of the day.',
    1, true
  ),
  (
    'গয়না কি হলমার্কযুক্ত?',
    'Is the jewellery hallmarked?',
    'হ্যাঁ, আমাদের সোনার গয়না হলমার্কযুক্ত। purity ও ওজন সম্পর্কে বিস্তারিত জানতে দোকানে আমাদের সাথে কথা বলুন।',
    'Yes, our gold jewellery is hallmarked. Talk to us in store for detailed purity and weight information.',
    2, true
  ),
  (
    'পুরাতন সোনা বদল করা যায়?',
    'Can I exchange old gold?',
    'হ্যাঁ। পুরাতন সোনা বদলে নতুন গয়না নিতে পারবেন। স্বচ্ছ ওজন ও দিনের রেট অনুযায়ী মূল্য নির্ধারণ করা হয়।',
    'Yes. You can exchange old gold for new jewellery. The value is calculated with transparent weighing and the rate of the day.',
    3, true
  ),
  (
    'কাস্টম ডিজাইন করানো যায়?',
    'Do you make custom designs?',
    'হ্যাঁ। আপনার পছন্দের ডিজাইন, সাইজ ও বাজেট জানালে আমাদের কারিগররা সে অনুযায়ী গয়না তৈরি করে দিতে পারেন। বিস্তারিত সময় ও খরচ দোকানে আলোচনা করে নিশ্চিত করা হয়।',
    'Yes. Share your preferred design, size and budget and our craftsmen can make the piece accordingly. The final time and cost are confirmed in store.',
    4, true
  ),
  (
    'কীভাবে যোগাযোগ করবেন?',
    'How can I contact you?',
    'যোগাযোগ পেজে দেওয়া ফোন নম্বরে কল করুন অথবা WhatsApp-এ মেসেজ করুন। দোকানের ঠিকানা ও খোলার সময়ও সেখানে দেওয়া আছে।',
    'Call the phone number on the contact page or message us on WhatsApp. The store address and opening hours are also listed there.',
    5, true
  );

-- FAQ আর আলাদা সেকশন, তাই পুরনো CMS পেজটি সরিয়ে দেওয়া হচ্ছে।
DELETE FROM public.cms_pages WHERE slug = 'faq';
-- Add header_nav JSONB column to store_settings for dynamic header menu management
ALTER TABLE public.store_settings
ADD COLUMN IF NOT EXISTS header_nav JSONB DEFAULT NULL;
-- About Us Settings Table (Single Row Config)
-- অ্যাডমিন প্যানেল থেকে 'আমাদের সম্পর্কে' পেজ এবং হোমপেজের About সেকশন ডায়নামিক করার জন্য।
CREATE TABLE public.about_settings (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  
  -- হেডার সেকশন
  eyebrow_bn TEXT NOT NULL DEFAULT 'আমাদের পরিচয়',
  eyebrow_en TEXT DEFAULT 'Our Story',
  title_bn TEXT NOT NULL DEFAULT 'আমাদের সম্পর্কে',
  title_en TEXT DEFAULT 'About Us',
  description_bn TEXT NOT NULL DEFAULT 'বিশ্বাস, ঐতিহ্য ও কারিগরির এক অনন্য মেলবন্ধন—রাজবলহাটের বুকে তিন দশকেরও বেশি সময় ধরে আপনার পাশে।',
  description_en TEXT DEFAULT 'A unique blend of trust, heritage and craftsmanship—proudly serving families in Rajbalhat for over three decades.',
  
  -- মূল পরিচিতি ও স্টোরি
  image_url TEXT NOT NULL DEFAULT '/images/storefront.webp',
  image_alt_bn TEXT DEFAULT 'অজয় কুমার সানা জুয়েলার্সের দোকানের দৃশ্য',
  image_alt_en TEXT DEFAULT 'Ajay Kumar Sana Jewellers Storefront',
  years_badge_bn TEXT NOT NULL DEFAULT '৩০+',
  years_badge_en TEXT NOT NULL DEFAULT '30+',
  years_label_bn TEXT NOT NULL DEFAULT 'বছরের ঐতিহ্য',
  years_label_en TEXT NOT NULL DEFAULT 'Years of Heritage',
  story_heading_bn TEXT NOT NULL DEFAULT 'বিশ্বাসের গয়না, প্রজন্মের সঙ্গী',
  story_heading_en TEXT NOT NULL DEFAULT 'Jewellery of Trust, Companion of Generations',
  story_p1_bn TEXT NOT NULL DEFAULT 'শুধু একটি গয়নার দোকান নয়—এটি রাজবলহাটের বহু পরিবারের বিশেষ মুহূর্তের সঙ্গী। বিয়ে, অন্নপ্রাশন, পূজা বা উপহার—প্রতিটি অনুষ্ঠানে আমাদের গয়না জড়িয়ে আছে ভালোবাসার স্মৃতিতে।',
  story_p1_en TEXT DEFAULT 'More than just a jewellery store—we are part of special moments for countless families across Rajbalhat. From weddings and pujas to celebrations and heirloom gifts, our jewellery is woven with treasured memories.',
  story_p2_bn TEXT NOT NULL DEFAULT 'আমরা বিশ্বাস করি, গয়না কেনা মানে শুধু সোনা কেনা নয়; এটি একটি আবেগ, একটি সম্পর্ক এবং প্রজন্ম থেকে প্রজন্মে হস্তান্তরিত ঐতিহ্য। তাই প্রতিটি গ্রাহককে পরিবারের সদস্যের মতো যত্ন দিই।',
  story_p2_en TEXT DEFAULT 'We believe purchasing jewellery is not simply buying gold; it is an emotion, a relationship, and a timeless tradition passed from generation to generation.',
  story_p3_bn TEXT NOT NULL DEFAULT 'হলমার্ক সোনা, স্বচ্ছ মূল্য, দক্ষ কারিগরি এবং আন্তরিক সেবা—এই চারটি স্তম্ভের উপর দাঁড়িয়ে আমাদের পথচলা।',
  story_p3_en TEXT DEFAULT 'Hallmark purity, transparent pricing, skilled craftsmanship and heartfelt service—these four pillars guide everything we do.',
  
  -- স্ট্যাটাস হাইলাইটস
  stat1_value_bn TEXT DEFAULT '১০,০০০+',
  stat1_value_en TEXT DEFAULT '10,000+',
  stat1_label_bn TEXT DEFAULT 'সুখী গ্রাহক',
  stat1_label_en TEXT DEFAULT 'Happy Customers',
  stat2_value_bn TEXT DEFAULT '৫,০০০+',
  stat2_value_en TEXT DEFAULT '5,000+',
  stat2_label_bn TEXT DEFAULT 'ডিজাইনের সংগ্রহ',
  stat2_label_en TEXT DEFAULT 'Design Collection',
  
  -- মূল্যবোধ (Values)
  values_title_bn TEXT DEFAULT 'আমাদের মূল্যবোধ',
  values_title_en TEXT DEFAULT 'Our Core Values',
  values_subtitle_bn TEXT DEFAULT 'প্রতিটি গয়না তৈরি হয় যত্নে, প্রতিটি সম্পর্ক গড়ে ওঠে বিশ্বাসে।',
  values_subtitle_en TEXT DEFAULT 'Every piece made with care, every relationship built on trust.',
  values JSONB NOT NULL DEFAULT '[
    {
      "id": "purity",
      "icon": "shield",
      "title_bn": "বিশুদ্ধতা",
      "title_en": "Purity",
      "description_bn": "প্রতিটি গয়না হলমার্ক যাচাইকৃত সোনা দিয়ে তৈরি। গ্রাহকের আস্থাই আমাদের সবচেয়ে বড় সম্পদ।",
      "description_en": "Every piece is crafted from hallmark certified gold. Customer trust is our greatest asset."
    },
    {
      "id": "craft",
      "icon": "scissors",
      "title_bn": "কারিগরি",
      "title_en": "Craftsmanship",
      "description_bn": "দক্ষ কারিগরদের নিখুঁত হাতের কাজে ফুটে ওঠে বাংলার ঐতিহ্যবাহী নকশা ও আধুনিক ডিজাইন।",
      "description_en": "Skilled artisans blend traditional Bengali motifs with contemporary design elegance."
    },
    {
      "id": "heritage",
      "icon": "award",
      "title_bn": "ঐতিহ্য",
      "title_en": "Heritage",
      "description_bn": "তিন দশকেরও বেশি সময় ধরে রাজবলহাটের পরিবারগুলো তাদের বিশেষ দিনে আমাদের উপর আস্থা রাখছে।",
      "description_en": "For more than three decades, families in Rajbalhat have trusted us for their special celebrations."
    },
    {
      "id": "service",
      "icon": "heart",
      "title_bn": "সেবা",
      "title_en": "Service",
      "description_bn": "পুরাতন সোনা বদল, কাস্টম ডিজাইন, বুকিং ও সহজ কিস্তির সুবিধা—সবই এক ছাদের নিচে।",
      "description_en": "Old gold exchange, custom orders, booking and easy assistance—all under one roof."
    }
  ]'::jsonb,
  
  -- পথচলা (Journey / Milestones)
  journey_title_bn TEXT DEFAULT 'আমাদের পথচলা',
  journey_title_en TEXT DEFAULT 'Our Journey',
  journey_subtitle_bn TEXT DEFAULT 'তিন দশকের যাত্রায় বিশ্বাস, পরিশ্রম ও ভালোবাসার গল্প।',
  journey_subtitle_en TEXT DEFAULT 'A three-decade journey of trust, dedication and craftsmanship.',
  journey JSONB NOT NULL DEFAULT '[
    {
      "id": "start",
      "year_bn": "শুরু",
      "year_en": "Start",
      "title_bn": "রাজবলহাটে যাত্রা",
      "title_en": "Journey in Rajbalhat",
      "description_bn": "ছোট পরিসরে শুরু হয়েছিল আমাদের যাত্রা। স্থানীয় পরিবারগুলোর বিশ্বাস ও ভালোবাসায় পথচলা এগিয়ে চলে।",
      "description_en": "Our journey began on a modest scale, driven forward by the trust and love of local families."
    },
    {
      "id": "grow",
      "year_bn": "বিস্তার",
      "year_en": "Growth",
      "title_bn": "নতুন ডিজাইনের সংগ্রহ",
      "title_en": "Expanding Collections",
      "description_bn": "ঐতিহ্যবাহী বাংলার গয়নার পাশাপাশি আধুনিক ডিজাইন যুক্ত করে সংগ্রহকে আরও সমৃদ্ধ করা হয়।",
      "description_en": "Enriching our collection by introducing contemporary designs alongside traditional Bengal ornaments."
    },
    {
      "id": "today",
      "year_bn": "আজ",
      "year_en": "Today",
      "title_bn": "প্রজন্মের বিশ্বাস",
      "title_en": "Generations of Trust",
      "description_bn": "১০,০০০+ সুখী গ্রাহক, ৫,০০০+ ডিজাইন এবং তিন দশকের আস্থা নিয়ে আমরা আপনাদের পাশে আছি।",
      "description_en": "Standing beside you with 10,000+ happy customers, 5,000+ designs, and three decades of heritage."
    }
  ]'::jsonb,
  
  -- CTA ব্যানার
  cta_title_bn TEXT DEFAULT 'আপনার বিশেষ দিনটি আমাদের দায়িত্ব',
  cta_title_en TEXT DEFAULT 'Your Special Day Is Our Privilege',
  cta_description_bn TEXT DEFAULT 'বিয়ের গয়না, পূজার গয়না বা কাস্টম ডিজাইন—আপনার পছন্দের গয়না নিয়ে আমাদের সাথে কথা বলুন। আমরা আপনাকে সেরা পরামর্শ দিতে প্রস্তুত।',
  cta_description_en TEXT DEFAULT 'Bridal jewellery, puja ornaments or custom designs—talk to us about your choices. We are ready to assist you.',
  
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Row Level Security (RLS) সক্রিয়করণ
ALTER TABLE public.about_settings ENABLE ROW LEVEL SECURITY;

-- পাবলিক কেবল পড়ার অনুমতি পাবে
CREATE POLICY "Public can view about settings"
  ON public.about_settings FOR SELECT
  USING (true);

-- অথেনটিকেটেড অ্যাডমিন সম্পুর্ণ অ্যাক্সেস পাবে
CREATE POLICY "Admin full access on about_settings"
  ON public.about_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- প্রয়োজনীয় রোল প্রিভিলেজ প্রদান
GRANT SELECT ON public.about_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.about_settings TO authenticated;

-- প্রাথমিক রেকর্ড যোগ করা
INSERT INTO public.about_settings (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;
-- 1. Extend store_settings table for Gold Rates, Reviews Toggle, and Contact Page settings
ALTER TABLE public.store_settings 
  ADD COLUMN IF NOT EXISTS show_gold_rates BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS gold_rates JSONB DEFAULT '{"24k": 7850, "22k": 7250, "18k": 5980, "silver": 94}'::jsonb,
  ADD COLUMN IF NOT EXISTS show_reviews BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS contact_settings JSONB DEFAULT '{"heading_bn": "যোগাযোগ করুন", "heading_en": "Contact Us", "description_bn": "যেকোনো গয়না, কাস্টম অর্ডার বা পরামর্শের জন্য আমাদের সাথে কথা বলুন।", "description_en": "Reach out to us for hallmark jewellery inquiries, custom design orders or store visits.", "secondary_phone": "", "email": "ajaykumarsanajewellers@gmail.com", "google_maps_embed": ""}'::jsonb;

-- 2. Create customer_reviews table
CREATE TABLE IF NOT EXISTS public.customer_reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT,
  purchase TEXT,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE public.customer_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view approved reviews"
  ON public.customer_reviews FOR SELECT
  USING (is_approved = true);

CREATE POLICY "Public can submit reviews"
  ON public.customer_reviews FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admin full access on customer_reviews"
  ON public.customer_reviews FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
-- ==============================================================================
-- Grant permissions to 'anon' and 'authenticated' roles in schema 'public'
-- Fixes: "permission denied for table hero_slides", "permission denied for table products", etc.
-- ==============================================================================

-- ১. public স্কিমা ব্যবহারের অনুমতি
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- ২. বিদ্যমান সব টেবিলের জন্য পারমিশন:
-- - anon (পাবলিক/সাধারণ ভিজিটর) কেবল পড়তে (SELECT) পারবে (যা RLS পলিসি দিয়ে নিয়ন্ত্রিত)
-- - authenticated (লগইন করা অ্যাডমিন) পড়তে, লিখতে, আপডেট ও ডিলিট করতে পারবে
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;

-- ৩. সিকোয়েন্সের অনুমতি
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- ৪. ভবিষ্যতে তৈরি হওয়া যেকোনো নতুন টেবিল ও সিকোয়েন্সের জন্য ডিফল্ট পারমিশন
ALTER DEFAULT PRIVILEGES IN SCHEMA public 
GRANT SELECT ON TABLES TO anon;

ALTER DEFAULT PRIVILEGES IN SCHEMA public 
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public 
GRANT ALL ON SEQUENCES TO anon, authenticated;
