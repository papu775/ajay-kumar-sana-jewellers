"use client";

import { buildStoragePath, compressImage } from "@/lib/image";
import { createClient } from "@/lib/supabase/client";

export async function uploadImage(file: File, folder: string) {
  const supabase = createClient();
  const compressed = await compressImage(file);
  const path = buildStoragePath(folder, compressed);

  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, compressed, {
      contentType: compressed.type,
      upsert: false,
      cacheControl: "31536000",
    });

  if (error) {
    throw new Error(
      error.message.includes("Bucket not found")
        ? "স্টোরেজ বাকেট পাওয়া যায়নি। Supabase Storage কনফিগারেশন যাচাই করুন।"
        : "ছবি আপলোড করা যায়নি। আবার চেষ্টা করুন।",
    );
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from("product-images").getPublicUrl(path);

  return { url: publicUrl, path };
}

export async function removeUploadedImage(path: string) {
  const supabase = createClient();
  await supabase.storage.from("product-images").remove([path]);
}
