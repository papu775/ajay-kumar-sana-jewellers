"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Loader2,
  Save,
} from "lucide-react";

import { ImageUploader } from "@/components/admin/ImageUploader";
import { saveProductAction } from "@/app/admin/(dashboard)/products/actions";
import { uploadImage, removeUploadedImage } from "@/lib/upload";
import type { ActionResult, Category, Product } from "@/lib/types";
import { productSchema } from "@/lib/validations";

type ProductFormProps = {
  categories: Category[];
  initialProduct?: Product | null;
  mode: "create" | "edit";
};

const initialState: ActionResult = { success: false };

function fieldError(
  state: ActionResult,
  localErrors: Record<string, string[]>,
  field: string,
) {
  return state.fieldErrors?.[field]?.[0] ?? localErrors[field]?.[0];
}

export function ProductForm({
  categories,
  initialProduct,
  mode,
}: ProductFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveProductAction,
    initialState,
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialProduct?.image_url ?? null,
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [localErrors, setLocalErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function onImageChange(file: File | null) {
    if (previewUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }

    setImageFile(file);
    setUploadError(null);

    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(initialProduct?.image_url ?? null);
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLocalErrors({});
    setUploadError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const provisionalImageUrl =
      imageFile || previewUrl
        ? previewUrl || "pending"
        : "";

    const provisional = productSchema.safeParse({
      title: String(formData.get("title") ?? ""),
      code: String(formData.get("code") ?? ""),
      category_id: String(formData.get("category_id") ?? ""),
      description: String(formData.get("description") ?? ""),
      weight_or_spec: String(formData.get("weight_or_spec") ?? ""),
      price_note: String(formData.get("price_note") ?? ""),
      image_url: provisionalImageUrl,
      is_available: formData.get("is_available") === "on",
      is_featured: formData.get("is_featured") === "on",
    });

    if (!provisional.success) {
      setLocalErrors(provisional.error.flatten().fieldErrors);
      return;
    }

    if (!imageFile && !previewUrl) {
      setLocalErrors({ image_url: ["গয়নার ছবি আপলোড করুন"] });
      return;
    }

    let imageUrl = initialProduct?.image_url ?? "";
    let uploadedPath: string | null = null;

    if (imageFile) {
      setUploading(true);

      try {
        const uploaded = await uploadImage(imageFile, "products");
        imageUrl = uploaded.url;
        uploadedPath = uploaded.path;
        setPreviewUrl(uploaded.url);
      } catch (error) {
        setUploadError(
          error instanceof Error
            ? error.message
            : "ছবি আপলোড করা যায়নি। আবার চেষ্টা করুন।",
        );
        setUploading(false);
        return;
      }

      setUploading(false);
    }

    if (!imageUrl) {
      setLocalErrors({ image_url: ["গয়নার ছবি আপলোড করুন"] });
      return;
    }

    formData.set("image_url", imageUrl);
    if (initialProduct?.id) {
      formData.set("id", initialProduct.id);
    }

    // If the server action fails before saving, remove the orphan upload.
    try {
      await formAction(formData);
    } catch {
      if (uploadedPath) {
        await removeUploadedImage(uploadedPath);
      }
    }
  }

  const busy = uploading || isPending;
  const generalError = uploadError || (!state.success ? state.message : null);

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-maroon-800 transition hover:text-maroon-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            পণ্যের তালিকায় ফিরুন
          </Link>
          <h1 className="mt-2 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
            {mode === "create" ? "নতুন পণ্য যোগ করুন" : "পণ্য সম্পাদনা করুন"}
          </h1>
          <p className="mt-1 text-xs text-ink-soft">
            বাংলায় গয়নার তথ্য দিন। ছবি স্বয়ংক্রিয়ভাবে অপ্টিমাইজ হবে।
          </p>
        </div>

        <div className="flex gap-2">
          <Link href="/admin/products" className="btn-ghost">
            বাতিল
          </Link>
          <button
            type="submit"
            className="btn-maroon"
            disabled={busy}
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {uploading ? "ছবি আপলোড হচ্ছে..." : "সংরক্ষণ করুন"}
          </button>
        </div>
      </div>

      {generalError ? (
        <div
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs leading-5 text-red-700"
          role="alert"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          {generalError}
        </div>
      ) : null}

      {state.success ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
          <Check className="h-4 w-4" aria-hidden="true" />
          {state.message || "সফলভাবে সংরক্ষণ হয়েছে।"}
        </div>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              মূল তথ্য
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="product-title" className="label-lux">
                  গয়নার নাম <span className="text-red-600">*</span>
                </label>
                <input
                  id="product-title"
                  name="title"
                  defaultValue={initialProduct?.title ?? ""}
                  className="input-lux"
                  placeholder="যেমন: রাজকীয় সোনার নেকলেস"
                  aria-invalid={Boolean(
                    fieldError(state, localErrors, "title"),
                  )}
                  aria-describedby={
                    fieldError(state, localErrors, "title")
                      ? "product-title-error"
                      : undefined
                  }
                  disabled={busy}
                />
                {fieldError(state, localErrors, "title") ? (
                  <p id="product-title-error" className="field-error">
                    {fieldError(state, localErrors, "title")}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="product-code" className="label-lux">
                  প্রোডাক্ট কোড <span className="text-red-600">*</span>
                </label>
                <input
                  id="product-code"
                  name="code"
                  defaultValue={initialProduct?.code ?? ""}
                  className="input-lux uppercase"
                  placeholder="AKSJ-NK-001"
                  onBlur={(event) => {
                    event.currentTarget.value =
                      event.currentTarget.value.toUpperCase();
                  }}
                  aria-invalid={Boolean(
                    fieldError(state, localErrors, "code"),
                  )}
                  disabled={busy}
                />
                {fieldError(state, localErrors, "code") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "code")}
                  </p>
                ) : (
                  <p className="hint-lux">
                    ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন।
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="product-category" className="label-lux">
                  ক্যাটাগরি <span className="text-red-600">*</span>
                </label>
                <select
                  id="product-category"
                  name="category_id"
                  defaultValue={initialProduct?.category_id ?? ""}
                  className="select-lux"
                  aria-invalid={Boolean(
                    fieldError(state, localErrors, "category_id"),
                  )}
                  disabled={busy}
                >
                  <option value="">ক্যাটাগরি নির্বাচন করুন</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.slug})
                    </option>
                  ))}
                </select>
                {fieldError(state, localErrors, "category_id") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "category_id")}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="product-spec" className="label-lux">
                  ওজন / স্পেসিফিকেশন
                </label>
                <input
                  id="product-spec"
                  name="weight_or_spec"
                  defaultValue={initialProduct?.weight_or_spec ?? ""}
                  className="input-lux"
                  placeholder="২২ ক্যারেট হলমার্ক সোনা • ওজন ১৮.৫ গ্রাম"
                  disabled={busy}
                />
                {fieldError(state, localErrors, "weight_or_spec") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "weight_or_spec")}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="product-price" className="label-lux">
                  মূল্য নোট
                </label>
                <input
                  id="product-price"
                  name="price_note"
                  defaultValue={initialProduct?.price_note ?? ""}
                  className="input-lux"
                  placeholder="₹১,২০,০০০ (আনুমানিক)"
                  disabled={busy}
                />
                {fieldError(state, localErrors, "price_note") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "price_note")}
                  </p>
                ) : (
                  <p className="hint-lux">
                    এটি কার্ডে দেখানো হবে। খালি রাখলে “মূল্য জানতে যোগাযোগ
                    করুন” দেখাবে।
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="product-description" className="label-lux">
                  বিবরণ
                </label>
                <textarea
                  id="product-description"
                  name="description"
                  defaultValue={initialProduct?.description ?? ""}
                  className="textarea-lux min-h-36"
                  placeholder="গয়নার ডিজাইন, কারিগরি, উপাদান ও অন্যান্য তথ্য লিখুন..."
                  disabled={busy}
                />
                {fieldError(state, localErrors, "description") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "description")}
                  </p>
                ) : null}
              </div>
            </div>
          </section>

          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              প্রকাশ ও স্টক
            </h2>
            <div className="mt-3 space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-maroon-900/10 bg-cream-50 p-3 transition hover:border-gold-500/35">
                <input
                  type="checkbox"
                  name="is_available"
                  defaultChecked={initialProduct?.is_available ?? true}
                  className="mt-0.5 h-4 w-4 accent-maroon-800"
                  disabled={busy}
                />
                <span>
                  <span className="block text-sm font-semibold text-maroon-900">
                    স্টকে আছে
                  </span>
                  <span className="mt-0.5 block text-[11px] text-ink-soft">
                    বন্ধ রাখলে পণ্যটি পাবলিক ওয়েবসাইটে দেখাবে না।
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-maroon-900/10 bg-cream-50 p-3 transition hover:border-gold-500/35">
                <input
                  type="checkbox"
                  name="is_featured"
                  defaultChecked={initialProduct?.is_featured ?? false}
                  className="mt-0.5 h-4 w-4 accent-maroon-800"
                  disabled={busy}
                />
                <span>
                  <span className="block text-sm font-semibold text-maroon-900">
                    বিশেষ গয়না হিসেবে দেখান
                  </span>
                  <span className="mt-0.5 block text-[11px] text-ink-soft">
                    হোমপেজের “বিশেষভাবে নির্বাচিত” বিভাগে দেখাবে।
                  </span>
                </span>
              </label>
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              গয়নার ছবি <span className="text-red-600">*</span>
            </h2>
            <p className="mt-1 text-[11px] leading-5 text-ink-soft">
              পরিষ্কার, ভালো আলোর ছবি দিন। ছবি আপলোডের আগে স্বয়ংক্রিয়ভাবে
              WebP-তে কম্প্রেস হবে।
            </p>
            <div className="mt-3">
              <ImageUploader
                file={imageFile}
                previewUrl={previewUrl}
                onFileChange={onImageChange}
                disabled={busy}
              />
            </div>
            {fieldError(state, localErrors, "image_url") ? (
              <p className="field-error">
                {fieldError(state, localErrors, "image_url")}
              </p>
            ) : null}
          </section>

          <section className="rounded-2xl border border-gold-500/25 bg-cream-100/70 p-4 text-[11px] leading-5 text-ink-soft">
            <p className="font-semibold text-maroon-900">টিপস</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              <li>প্রোডাক্ট কোড ইউনিক হতে হবে।</li>
              <li>বাংলায় নাম ও বিবরণ দিলে গ্রাহক সহজে বুঝতে পারবেন।</li>
              <li>ছবির পটভূমি গাঢ় হলে সোনার রং আরও ফুটে ওঠে।</li>
            </ul>
          </section>
        </aside>
      </div>
    </form>
  );
}
