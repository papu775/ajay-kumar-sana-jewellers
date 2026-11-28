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
