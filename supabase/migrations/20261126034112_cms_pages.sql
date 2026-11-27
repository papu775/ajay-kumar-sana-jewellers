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
