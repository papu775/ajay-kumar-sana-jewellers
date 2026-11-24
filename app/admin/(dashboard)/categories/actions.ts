"use server";

import { revalidatePath, updateTag } from "next/cache";

import { getAdminUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { isValidUuid } from "@/lib/utils";
import { categorySchema } from "@/lib/validations";

const UNAUTHORIZED: ActionResult = {
  success: false,
  message: "আপনার সেশন শেষ হয়েছে। অনুগ্রহ করে আবার লগইন করুন।",
};

function revalidateCategoryPaths() {
  updateTag("categories");
  updateTag("products");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");
  revalidatePath("/admin/categories");
}

export async function createCategoryAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const user = await getAdminUser();
  if (!user) return UNAUTHORIZED;

  const parsed = categorySchema.safeParse({
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    display_order: Number(formData.get("display_order") ?? 0),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "ক্যাটাগরির তথ্য সঠিক নয়।",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("categories").insert({
    name: parsed.data.name,
    slug: parsed.data.slug,
    display_order: parsed.data.display_order ?? 0,
    is_active: true,
  });

  if (error) {
    console.error("createCategoryAction:", error.code, error.message);

    if (error.code === "23505") {
      return {
        success: false,
        message: "এই স্লাগটি আগে থেকেই ব্যবহৃত হয়েছে। অন্য স্লাগ দিন।",
        fieldErrors: { slug: ["এই স্লাগটি ইতিমধ্যে ব্যবহৃত হয়েছে"] },
      };
    }

    return {
      success: false,
      message: "ক্যাটাগরি যোগ করা যায়নি। আবার চেষ্টা করুন।",
    };
  }

  revalidateCategoryPaths();

  return { success: true, message: "নতুন ক্যাটাগরি যোগ করা হয়েছে।" };
}

export async function toggleCategoryAction(
  id: string,
  nextValue: boolean,
): Promise<ActionResult> {
  const user = await getAdminUser();
  if (!user) return UNAUTHORIZED;

  if (!isValidUuid(id)) {
    return { success: false, message: "ক্যাটাগরির আইডি সঠিক নয়।" };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("categories")
    .update({ is_active: nextValue })
    .eq("id", id);

  if (error) {
    console.error("toggleCategoryAction:", error.message);
    return {
      success: false,
      message: "ক্যাটাগরির অবস্থা পরিবর্তন করা যায়নি।",
    };
  }

  revalidateCategoryPaths();

  return {
    success: true,
    message: nextValue
      ? "ক্যাটাগরিটি এখন দৃশ্যমান।"
      : "ক্যাটাগরিটি লুকানো হয়েছে।",
  };
}

export async function moveCategoryAction(
  id: string,
  direction: "up" | "down",
): Promise<ActionResult> {
  const user = await getAdminUser();
  if (!user) return UNAUTHORIZED;

  if (!isValidUuid(id)) {
    return { success: false, message: "ক্যাটাগরির আইডি সঠিক নয়।" };
  }

  const supabase = await createClient();
  const { data: categories, error } = await supabase
    .from("categories")
    .select("id,display_order")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error || !categories) {
    console.error("moveCategoryAction:", error?.message);
    return { success: false, message: "ক্যাটাগরি তালিকা পাওয়া যায়নি।" };
  }

  const index = categories.findIndex((category) => category.id === id);
  const targetIndex = direction === "up" ? index - 1 : index + 1;

  if (index === -1 || targetIndex < 0 || targetIndex >= categories.length) {
    return { success: false, message: "এই দিকে সরানো সম্ভব নয়।" };
  }

  // Normalize all orders first so duplicate/null values cannot block the swap.
  const normalized = categories.map((category, position) => ({
    id: category.id,
    display_order: position,
  }));

  const current = normalized[index];
  const target = normalized[targetIndex];

  const { error: firstError } = await supabase
    .from("categories")
    .update({ display_order: target.display_order })
    .eq("id", current.id);

  if (firstError) {
    console.error("moveCategoryAction first:", firstError.message);
    return { success: false, message: "ক্রম পরিবর্তন করা যায়নি।" };
  }

  const { error: secondError } = await supabase
    .from("categories")
    .update({ display_order: current.display_order })
    .eq("id", target.id);

  if (secondError) {
    console.error("moveCategoryAction second:", secondError.message);
    return { success: false, message: "ক্রম পরিবর্তন করা যায়নি।" };
  }

  // Persist normalized positions if the list originally had duplicates.
  const needsNormalization = categories.some(
    (category, position) => (category.display_order ?? 0) !== position,
  );

  if (needsNormalization) {
    await Promise.all(
      normalized
        .filter((row) => row.id !== current.id && row.id !== target.id)
        .map((row) =>
          supabase
            .from("categories")
            .update({ display_order: row.display_order })
            .eq("id", row.id),
        ),
    );
  }

  revalidateCategoryPaths();

  return { success: true, message: "ক্রম আপডেট করা হয়েছে।" };
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  const user = await getAdminUser();
  if (!user) return UNAUTHORIZED;

  if (!isValidUuid(id)) {
    return { success: false, message: "ক্যাটাগরির আইডি সঠিক নয়।" };
  }

  const supabase = await createClient();

  const { count, error: countError } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("category_id", id);

  if (countError) {
    console.error("deleteCategoryAction count:", countError.message);
    return { success: false, message: "ক্যাটাগরি ব্যবহারের তথ্য পাওয়া যায়নি।" };
  }

  if ((count ?? 0) > 0) {
    return {
      success: false,
      message:
        "এই ক্যাটাগরিতে পণ্য রয়েছে। আগে পণ্যগুলো অন্য ক্যাটাগরিতে সরান বা মুছে ফেলুন।",
    };
  }

  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    console.error("deleteCategoryAction:", error.message);
    return { success: false, message: "ক্যাটাগরি মোছা যায়নি।" };
  }

  revalidateCategoryPaths();

  return { success: true, message: "ক্যাটাগরি মুছে ফেলা হয়েছে।" };
}
