"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import type { Json } from "@/lib/database.types";
import { getTranslator } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult, ContactSettingsConfig, GoldRatesConfig, NavItem } from "@/lib/types";
import { createSettingsSchema } from "@/lib/validations";

export async function updateSettingsAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return {
      success: false,
      message: t("adminActions.sessionExpired"),
    };
  }

  const parsed = createSettingsSchema(t).safeParse({
    store_name: String(formData.get("store_name") ?? ""),
    whatsapp_number: String(formData.get("whatsapp_number") ?? ""),
    opening_hours: String(formData.get("opening_hours") ?? ""),
    address: String(formData.get("address") ?? ""),
    offer_text: String(formData.get("offer_text") ?? ""),
    logo_url: String(formData.get("logo_url") ?? ""),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: t("adminActions.formInvalid"),
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  const payload = {
    id: 1,
    store_name: parsed.data.store_name,
    whatsapp_number: parsed.data.whatsapp_number,
    opening_hours: parsed.data.opening_hours,
    address: parsed.data.address,
    offer_text: parsed.data.offer_text || null,
    logo_url: parsed.data.logo_url || null,
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase
    .from("store_settings")
    .upsert(payload)
    .eq("id", 1);

  if (error) {
    console.error("updateSettingsAction:", error.message);
    return {
      success: false,
      message: t("adminActions.settingsSaveFailed"),
    };
  }

  updateTag("store-settings");
  revalidatePath("/");
  revalidatePath("/admin/settings");
  revalidatePath("/contact");

  return { success: true, message: t("adminActions.settingsSaved") };
}

export async function updateHeaderNavAction(
  navItems: NavItem[],
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return {
      success: false,
      message: t("adminActions.sessionExpired"),
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("store_settings")
    .update({
      header_nav: navItems as unknown as Json,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) {
    console.error("updateHeaderNavAction:", error.message);
    return {
      success: false,
      message: t("adminActions.settingsSaveFailed"),
    };
  }

  updateTag("store-settings");
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");

  return { success: true, message: t("adminActions.settingsSaved") };
}

export async function updateGoldRatesAction({
  showGoldRates,
  goldRates,
}: {
  showGoldRates: boolean;
  goldRates: GoldRatesConfig;
}): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return {
      success: false,
      message: t("adminActions.sessionExpired"),
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("store_settings")
    .update({
      show_gold_rates: showGoldRates,
      gold_rates: goldRates as unknown as Json,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) {
    console.error("updateGoldRatesAction:", error.message);
    return {
      success: false,
      message: t("adminActions.settingsSaveFailed"),
    };
  }

  updateTag("store-settings");
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");

  return { success: true, message: t("adminGoldRates.saved") };
}

export async function updateContactSettingsAction(
  contactSettings: ContactSettingsConfig,
): Promise<ActionResult> {
  const user = await getAdminUser();
  const { t } = await getTranslator();
  if (!user) {
    return {
      success: false,
      message: t("adminActions.sessionExpired"),
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("store_settings")
    .update({
      contact_settings: contactSettings as unknown as Json,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) {
    console.error("updateContactSettingsAction:", error.message);
    return {
      success: false,
      message: t("adminActions.settingsSaveFailed"),
    };
  }

  updateTag("store-settings");
  revalidatePath("/", "layout");
  revalidatePath("/contact");
  revalidatePath("/admin/settings");

  return { success: true, message: t("adminContact.saved") };
}
