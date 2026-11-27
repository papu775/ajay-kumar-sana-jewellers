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
