"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";

import { useLocale, useT } from "@/lib/i18n/client";
import { createInquirySchema } from "@/lib/validations";
import type { StoreSettings } from "@/lib/types";
import { buildGeneralInquiry, buildWhatsAppUrl } from "@/lib/whatsapp";

type FieldErrors = Partial<Record<"name" | "phone" | "message", string>>;

export function ContactInquiryForm({
  settings,
}: {
  settings: StoreSettings;
}) {
  const t = useT();
  const locale = useLocale().locale;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(false);

    const result = createInquirySchema(t).safeParse({ name, phone, message });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        phone: fieldErrors.phone?.[0],
        message: fieldErrors.message?.[0],
      });
      return;
    }

    setErrors({});
    setLoading(true);

    const text = buildGeneralInquiry({
      name: result.data.name,
      phone: result.data.phone,
      message: result.data.message,
      settings,
      locale,
    });

    window.open(
      buildWhatsAppUrl(settings.whatsappNumber, text),
      "_blank",
      "noopener,noreferrer",
    );

    setLoading(false);
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-gold-500/25 bg-cream-50 p-5 shadow-lux sm:p-6"
      noValidate
    >
      <h2 className="font-display text-xl font-bold text-maroon-900">
        {t("inquiry.title")}
      </h2>
      <p className="mt-1 text-xs leading-5 text-ink-soft">
        {t("inquiry.description")}
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="label-lux">
            {t("inquiry.name")} <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="input-lux"
            placeholder={t("inquiry.namePlaceholder")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
          />
          {errors.name ? (
            <p id="inquiry-name-error" className="field-error" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="inquiry-phone" className="label-lux">
            {t("inquiry.phone")} <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="input-lux"
            placeholder={t("inquiry.phonePlaceholder")}
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "inquiry-phone-error" : undefined}
          />
          {errors.phone ? (
            <p id="inquiry-phone-error" className="field-error" role="alert">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="inquiry-message" className="label-lux">
          {t("inquiry.message")} <span className="text-red-600">*</span>
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="textarea-lux"
          placeholder={t("inquiry.messagePlaceholder")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "inquiry-message-error" : undefined
          }
        />
        {errors.message ? (
          <p id="inquiry-message-error" className="field-error" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="btn-maroon mt-4 w-full"
        disabled={loading}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
        )}
        {t("inquiry.send")}
      </button>

      {sent ? (
        <p
          className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-800"
          role="status"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          {t("inquiry.sent")}
        </p>
      ) : null}
    </form>
  );
}
