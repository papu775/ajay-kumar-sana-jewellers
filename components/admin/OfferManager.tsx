"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  BadgePercent,
  CheckCircle2,
  Eye,
  EyeOff,
  ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import {
  createOfferAction,
  deleteOfferAction,
  moveOfferAction,
  toggleOfferAction,
  updateOfferAction,
} from "@/app/admin/(dashboard)/offers/actions";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { useT } from "@/lib/i18n/client";
import { formatNumber, type Locale } from "@/lib/i18n/dictionary";
import { skipImageOptimization } from "@/lib/image";
import type { ActionResult, Offer } from "@/lib/types";
import { uploadImage } from "@/lib/upload";
import { cn } from "@/lib/utils";

const initialState: ActionResult = { success: false };

export function OfferManager({
  offers,
  locale,
}: {
  offers: Offer[];
  locale: Locale;
}) {
  const t = useT();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;

  const activeCount = offers.filter((offer) => offer.isActive).length;
  const totalPages = Math.max(1, Math.ceil(offers.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedOffers = offers.slice(startIndex, startIndex + PAGE_SIZE);

  function run(task: () => Promise<{ success: boolean; message?: string }>) {
    setError(null);
    setNotice(null);

    startTransition(async () => {
      const result = await task();

      if (!result.success) {
        setError(result.message ?? t("adminOffers.actionFailed"));
        return;
      }

      setNotice(result.message ?? null);
      router.refresh();
    });
  }

  function closeEditors(message?: string) {
    setShowAdd(false);
    setEditingId(null);
    if (message) setNotice(message);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
            {t("admin.eyebrow")}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
            {t("adminOffers.title")}
          </h1>
          <p className="mt-1 text-xs text-ink-soft">{t("adminOffers.subtitle")}</p>
          <p className="mt-1 text-[11px] font-semibold text-gold-700">
            {t("adminOffers.count", {
              count: formatNumber(offers.length, locale),
              active: formatNumber(activeCount, locale),
            })}
          </p>
        </div>

        {!showAdd ? (
          <button
            type="button"
            onClick={() => {
              setShowAdd(true);
              setEditingId(null);
            }}
            className="btn-maroon shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t("adminOffers.addTitle")}
          </button>
        ) : null}
      </div>

      {error ? (
        <p className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs leading-5 text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      {notice ? (
        <p className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {notice}
        </p>
      ) : null}

      {showAdd ? (
        <OfferForm
          onDone={closeEditors}
          onCancel={() => setShowAdd(false)}
        />
      ) : null}

      {offers.length === 0 ? (
        <div className="admin-card flex flex-col items-center justify-center px-6 py-14 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100">
            <BadgePercent className="h-7 w-7 text-gold-600" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-maroon-900">
            {t("adminOffers.emptyTitle")}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
            {t("adminOffers.emptyDescription")}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {paginatedOffers.map((offer, index) => {
            const globalIndex = startIndex + index;
            const editing = editingId === offer.id;
            const title =
              locale === "en"
                ? offer.titleEn || offer.titleBn
                : offer.titleBn;

            return (
              <article
                key={offer.id}
                className={cn(
                  "admin-card p-3 transition",
                  !offer.isActive && "opacity-70",
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-maroon-950">
                    {offer.imageUrl ? (
                      <span className="relative h-full w-full">
                        <Image
                          src={offer.imageUrl}
                          alt={title}
                          fill
                          sizes="80px"
                          className="object-cover"
                          unoptimized={skipImageOptimization(offer.imageUrl)}
                        />
                      </span>
                    ) : (
                      <BadgePercent
                        className="h-5 w-5 text-cream-200/50"
                        aria-hidden="true"
                      />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-maroon-900/8 px-2 py-0.5 text-[10px] font-bold text-maroon-800">
                        {formatNumber(globalIndex + 1, locale)}
                      </span>
                      <span
                        className={
                          offer.isActive ? "badge-green" : "badge-muted"
                        }
                      >
                        {offer.isActive
                          ? t("adminOffers.active")
                          : t("adminOffers.inactive")}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm font-semibold text-maroon-900">
                      {title}
                    </p>
                    {offer.href ? (
                      <p className="truncate font-mono text-[10px] text-ink-soft">
                        {offer.href}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => run(() => moveOfferAction(offer.id, "up"))}
                      disabled={isPending || globalIndex === 0}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                      aria-label={t("adminOffers.moveUp")}
                      title={t("adminOffers.moveUp")}
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        run(() => moveOfferAction(offer.id, "down"))
                      }
                      disabled={isPending || globalIndex === offers.length - 1}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                      aria-label={t("adminOffers.moveDown")}
                      title={t("adminOffers.moveDown")}
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        run(() => toggleOfferAction(offer.id, !offer.isActive))
                      }
                      disabled={isPending}
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-full transition disabled:opacity-40",
                        offer.isActive
                          ? "text-emerald-700 hover:bg-emerald-50"
                          : "text-ink-soft hover:bg-cream-100",
                      )}
                      aria-label={
                        offer.isActive
                          ? t("adminOffers.hide")
                          : t("adminOffers.show")
                      }
                      aria-pressed={offer.isActive}
                      title={
                        offer.isActive
                          ? t("adminOffers.hide")
                          : t("adminOffers.show")
                      }
                    >
                      {offer.isActive ? (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(editing ? null : offer.id);
                        setShowAdd(false);
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800"
                      aria-label={t("adminOffers.edit")}
                      title={t("adminOffers.edit")}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(t("adminOffers.deleteConfirm"))) {
                          run(() => deleteOfferAction(offer.id));
                        }
                      }}
                      disabled={isPending}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                      aria-label={t("adminOffers.delete")}
                      title={t("adminOffers.delete")}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {editing ? (
                  <div className="mt-3">
                    <OfferForm
                      offer={offer}
                      onDone={closeEditors}
                      onCancel={() => setEditingId(null)}
                    />
                  </div>
                ) : null}
              </article>
            );
          })}

          <AdminPagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={offers.length}
            pageSize={PAGE_SIZE}
            locale={locale}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
}

function OfferForm({
  offer,
  onDone,
  onCancel,
}: {
  offer?: Offer;
  onDone?: (message?: string) => void;
  onCancel?: () => void;
}) {
  const t = useT();
  const router = useRouter();
  const mode = offer ? "edit" : "create";
  const [state, formAction, isPending] = useActionState(
    mode === "edit" ? updateOfferAction : createOfferAction,
    initialState,
  );
  const [isSubmitting, startSubmitTransition] = useTransition();
  const [imageUrl, setImageUrl] = useState(offer?.imageUrl ?? "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!state.success) return;
    router.refresh();
    onDone?.(state.message);
  }, [state.success, state.message, router, onDone]);

  async function onFileChange(file: File | undefined) {
    if (!file) return;

    setUploadError(null);
    setUploading(true);

    try {
      const uploaded = await uploadImage(file, "offers", t);
      setImageUrl(uploaded.url);
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : t("upload.failed"),
      );
    } finally {
      setUploading(false);
    }
  }

  const busy = uploading || isPending || isSubmitting;

  function fieldError(field: string) {
    return state.fieldErrors?.[field]?.[0];
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("image_url", imageUrl);
    if (offer?.id) formData.set("id", offer.id);

    startSubmitTransition(async () => {
      await formAction(formData);
    });
  }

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

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`offer-title-bn-${offer?.id ?? "new"}`} className="label-lux">
            {t("adminOffers.titleBn")} <span className="text-red-600">*</span>
          </label>
          <input
            id={`offer-title-bn-${offer?.id ?? "new"}`}
            name="title_bn"
            defaultValue={offer?.titleBn ?? ""}
            className="input-lux"
            placeholder={t("adminOffers.titleBnPlaceholder")}
            disabled={busy}
            aria-invalid={Boolean(fieldError("title_bn"))}
          />
          {fieldError("title_bn") ? (
            <p className="field-error">{fieldError("title_bn")}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`offer-title-en-${offer?.id ?? "new"}`} className="label-lux">
            {t("adminOffers.titleEn")}
          </label>
          <input
            id={`offer-title-en-${offer?.id ?? "new"}`}
            name="title_en"
            defaultValue={offer?.titleEn ?? ""}
            className="input-lux"
            placeholder={t("adminOffers.titleEnPlaceholder")}
            disabled={busy}
            aria-invalid={Boolean(fieldError("title_en"))}
          />
          {fieldError("title_en") ? (
            <p className="field-error">{fieldError("title_en")}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`offer-desc-bn-${offer?.id ?? "new"}`} className="label-lux">
            {t("adminOffers.descriptionBn")}
          </label>
          <textarea
            id={`offer-desc-bn-${offer?.id ?? "new"}`}
            name="description_bn"
            defaultValue={offer?.descriptionBn ?? ""}
            className="textarea-lux min-h-20"
            disabled={busy}
            aria-invalid={Boolean(fieldError("description_bn"))}
          />
          {fieldError("description_bn") ? (
            <p className="field-error">{fieldError("description_bn")}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`offer-desc-en-${offer?.id ?? "new"}`} className="label-lux">
            {t("adminOffers.descriptionEn")}
          </label>
          <textarea
            id={`offer-desc-en-${offer?.id ?? "new"}`}
            name="description_en"
            defaultValue={offer?.descriptionEn ?? ""}
            className="textarea-lux min-h-20"
            disabled={busy}
            aria-invalid={Boolean(fieldError("description_en"))}
          />
          {fieldError("description_en") ? (
            <p className="field-error">{fieldError("description_en")}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`offer-href-${offer?.id ?? "new"}`} className="label-lux">
            {t("adminOffers.hrefLabel")}
          </label>
          <input
            id={`offer-href-${offer?.id ?? "new"}`}
            name="href"
            defaultValue={offer?.href ?? ""}
            className="input-lux font-mono text-xs"
            placeholder="/products?category=bridal"
            disabled={busy}
            aria-invalid={Boolean(fieldError("href"))}
          />
          {fieldError("href") ? (
            <p className="field-error">{fieldError("href")}</p>
          ) : (
            <p className="hint-lux">{t("adminOffers.hrefHint")}</p>
          )}
        </div>

        <div>
          <span className="label-lux">{t("adminOffers.image")}</span>
          <div className="flex items-center gap-2">
            <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-maroon-900/12 bg-maroon-950">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                  unoptimized={skipImageOptimization(imageUrl)}
                />
              ) : (
                <span className="flex h-full items-center justify-center text-cream-200/50">
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
            </span>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                void onFileChange(event.target.files?.[0]);
                event.currentTarget.value = "";
              }}
              disabled={busy}
            />

            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-full border border-maroon-900/15 bg-white px-3 py-1.5 text-[11px] font-semibold text-maroon-900 transition hover:border-gold-500/50 hover:bg-cream-100 disabled:opacity-50"
              >
                {uploading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {imageUrl
                  ? t("adminOffers.changeImage")
                  : t("adminOffers.uploadImage")}
              </button>
              {imageUrl ? (
                <button
                  type="button"
                  onClick={() => setImageUrl("")}
                  disabled={busy}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-50"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  {t("adminOffers.removeImage")}
                </button>
              ) : null}
            </div>
          </div>
          {uploadError ? (
            <p className="field-error">{uploadError}</p>
          ) : (
            <p className="hint-lux">{t("adminOffers.imageHint")}</p>
          )}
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
          {mode === "edit" ? t("adminOffers.save") : t("adminOffers.add")}
        </button>
      </div>
    </form>
  );
}
