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
