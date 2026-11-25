"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ImageIcon,
  Loader2,
  Save,
  Upload,
  X,
} from "lucide-react";

import {
  createHeroSlideAction,
  updateHeroSlideAction,
} from "@/app/admin/(dashboard)/settings/hero-actions";
import { useT } from "@/lib/i18n/client";
import { skipImageOptimization } from "@/lib/image";
import { uploadImage } from "@/lib/upload";
import type { ActionResult, HeroSlide } from "@/lib/types";
import { createHeroSlideSchema } from "@/lib/validations";

const initialState: ActionResult = { success: false };

type PairField = {
  name: string;
  labelKey: Parameters<ReturnType<typeof useT>>[0];
  placeholderBn?: string;
  multiline?: boolean;
  required?: boolean;
};

const PAIR_FIELDS: PairField[] = [
  { name: "eyebrow", labelKey: "adminSettings.eyebrow" },
  { name: "title1", labelKey: "adminSettings.title1", required: true },
  { name: "title2", labelKey: "adminSettings.title2" },
  { name: "tagline", labelKey: "adminSettings.tagline" },
  { name: "description", labelKey: "adminSettings.slideDescription", multiline: true },
  { name: "badge", labelKey: "adminSettings.badge" },
  { name: "cta_label", labelKey: "adminSettings.ctaLabel" },
];

