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
