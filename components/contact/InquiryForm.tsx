"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";

import { inquirySchema } from "@/lib/validations";
import type { StoreSettings } from "@/lib/types";
import { buildGeneralInquiry, buildWhatsAppUrl } from "@/lib/whatsapp";

type FieldErrors = Partial<Record<"name" | "phone" | "message", string>>;

export function ContactInquiryForm({
  settings,
}: {
  settings: StoreSettings;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(false);

    const result = inquirySchema.safeParse({ name, phone, message });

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
        সরাসরি WhatsApp-এ জিজ্ঞাসা করুন
      </h2>
      <p className="mt-1 text-xs leading-5 text-ink-soft">
        ফর্মটি পূরণ করে পাঠালে আপনার বার্তা WhatsApp-এ খুলবে। কোনো অনলাইন
        পেমেন্ট বা অ্যাকাউন্ট খোলার প্রয়োজন নেই।
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="label-lux">
            আপনার নাম <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="input-lux"
            placeholder="যেমন: সুমিতা দাস"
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
            ফোন নম্বর <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="input-lux"
            placeholder="যেমন: 9876543210"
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
          আপনার প্রশ্ন বা বার্তা <span className="text-red-600">*</span>
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="textarea-lux"
          placeholder="যেমন: বিয়ের সোনার নেকলেস সম্পর্কে জানতে চাই।"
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
        WhatsApp-এ বার্তা পাঠান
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
          WhatsApp খোলা হয়েছে। বার্তাটি পাঠাতে সেখানে “Send” চাপুন। যদি না
          খোলে, সরাসরি নিচের WhatsApp বাটনে ক্লিক করুন।
        </p>
      ) : null}
    </form>
  );
}
