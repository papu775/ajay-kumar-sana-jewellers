-- Add logo_url to store_settings with safe fallback
ALTER TABLE public.store_settings
ADD COLUMN IF NOT EXISTS logo_url TEXT;