export function HeroSlideForm({
  slide,
  onDone,
  onCancel,
}: {
  slide?: HeroSlide;
  onDone?: (message?: string) => void;
  onCancel?: () => void;
}) {
  const t = useT();
  const router = useRouter();
  const mode = slide ? "edit" : "create";
  const [state, formAction, isPending] = useActionState(
    mode === "edit" ? updateHeroSlideAction : createHeroSlideAction,
    initialState,
  );
  const [isSubmitting, startSubmitTransition] = useTransition();
  const [imageUrl, setImageUrl] = useState(slide?.imageUrl ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    slide?.imageUrl ?? null,
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [localErrors, setLocalErrors] = useState<Record<string, string[]>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  useEffect(() => {
    if (!state.success) return;

    router.refresh();
    onDone?.(state.message);
  }, [state.success, state.message, router, onDone]);

  function onFileChange(file: File | undefined) {
    if (!file) return;

    if (previewUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }

    setImageFile(file);
    setUploadError(null);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function fieldError(field: string) {
    return state.fieldErrors?.[field]?.[0] ?? localErrors[field]?.[0];
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLocalErrors({});
    setUploadError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const provisionalImage = imageFile || previewUrl ? imageUrl || "pending" : "";

    const provisional = createHeroSlideSchema(t).safeParse({
      image_url: provisionalImage,
      href: String(formData.get("href") ?? ""),
      eyebrow_bn: String(formData.get("eyebrow_bn") ?? ""),
      eyebrow_en: String(formData.get("eyebrow_en") ?? ""),
      title1_bn: String(formData.get("title1_bn") ?? ""),
      title1_en: String(formData.get("title1_en") ?? ""),
      title2_bn: String(formData.get("title2_bn") ?? ""),
      title2_en: String(formData.get("title2_en") ?? ""),
      tagline_bn: String(formData.get("tagline_bn") ?? ""),
      tagline_en: String(formData.get("tagline_en") ?? ""),
      description_bn: String(formData.get("description_bn") ?? ""),
      description_en: String(formData.get("description_en") ?? ""),
      badge_bn: String(formData.get("badge_bn") ?? ""),
      badge_en: String(formData.get("badge_en") ?? ""),
      cta_label_bn: String(formData.get("cta_label_bn") ?? ""),
      cta_label_en: String(formData.get("cta_label_en") ?? ""),
    });

    if (!provisional.success) {
      setLocalErrors(provisional.error.flatten().fieldErrors);
      return;
    }

    if (!imageFile && !imageUrl) {
      setLocalErrors({ image_url: [t("adminSettings.imageRequired")] });
      return;
    }

    let finalImageUrl = imageUrl;

    if (imageFile) {
      setUploading(true);

      try {
        const uploaded = await uploadImage(imageFile, "hero-slides", t);
        finalImageUrl = uploaded.url;
        setImageUrl(uploaded.url);
        setPreviewUrl(uploaded.url);
        setImageFile(null);
      } catch (error) {
        setUploadError(
          error instanceof Error ? error.message : t("upload.failed"),
        );
        setUploading(false);
        return;
      }

      setUploading(false);
    }

    formData.set("image_url", finalImageUrl);
    if (slide?.id) {
      formData.set("id", slide.id);
    }

    startSubmitTransition(async () => {
      await formAction(formData);
    });
  }

  const busy = uploading || isPending || isSubmitting;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-xl border border-maroon-900/12 bg-cream-50/70 p-3.5 sm:p-4"
    >
      {state.success ? (
        <div className="mb-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          {state.message}
        </div>
      ) : null}

      {state.message && !state.success ? (
        <div
          className="mb-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs leading-5 text-red-700"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
        <div>
          <span className="label-lux">
            {t("adminSettings.image")} <span className="text-red-600">*</span>
          </span>

          <div className="relative mt-1 aspect-video overflow-hidden rounded-xl border border-maroon-900/12 bg-maroon-950">
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt={t("adminSettings.image")}
                fill
                sizes="240px"
                className="object-cover"
                unoptimized={skipImageOptimization(previewUrl)}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-1.5 text-cream-200/55">
                <ImageIcon className="h-7 w-7" aria-hidden="true" />
                <span className="text-[11px]">
                  {t("adminSettings.slideNoImage")}
                </span>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              onFileChange(event.target.files?.[0]);
              event.currentTarget.value = "";
            }}
            disabled={busy}
          />

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={busy}
              className="btn-ghost"
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="h-4 w-4" aria-hidden="true" />
              )}
              {previewUrl
                ? t("adminSettings.changeImage")
                : t("adminSettings.uploadImage")}
            </button>

            {previewUrl ? (
              <button
                type="button"
                onClick={() => {
                  if (previewUrl?.startsWith("blob:")) {
                    URL.revokeObjectURL(previewUrl);
                  }
                  setPreviewUrl(null);
                  setImageUrl("");
                  setImageFile(null);
                }}
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-red-700 transition hover:bg-red-50"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                {t("adminSettings.removeImage")}
              </button>
            ) : null}
          </div>

          <p className="mt-1.5 text-[10px] leading-4 text-ink-soft">
            {t("adminSettings.imageHint")}
          </p>

          {fieldError("image_url") ? (
            <p className="field-error">{fieldError("image_url")}</p>
          ) : null}
          {uploadError ? (
            <p className="field-error" role="alert">
              {uploadError}
            </p>
          ) : null}
        </div>

        <div className="space-y-3">
          <div>
            <label htmlFor="slide-href" className="label-lux">
              {t("adminSettings.slideLink")}{" "}
              <span className="text-red-600">*</span>
            </label>
            <input
              id="slide-href"
              name="href"
              defaultValue={slide?.href ?? "/products"}
              className="input-lux font-mono text-xs"
              disabled={busy}
              aria-invalid={Boolean(fieldError("href"))}
            />
            {fieldError("href") ? (
              <p className="field-error">{fieldError("href")}</p>
            ) : (
              <p className="hint-lux">{t("adminSettings.slideLinkHint")}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 text-[10px] font-bold uppercase tracking-wider text-ink-soft">
            <span>{t("adminSettings.bnFields")}</span>
            <span>{t("adminSettings.enFields")}</span>
          </div>

          {PAIR_FIELDS.map((field) => {
            const bnName = `${field.name}_bn`;
            const enName = `${field.name}_en`;
            const bnError = fieldError(bnName);
            const enError = fieldError(enName);

            return (
              <div key={field.name} className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor={bnName} className="label-lux">
                    {t(field.labelKey)}{" "}
                    {field.required ? (
                      <span className="text-red-600">*</span>
                    ) : null}
                  </label>
                  {field.multiline ? (
                    <textarea
                      id={bnName}
                      name={bnName}
                      defaultValue={
                        (slide?.[
                          `${field.name}Bn` as keyof HeroSlide
                        ] as string | null) ?? ""
                      }
                      className="textarea-lux min-h-20"
                      disabled={busy}
                      aria-invalid={Boolean(bnError)}
                    />
                  ) : (
                    <input
                      id={bnName}
                      name={bnName}
                      defaultValue={
                        (slide?.[
                          `${field.name}Bn` as keyof HeroSlide
                        ] as string | null) ?? ""
                      }
                      className="input-lux"
                      disabled={busy}
                      aria-invalid={Boolean(bnError)}
                    />
                  )}
                  {bnError ? <p className="field-error">{bnError}</p> : null}
                </div>

                <div>
                  <label htmlFor={enName} className="label-lux">
                    {t(field.labelKey)}
                  </label>
                  {field.multiline ? (
                    <textarea
                      id={enName}
                      name={enName}
                      defaultValue={
                        (slide?.[
                          `${field.name}En` as keyof HeroSlide
                        ] as string | null) ?? ""
                      }
                      className="textarea-lux min-h-20"
                      disabled={busy}
                      aria-invalid={Boolean(enError)}
                    />
                  ) : (
                    <input
                      id={enName}
                      name={enName}
                      defaultValue={
                        (slide?.[
                          `${field.name}En` as keyof HeroSlide
                        ] as string | null) ?? ""
                      }
                      className="input-lux"
                      disabled={busy}
                      aria-invalid={Boolean(enError)}
                    />
                  )}
                  {enError ? <p className="field-error">{enError}</p> : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="btn-ghost"
          >
            {t("common.cancel")}
          </button>
        ) : null}
        <button type="submit" className="btn-maroon" disabled={busy}>
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="h-4 w-4" aria-hidden="true" />
          )}
          {mode === "edit"
            ? t("adminSettings.saveSlide")
            : t("adminSettings.addSlide")}
        </button>
      </div>
    </form>
  );
}
