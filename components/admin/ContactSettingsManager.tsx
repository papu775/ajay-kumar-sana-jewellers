"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Save } from "lucide-react";

import { updateContactSettingsAction } from "@/app/admin/(dashboard)/settings/actions";
import { useT } from "@/lib/i18n/client";
import type { ContactSettingsConfig } from "@/lib/types";

export function ContactSettingsManager({
  initialSettings,
}: {
  initialSettings?: ContactSettingsConfig;
}) {
  const t = useT();
  const [isPending, startTransition] = useTransition();
  const [config, setConfig] = useState<ContactSettingsConfig>({
    headingBn: initialSettings?.headingBn || "যোগাযোগ করুন",
    headingEn: initialSettings?.headingEn || "Contact Us",
    descriptionBn:
      initialSettings?.descriptionBn ||
      "যেকোনো গয়না, কাস্টম অর্ডার বা পরামর্শের জন্য আমাদের সাথে কথা বলুন।",
    descriptionEn:
      initialSettings?.descriptionEn ||
      "Reach out to us for hallmark jewellery inquiries, custom design orders or store visits.",
    secondaryPhone: initialSettings?.secondaryPhone || "",
    email: initialSettings?.email || "ajaykumarsanajewellers@gmail.com",
    googleMapsEmbed: initialSettings?.googleMapsEmbed || "",
  });
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSave = () => {
    setFeedback(null);
    startTransition(async () => {
      const res = await updateContactSettingsAction(config);
      if (res.success) {
        setFeedback(res.message || t("adminContact.saved"));
      } else {
        setFeedback(res.message || "Failed to save contact settings.");
      }
    });
  };

  return (
    <section className="admin-card p-4 sm:p-5">
      <div className="flex items-center gap-3 border-b border-maroon-900/10 pb-4 mb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-maroon-900 text-gold-300">
          <Phone className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-maroon-900">
            {t("adminContact.title")}
          </h2>
          <p className="text-xs text-ink-soft">
            {t("adminContact.subtitle")}
          </p>
        </div>
      </div>

      {feedback && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="space-y-4">
        {/* Headings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-lux">শিরোনাম (বাংলা)</label>
            <input
              type="text"
              value={config.headingBn}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, headingBn: e.target.value }))
              }
              className="input-lux"
            />
          </div>
          <div>
            <label className="label-lux">Heading (English)</label>
            <input
              type="text"
              value={config.headingEn || ""}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, headingEn: e.target.value }))
              }
              className="input-lux"
            />
          </div>
        </div>

        {/* Descriptions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-lux">বিবরণ (বাংলা)</label>
            <textarea
              rows={2}
              value={config.descriptionBn}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  descriptionBn: e.target.value,
                }))
              }
              className="textarea-lux"
            />
          </div>
          <div>
            <label className="label-lux">Description (English)</label>
            <textarea
              rows={2}
              value={config.descriptionEn || ""}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  descriptionEn: e.target.value,
                }))
              }
              className="textarea-lux"
            />
          </div>
        </div>

        {/* Secondary Phone & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-lux">{t("adminContact.secondaryPhone")}</label>
            <input
              type="text"
              value={config.secondaryPhone || ""}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  secondaryPhone: e.target.value,
                }))
              }
              placeholder="যেমন: 03212 255xxx বা 919876543210"
              className="input-lux"
            />
          </div>
          <div>
            <label className="label-lux">{t("adminContact.email")}</label>
            <input
              type="email"
              value={config.email || ""}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="example@gmail.com"
              className="input-lux"
            />
          </div>
        </div>

        {/* Google Maps Embed / Link */}
        <div>
          <label className="label-lux">
            {t("adminContact.googleMapsEmbed")}
          </label>
          <input
            type="text"
            value={config.googleMapsEmbed || ""}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                googleMapsEmbed: e.target.value,
              }))
            }
            placeholder="Google Maps Share link অথবা iframe src URL"
            className="input-lux font-mono text-xs"
          />
          <p className="hint-lux">
            Google Maps থেকে পাওয়া এমবেড লিঙ্ক অথবা লোকেশন লিঙ্ক এখানে দিন।
          </p>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          className="btn-gold"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>{isPending ? t("common.saving") : t("common.save")}</span>
        </button>
      </div>
    </section>
  );
}
