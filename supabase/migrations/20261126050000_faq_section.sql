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
