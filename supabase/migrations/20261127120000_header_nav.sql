-- Add header_nav JSONB column to store_settings for dynamic header menu management
ALTER TABLE public.store_settings
ADD COLUMN IF NOT EXISTS header_nav JSONB DEFAULT NULL;
