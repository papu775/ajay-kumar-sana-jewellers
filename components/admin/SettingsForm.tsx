"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Save,
  Upload,
  X,
} from "lucide-react";

import { updateSettingsAction } from "@/app/admin/(dashboard)/settings/actions";
import { Emblem } from "@/components/brand/Emblem";
import { useT } from "@/lib/i18n/client";
import { uploadImage } from "@/lib/upload";
import type { ActionResult, StoreSettings } from "@/lib/types";

const initialState: ActionResult = { success: false };

function errorFor(
  state: ActionResult,
  field: string,
): string | undefined {
  return state.fieldErrors?.[field]?.[0];
}

export function SettingsForm({ settings }: { settings: StoreSettings }) {
  const t = useT();
  const [state, formAction, isPending] = useActionState(
    updateSettingsAction,
    initialState,
  );
  const [logoUrl, setLogoUrl] = useState(settings.logoUrl ?? "");
  const [logoUploading, setLogoUploading] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.success) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [state.success]);

  async function onLogoChange(file: File | undefined) {
    if (!file) return;

    setLogoError(null);
    setLogoUploading(true);

    try {
      const uploaded = await uploadImage(file, "settings", t);
      setLogoUrl(uploaded.url);
    } catch (error) {
      setLogoError(
        error instanceof Error
          ? error.message
          : t("upload.failed"),
      );
    } finally {
      setLogoUploading(false);
    }
  }

  const busy = isPending || logoUploading;

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.success ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {state.message}
        </div>
      ) : null}

      {state.message && !state.success ? (
        <div
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs leading-5 text-red-700"
          role="alert"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("adminSettings.storeInfo")}
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="store-name" className="label-lux">
                  {t("adminSettings.storeName")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="store-name"
                  name="store_name"
                  defaultValue={settings.storeName}
                  className="input-lux"
                  disabled={busy}
                  aria-invalid={Boolean(errorFor(state, "store_name"))}
                />
                {errorFor(state, "store_name") ? (
                  <p className="field-error">{errorFor(state, "store_name")}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="whatsapp-number" className="label-lux">
                  {t("adminSettings.whatsapp")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="whatsapp-number"
                  name="whatsapp_number"
                  defaultValue={settings.whatsappNumber}
                  className="input-lux"
                  placeholder="919732457348"
                  inputMode="tel"
                  disabled={busy}
                  aria-invalid={Boolean(errorFor(state, "whatsapp_number"))}
                />
                {errorFor(state, "whatsapp_number") ? (
                  <p className="field-error">
                    {errorFor(state, "whatsapp_number")}
                  </p>
                ) : (
                  <p className="hint-lux">
                    {t("adminSettings.whatsappHint")}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="opening-hours" className="label-lux">
                  {t("adminSettings.openingHours")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="opening-hours"
                  name="opening_hours"
                  defaultValue={settings.openingHours}
                  className="input-lux"
                  placeholder={t("adminSettings.openingHoursPlaceholder")}
                  disabled={busy}
                  aria-invalid={Boolean(errorFor(state, "opening_hours"))}
                />
                {errorFor(state, "opening_hours") ? (
                  <p className="field-error">
                    {errorFor(state, "opening_hours")}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className="label-lux">
                  {t("adminSettings.address")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  defaultValue={settings.address}
                  className="textarea-lux min-h-20"
                  placeholder={t("adminSettings.addressPlaceholder")}
                  disabled={busy}
                  aria-invalid={Boolean(errorFor(state, "address"))}
                />
                {errorFor(state, "address") ? (
                  <p className="field-error">{errorFor(state, "address")}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="offer-text" className="label-lux">
                  {t("adminSettings.offerText")}
                </label>
                <textarea
                  id="offer-text"
                  name="offer_text"
                  defaultValue={settings.offerText ?? ""}
                  className="textarea-lux min-h-20"
                  placeholder={t("adminSettings.offerPlaceholder")}
                  disabled={busy}
                  aria-invalid={Boolean(errorFor(state, "offer_text"))}
                />
                {errorFor(state, "offer_text") ? (
                  <p className="field-error">
                    {errorFor(state, "offer_text")}
                  </p>
                ) : (
                  <p className="hint-lux">
                    {t("adminSettings.offerHint")}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("adminSettings.logoTitle")}
            </h2>
            <p className="mt-1 text-[11px] leading-5 text-ink-soft">
              {t("adminSettings.logoDescription")}
            </p>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-gold-500/40 bg-maroon-950 p-1 shadow-md">
                {logoUrl ? (
                  <div className="relative h-full w-full overflow-hidden rounded-full">
                    <Image
                      src={logoUrl}
                      alt={t("adminSettings.logoPreviewAlt")}
                      fill
                      sizes="80px"
                      className="object-contain"
                      unoptimized={logoUrl.startsWith("blob:")}
                    />
                  </div>
                ) : (
                  <Emblem id="settings-preview" className="h-16 w-16" />
                )}
              </div>

              <div className="flex-1 space-y-2">
                <input
                  type="hidden"
                  name="logo_url"
                  value={logoUrl}
                />
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="sr-only"
                  onChange={(event) => {
                    void onLogoChange(event.target.files?.[0]);
                    event.currentTarget.value = "";
                  }}
                  disabled={busy}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    disabled={busy}
                    className="btn-ghost"
                  >
                    {logoUploading ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Upload className="h-4 w-4" aria-hidden="true" />
                    )}
                    {logoUploading
                      ? t("adminSettings.uploading")
                      : t("adminSettings.uploadLogo")}
                  </button>

                  {logoUrl ? (
                    <button
                      type="button"
                      onClick={() => setLogoUrl("")}
                      disabled={busy}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("adminSettings.removeLogo")}
                    </button>
                  ) : (
                    <span className="text-[11px] text-ink-soft/75">
                      {t("adminSettings.defaultLogo")}
                    </span>
                  )}
                </div>

                <p className="text-[11px] leading-5 text-ink-soft">
                  {t("adminSettings.logoHint")}
                </p>

                {logoError ? (
                  <p className="field-error" role="alert">
                    {logoError}
                  </p>
                ) : null}
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <button type="submit" className="btn-maroon w-full" disabled={busy}>
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {t("adminSettings.save")}
          </button>

          <p className="text-center text-[11px] leading-5 text-ink-soft">
            {t("adminSettings.saveHint")}
          </p>
        </aside>
      </div>
    </form>
  );
}
