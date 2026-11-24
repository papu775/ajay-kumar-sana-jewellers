"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { settingsSchema } from "@/lib/validations";

export async function updateSettingsAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  if (!user) {
    return {
      success: false,
      message: "আপনার সেশন শেষ হয়েছে। অনুগ্রহ করে আবার লগইন করুন।",
    };
  }

  const parsed = settingsSchema.safeParse({
    store_name: String(formData.get("store_name") ?? ""),
    whatsapp_number: String(formData.get("whatsapp_number") ?? ""),
    opening_hours: String(formData.get("opening_hours") ?? ""),
    address: String(formData.get("address") ?? ""),
    offer_text: String(formData.get("offer_text") ?? ""),
    hero_banner_url: String(formData.get("hero_banner_url") ?? ""),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "কিছু তথ্য সঠিক নয়। নিচের ত্রুটিগুলো দেখুন।",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("store_settings")
    .upsert({
      id: 1,
      store_name: parsed.data.store_name,
      whatsapp_number: parsed.data.whatsapp_number,
      opening_hours: parsed.data.opening_hours,
      address: parsed.data.address,
      offer_text: parsed.data.offer_text || null,
      hero_banner_url: parsed.data.hero_banner_url || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) {
    console.error("updateSettingsAction:", error.message);
    return {
      success: false,
      message: "সেটিংস সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।",
    };
  }

  updateTag("store-settings");
  revalidatePath("/");
  revalidatePath("/admin/settings");
  revalidatePath("/contact");

  return { success: true, message: "দোকানের সেটিংস সংরক্ষণ করা হয়েছে।" };
}
