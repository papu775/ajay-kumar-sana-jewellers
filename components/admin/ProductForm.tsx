"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Images,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";

import { ImageUploader } from "@/components/admin/ImageUploader";
import { saveProductAction } from "@/app/admin/(dashboard)/products/actions";
import { useT } from "@/lib/i18n/client";
import { skipImageOptimization } from "@/lib/image";
import { uploadImage, removeUploadedImage } from "@/lib/upload";
import type { ActionResult, Category, ProductWithCategory } from "@/lib/types";
import { createProductSchema } from "@/lib/validations";

type ProductFormProps = {
  categories: Category[];
  initialProduct?: ProductWithCategory | null;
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
  const t = useT();
  const [state, formAction, isPending] = useActionState(
    saveProductAction,
    initialState,
  );
  const [isSubmitting, startSubmitTransition] = useTransition();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialProduct?.image_url ?? null,
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [localErrors, setLocalErrors] = useState<Record<string, string[]>>({});
  const [gallery, setGallery] = useState<string[]>(
    (initialProduct?.gallery ?? []).map((image) => image.imageUrl),
  );
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [galleryError, setGalleryError] = useState<string | null>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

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

  async function onGalleryFilesChange(files: FileList | null) {
    if (!files || files.length === 0) return;

    setGalleryError(null);
    setGalleryUploading(true);

    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const result = await uploadImage(file, "products", t);
        uploaded.push(result.url);
      }
      setGallery((current) => [...current, ...uploaded]);
    } catch (error) {
      setGalleryError(
        error instanceof Error ? error.message : t("upload.failed"),
      );
    } finally {
      setGalleryUploading(false);
      if (galleryInputRef.current) galleryInputRef.current.value = "";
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

    const provisional = createProductSchema(t).safeParse({
      title: String(formData.get("title") ?? ""),
      title_en: String(formData.get("title_en") ?? ""),
      code: String(formData.get("code") ?? ""),
      category_id: String(formData.get("category_id") ?? ""),
      description: String(formData.get("description") ?? ""),
      description_en: String(formData.get("description_en") ?? ""),
      weight_or_spec: String(formData.get("weight_or_spec") ?? ""),
      weight_or_spec_en: String(formData.get("weight_or_spec_en") ?? ""),
      price_note: String(formData.get("price_note") ?? ""),
      price_note_en: String(formData.get("price_note_en") ?? ""),
      image_url: provisionalImageUrl,
      is_available: formData.get("is_available") === "on",
      is_featured: formData.get("is_featured") === "on",
    });

    if (!provisional.success) {
      setLocalErrors(provisional.error.flatten().fieldErrors);
      return;
    }

    if (!imageFile && !previewUrl) {
      setLocalErrors({ image_url: [t("productForm.imageRequired")] });
      return;
    }

    let imageUrl = initialProduct?.image_url ?? "";
    let uploadedPath: string | null = null;

    if (imageFile) {
      setUploading(true);

      try {
        const uploaded = await uploadImage(imageFile, "products", t);
        imageUrl = uploaded.url;
        uploadedPath = uploaded.path;
        setPreviewUrl(uploaded.url);
      } catch (error) {
        setUploadError(
          error instanceof Error
            ? error.message
            : t("upload.failed"),
        );
        setUploading(false);
        return;
      }

      setUploading(false);
    }

    if (!imageUrl) {
      setLocalErrors({ image_url: [t("productForm.imageRequired")] });
      return;
    }

    formData.set("image_url", imageUrl);
    formData.set("gallery_urls", JSON.stringify(gallery));
    if (initialProduct?.id) {
      formData.set("id", initialProduct.id);
    }

    // If the server action fails before saving, remove the orphan upload.
    startSubmitTransition(async () => {
      try {
        await formAction(formData);
      } catch {
        if (uploadedPath) {
          await removeUploadedImage(uploadedPath);
        }
      }
    });
  }

  const busy = uploading || galleryUploading || isPending || isSubmitting;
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
            {t("productForm.back")}
          </Link>
          <h1 className="mt-2 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
            {mode === "create"
              ? t("productForm.createTitle")
              : t("productForm.editTitle")}
          </h1>
          <p className="mt-1 text-xs text-ink-soft">
            {t("productForm.description")}
          </p>
        </div>

        <div className="flex gap-2">
          <Link href="/admin/products" className="btn-ghost">
            {t("productForm.cancel")}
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
            {uploading ? t("productForm.uploading") : t("productForm.save")}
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
          {state.message || t("productForm.saved")}
        </div>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("productForm.basicInfo")}
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="product-code" className="label-lux">
                  {t("productForm.codeLabel")}{" "}
                  <span className="text-red-600">*</span>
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
                  <p className="hint-lux">{t("productForm.codeHint")}</p>
                )}
              </div>

              <div>
                <label htmlFor="product-category" className="label-lux">
                  {t("productForm.categoryLabel")}{" "}
                  <span className="text-red-600">*</span>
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
                  <option value="">{t("productForm.categoryPlaceholder")}</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                      {category.name_en ? ` (${category.name_en})` : ""}
                    </option>
                  ))}
                </select>
                {fieldError(state, localErrors, "category_id") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "category_id")}
                  </p>
                ) : null}
              </div>
            </div>
          </section>

          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("productForm.bnSection")}
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="product-title" className="label-lux">
                  {t("productForm.titleLabel")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="product-title"
                  name="title"
                  defaultValue={initialProduct?.title ?? ""}
                  className="input-lux"
                  placeholder={t("productForm.titlePlaceholder")}
                  aria-invalid={Boolean(
                    fieldError(state, localErrors, "title"),
                  )}
                  disabled={busy}
                />
                {fieldError(state, localErrors, "title") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "title")}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="product-spec" className="label-lux">
                  {t("productForm.specLabel")}
                </label>
                <input
                  id="product-spec"
                  name="weight_or_spec"
                  defaultValue={initialProduct?.weight_or_spec ?? ""}
                  className="input-lux"
                  placeholder={t("productForm.specPlaceholder")}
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
                  {t("productForm.priceLabel")}
                </label>
                <input
                  id="product-price"
                  name="price_note"
                  defaultValue={initialProduct?.price_note ?? ""}
                  className="input-lux"
                  placeholder={t("productForm.pricePlaceholder")}
                  disabled={busy}
                />
                {fieldError(state, localErrors, "price_note") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "price_note")}
                  </p>
                ) : (
                  <p className="hint-lux">{t("productForm.priceHint")}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="product-description" className="label-lux">
                  {t("productForm.descriptionLabel")}
                </label>
                <textarea
                  id="product-description"
                  name="description"
                  defaultValue={initialProduct?.description ?? ""}
                  className="textarea-lux min-h-32"
                  placeholder={t("productForm.descriptionPlaceholder")}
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-maroon-900">
                {t("productForm.enSection")}
              </h2>
              <span className="rounded-full bg-gold-500/10 px-2.5 py-1 text-[10px] font-semibold text-gold-700">
                {t("productForm.enHint")}
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="product-title-en" className="label-lux">
                  {t("productForm.titleEnLabel")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="product-title-en"
                  name="title_en"
                  defaultValue={initialProduct?.title_en ?? ""}
                  className="input-lux"
                  placeholder={t("productForm.titleEnPlaceholder")}
                  aria-invalid={Boolean(
                    fieldError(state, localErrors, "title_en"),
                  )}
                  disabled={busy}
                />
                {fieldError(state, localErrors, "title_en") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "title_en")}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="product-spec-en" className="label-lux">
                  {t("productForm.specEnLabel")}
                </label>
                <input
                  id="product-spec-en"
                  name="weight_or_spec_en"
                  defaultValue={initialProduct?.weight_or_spec_en ?? ""}
                  className="input-lux"
                  placeholder={t("productForm.specEnPlaceholder")}
                  disabled={busy}
                />
                {fieldError(state, localErrors, "weight_or_spec_en") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "weight_or_spec_en")}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="product-price-en" className="label-lux">
                  {t("productForm.priceEnLabel")}
                </label>
                <input
                  id="product-price-en"
                  name="price_note_en"
                  defaultValue={initialProduct?.price_note_en ?? ""}
                  className="input-lux"
                  placeholder={t("productForm.priceEnPlaceholder")}
                  disabled={busy}
                />
                {fieldError(state, localErrors, "price_note_en") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "price_note_en")}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="product-description-en" className="label-lux">
                  {t("productForm.descriptionEnLabel")}
                </label>
                <textarea
                  id="product-description-en"
                  name="description_en"
                  defaultValue={initialProduct?.description_en ?? ""}
                  className="textarea-lux min-h-32"
                  placeholder={t("productForm.descriptionEnPlaceholder")}
                  disabled={busy}
                />
                {fieldError(state, localErrors, "description_en") ? (
                  <p className="field-error">
                    {fieldError(state, localErrors, "description_en")}
                  </p>
                ) : null}
              </div>
            </div>
          </section>

          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("productForm.publishing")}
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
                    {t("productForm.availableTitle")}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-ink-soft">
                    {t("productForm.availableDescription")}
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
                    {t("productForm.featuredTitle")}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-ink-soft">
                    {t("productForm.featuredDescription")}
                  </span>
                </span>
              </label>
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("productForm.imageTitle")}{" "}
              <span className="text-red-600">*</span>
            </h2>
            <p className="mt-1 text-[11px] leading-5 text-ink-soft">
              {t("productForm.imageDescription")}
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

          <section className="admin-card p-4 sm:p-5">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-maroon-900">
              <Images className="h-4 w-4 text-gold-600" aria-hidden="true" />
              {t("productForm.galleryTitle")}
            </h2>
            <p className="mt-1 text-[11px] leading-5 text-ink-soft">
              {t("productForm.galleryDescription")}
            </p>

            {gallery.length === 0 ? (
              <p className="mt-3 rounded-xl border border-dashed border-maroon-900/15 bg-cream-100/60 px-3 py-4 text-center text-[11px] leading-5 text-ink-soft">
                {t("productForm.galleryEmpty")}
              </p>
            ) : (
              <ul className="mt-3 grid grid-cols-3 gap-2">
                {gallery.map((url, index) => (
                  <li
                    key={`${url}-${index}`}
                    className="relative aspect-square overflow-hidden rounded-lg border border-gold-500/25 bg-maroon-950"
                  >
                    <Image
                      src={url}
                      alt=""
                      fill
                      sizes="100px"
                      className="object-cover"
                      unoptimized={skipImageOptimization(url)}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setGallery((current) =>
                          current.filter((_, i) => i !== index),
                        )
                      }
                      disabled={busy}
                      className="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-maroon-950/75 text-cream-100 transition hover:bg-red-600 disabled:opacity-50"
                      aria-label={t("productForm.galleryRemove")}
                      title={t("productForm.galleryRemove")}
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <input
              ref={galleryInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="sr-only"
              onChange={(event) => {
                void onGalleryFilesChange(event.target.files);
              }}
              disabled={busy}
            />

            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              disabled={busy}
              className="btn-ghost mt-3 w-full"
            >
              {galleryUploading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : gallery.length > 0 ? (
                <Upload className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              {t("productForm.galleryAdd")}
            </button>

            {galleryError ? (
              <p className="field-error" role="alert">
                {galleryError}
              </p>
            ) : (
              <p className="mt-2 text-[10px] leading-4 text-ink-soft">
                {t("productForm.gallerySaveHint")}
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-gold-500/25 bg-cream-100/70 p-4 text-[11px] leading-5 text-ink-soft">
            <p className="font-semibold text-maroon-900">
              {t("productForm.tipsTitle")}
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              <li>{t("productForm.tip1")}</li>
              <li>{t("productForm.tip2")}</li>
              <li>{t("productForm.tip3")}</li>
            </ul>
          </section>
        </aside>
      </div>
    </form>
  );
}
