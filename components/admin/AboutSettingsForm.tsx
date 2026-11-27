"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Award,
  CheckCircle2,
  ExternalLink,
  Gem,
  Heart,
  HelpCircle,
  Image as ImageIcon,
  Loader2,
  MapPin,
  Plus,
  Save,
  Scissors,
  Shield,
  ShieldCheck,
  Sparkles,
  Store,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";

import { updateAboutSettingsAction } from "@/app/admin/(dashboard)/about/actions";
import { useT } from "@/lib/i18n/client";
import { formatDate, type Locale } from "@/lib/i18n/dictionary";
import type {
  AboutJourneyItem,
  AboutSettings,
  AboutValueItem,
  ActionResult,
} from "@/lib/types";
import { uploadImage } from "@/lib/upload";
import { cn } from "@/lib/utils";

const initialState: ActionResult = { success: false };

const AVAILABLE_ICONS = [
  { value: "shield", label: "নিরাপত্তা ও হলমার্ক (Shield)", icon: Shield },
  { value: "scissors", label: "কারিগরি (Craftsmanship)", icon: Scissors },
  { value: "award", label: "ঐতিহ্য ও সম্মান (Award)", icon: Award },
  { value: "heart", label: "আন্তরিক সেবা (Heart)", icon: Heart },
  { value: "gem", label: "বিশুদ্ধ রত্ন ও সোনা (Gem)", icon: Gem },
  { value: "store", label: "ঐতিহ্যবাহী দোকান (Store)", icon: Store },
  { value: "users", label: "সুখী পরিবার (Users)", icon: Users },
  { value: "sparkles", label: "নতুন ডিজাইন (Sparkles)", icon: Sparkles },
  { value: "map-pin", label: "লোকাল ঠিকানা (Map Pin)", icon: MapPin },
] as const;

export function AboutSettingsForm({
  settings,
  locale,
}: {
  settings: AboutSettings;
  locale: Locale;
}) {
  const t = useT();
  const [state, formAction, isPending] = useActionState(
    updateAboutSettingsAction,
    initialState,
  );
  const [isSubmitting, startSubmitTransition] = useTransition();

  const [activeTab, setActiveTab] = useState<
    "general" | "story" | "values" | "journey" | "cta"
  >("general");

  // Story Image
  const [imageUrl, setImageUrl] = useState(settings.imageUrl || "/images/storefront.webp");
  const [imageUploading, setImageUploading] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Dynamic Values array
  const [values, setValues] = useState<AboutValueItem[]>(
    settings.values && settings.values.length > 0
      ? settings.values
      : [
          {
            id: "purity",
            icon: "shield",
            titleBn: "বিশুদ্ধতা",
            titleEn: "Purity",
            descriptionBn:
              "প্রতিটি গয়না হলমার্ক যাচাইকৃত সোনা দিয়ে তৈরি। গ্রাহকের আস্থাই আমাদের সবচেয়ে বড় সম্পদ।",
            descriptionEn:
              "Every piece is crafted from hallmark certified gold. Customer trust is our greatest asset.",
          },
        ],
  );

  // Dynamic Journey array
  const [journey, setJourney] = useState<AboutJourneyItem[]>(
    settings.journey && settings.journey.length > 0
      ? settings.journey
      : [
          {
            id: "start",
            yearBn: "শুরু",
            yearEn: "Start",
            titleBn: "রাজবলহাটে যাত্রা",
            titleEn: "Journey in Rajbalhat",
            descriptionBn:
              "ছোট পরিসরে শুরু হয়েছিল আমাদের যাত্রা। স্থানীয় পরিবারগুলোর বিশ্বাস ও ভালোবাসায় পথচলা এগিয়ে চলে।",
            descriptionEn:
              "Our journey began on a modest scale, driven forward by the trust and love of local families.",
          },
        ],
  );

  useEffect(() => {
    if (state.success) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [state.success]);

  async function onImageFileChange(file: File | undefined) {
    if (!file) return;

    setImageError(null);
    setImageUploading(true);

    try {
      const uploaded = await uploadImage(file, "about", t);
      setImageUrl(uploaded.url);
    } catch (error) {
      setImageError(
        error instanceof Error ? error.message : t("upload.failed"),
      );
    } finally {
      setImageUploading(false);
    }
  }

  function addValueItem() {
    setValues((prev) => [
      ...prev,
      {
        id: `value-${Date.now()}`,
        icon: "shield",
        titleBn: "",
        titleEn: "",
        descriptionBn: "",
        descriptionEn: "",
      },
    ]);
  }

  function updateValueItem(
    index: number,
    field: keyof AboutValueItem,
    value: string,
  ) {
    setValues((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  }

  function removeValueItem(index: number) {
    setValues((prev) => prev.filter((_, i) => i !== index));
  }

  function addJourneyItem() {
    setJourney((prev) => [
      ...prev,
      {
        id: `journey-${Date.now()}`,
        yearBn: "",
        yearEn: "",
        titleBn: "",
        titleEn: "",
        descriptionBn: "",
        descriptionEn: "",
      },
    ]);
  }

  function updateJourneyItem(
    index: number,
    field: keyof AboutJourneyItem,
    value: string,
  ) {
    setJourney((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  }

  function removeJourneyItem(index: number) {
    setJourney((prev) => prev.filter((_, i) => i !== index));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("image_url", imageUrl);
    formData.set("values_json", JSON.stringify(values));
    formData.set("journey_json", JSON.stringify(journey));

    startSubmitTransition(async () => {
      await formAction(formData);
    });
  }

  const busy = isPending || isSubmitting || imageUploading;

  function fieldError(field: string) {
    return state.fieldErrors?.[field]?.[0];
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Top Header & Actions */}
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
        <div className="min-w-0">
          <Link
            href="/admin/settings"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-maroon-800 transition hover:text-maroon-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t("adminSettings.title")}
          </Link>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
              {t("adminAbout.title")}
            </h1>
            <span className="badge-green">
              {t("adminPages.active")}
            </span>
          </div>

          <p className="mt-1 max-w-2xl text-xs leading-5 text-ink-soft">
            {t("adminAbout.subtitle")}
          </p>

          {settings.updatedAt ? (
            <p className="mt-1 text-[11px] text-ink-soft/80">
              {t("adminPages.lastUpdated")}{" "}
              {formatDate(settings.updatedAt, locale)}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Link
            href="/about"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            {t("adminAbout.viewLive")}
          </Link>
          <button type="submit" className="btn-maroon" disabled={busy}>
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {t("adminAbout.save")}
          </button>
        </div>
      </div>

      {/* Notifications */}
      {state.success ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          {state.message ?? t("adminAbout.saved")}
        </div>
      ) : null}

      {state.message && !state.success ? (
        <div
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs leading-5 text-red-700"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {state.message}
        </div>
      ) : null}

      {/* Navigation Tabs */}
      <div className="admin-card overflow-hidden">
        <div className="flex flex-wrap items-center gap-1 border-b border-maroon-900/10 bg-cream-100/60 p-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("general")}
            className={cn(
              "rounded-lg px-3 py-2 text-xs font-semibold transition",
              activeTab === "general"
                ? "bg-white text-maroon-900 shadow-sm"
                : "text-ink-soft hover:text-maroon-900",
            )}
          >
            {t("adminAbout.tabGeneral")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("story")}
            className={cn(
              "rounded-lg px-3 py-2 text-xs font-semibold transition",
              activeTab === "story"
                ? "bg-white text-maroon-900 shadow-sm"
                : "text-ink-soft hover:text-maroon-900",
            )}
          >
            {t("adminAbout.tabStory")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("values")}
            className={cn(
              "rounded-lg px-3 py-2 text-xs font-semibold transition",
              activeTab === "values"
                ? "bg-white text-maroon-900 shadow-sm"
                : "text-ink-soft hover:text-maroon-900",
            )}
          >
            {t("adminAbout.tabValues")} ({values.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("journey")}
            className={cn(
              "rounded-lg px-3 py-2 text-xs font-semibold transition",
              activeTab === "journey"
                ? "bg-white text-maroon-900 shadow-sm"
                : "text-ink-soft hover:text-maroon-900",
            )}
          >
            {t("adminAbout.tabJourney")} ({journey.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("cta")}
            className={cn(
              "rounded-lg px-3 py-2 text-xs font-semibold transition",
              activeTab === "cta"
                ? "bg-white text-maroon-900 shadow-sm"
                : "text-ink-soft hover:text-maroon-900",
            )}
          >
            {t("adminAbout.tabCta")}
          </button>
        </div>

        {/* Tab 1: General & Header */}
        {activeTab === "general" ? (
          <div className="space-y-5 p-5">
            <div>
              <h2 className="font-display text-base font-bold text-maroon-900">
                {t("adminAbout.headerTitle")}
              </h2>
              <p className="mt-0.5 text-xs text-ink-soft">
                {t("adminAbout.headerHint")}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="eyebrow_bn" className="label-lux">
                  {t("adminAbout.eyebrow")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="eyebrow_bn"
                  name="eyebrow_bn"
                  defaultValue={settings.eyebrowBn}
                  disabled={busy}
                  className="input-lux"
                  placeholder="আমাদের পরিচয়"
                />
                {fieldError("eyebrow_bn") ? (
                  <p className="field-error">{fieldError("eyebrow_bn")}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="eyebrow_en" className="label-lux">
                  {t("adminAbout.eyebrow")} (English)
                </label>
                <input
                  id="eyebrow_en"
                  name="eyebrow_en"
                  defaultValue={settings.eyebrowEn ?? ""}
                  disabled={busy}
                  dir="ltr"
                  className="input-lux"
                  placeholder="Our Story"
                />
              </div>

              <div>
                <label htmlFor="title_bn" className="label-lux">
                  {t("adminAbout.pageTitle")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="title_bn"
                  name="title_bn"
                  defaultValue={settings.titleBn}
                  disabled={busy}
                  className="input-lux font-display font-bold"
                  placeholder="আমাদের সম্পর্কে"
                />
                {fieldError("title_bn") ? (
                  <p className="field-error">{fieldError("title_bn")}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="title_en" className="label-lux">
                  {t("adminAbout.pageTitle")} (English)
                </label>
                <input
                  id="title_en"
                  name="title_en"
                  defaultValue={settings.titleEn ?? ""}
                  disabled={busy}
                  dir="ltr"
                  className="input-lux font-display font-bold"
                  placeholder="About Us"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="description_bn" className="label-lux">
                  {t("adminAbout.pageDescription")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="description_bn"
                  name="description_bn"
                  defaultValue={settings.descriptionBn}
                  disabled={busy}
                  rows={3}
                  className="textarea-lux"
                  placeholder="বিশ্বাস, ঐতিহ্য ও কারিগরির এক অনন্য মেলবন্ধন..."
                />
                {fieldError("description_bn") ? (
                  <p className="field-error">{fieldError("description_bn")}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="description_en" className="label-lux">
                  {t("adminAbout.pageDescription")} (English)
                </label>
                <textarea
                  id="description_en"
                  name="description_en"
                  defaultValue={settings.descriptionEn ?? ""}
                  disabled={busy}
                  dir="ltr"
                  rows={3}
                  className="textarea-lux"
                  placeholder="A unique blend of trust, heritage and craftsmanship..."
                />
              </div>
            </div>
          </div>
        ) : null}

        {/* Tab 2: Main Story, Image & Stats */}
        {activeTab === "story" ? (
          <div className="space-y-6 p-5">
            <div>
              <h2 className="font-display text-base font-bold text-maroon-900">
                {t("adminAbout.storyTitle")}
              </h2>
              <p className="mt-0.5 text-xs text-ink-soft">
                {t("adminAbout.storyHint")}
              </p>
            </div>

            {/* Image Uploader & Preview */}
            <div className="rounded-xl border border-gold-500/25 bg-cream-100/40 p-4">
              <label className="label-lux mb-2 flex items-center justify-between">
                <span>
                  {t("adminAbout.imageTitle")}{" "}
                  <span className="text-red-600">*</span>
                </span>
                <span className="text-[10px] text-ink-soft">
                  {t("adminAbout.imageHint")}
                </span>
              </label>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative aspect-[4/3] w-full max-w-[220px] shrink-0 overflow-hidden rounded-xl border border-gold-500/35 shadow-sm">
                  <Image
                    src={imageUrl || "/images/storefront.webp"}
                    alt="Storefront Preview"
                    fill
                    className="object-cover"
                  />
                  {imageUploading ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
                      <Loader2 className="h-6 w-6 animate-spin" />
                    </div>
                  ) : null}
                </div>

                <div className="flex-1 space-y-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => onImageFileChange(e.target.files?.[0])}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={busy}
                      className="btn-ghost text-xs"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      {t("imageUploader.selectImage")}
                    </button>
                    {imageUrl !== "/images/storefront.webp" ? (
                      <button
                        type="button"
                        onClick={() => setImageUrl("/images/storefront.webp")}
                        disabled={busy}
                        className="btn-ghost text-xs text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                        {t("imageUploader.removeAria")}
                      </button>
                    ) : null}
                  </div>
                  <input
                    name="image_url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="input-lux text-xs font-mono"
                    placeholder="/images/storefront.webp"
                    disabled={busy}
                  />
                  {imageError ? (
                    <p className="field-error">{imageError}</p>
                  ) : (
                    <p className="text-[10px] text-ink-soft">
                      {t("imageUploader.compressHint")}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Experience Badges */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="years_badge_bn" className="label-lux">
                  {t("adminAbout.yearsBadge")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="years_badge_bn"
                  name="years_badge_bn"
                  defaultValue={settings.yearsBadgeBn}
                  disabled={busy}
                  className="input-lux font-display font-bold text-base"
                  placeholder="৩০+"
                />
              </div>

              <div>
                <label htmlFor="years_badge_en" className="label-lux">
                  {t("adminAbout.yearsBadge")} (English){" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="years_badge_en"
                  name="years_badge_en"
                  defaultValue={settings.yearsBadgeEn}
                  disabled={busy}
                  dir="ltr"
                  className="input-lux font-display font-bold text-base"
                  placeholder="30+"
                />
              </div>

              <div>
                <label htmlFor="years_label_bn" className="label-lux">
                  {t("adminAbout.yearsLabel")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="years_label_bn"
                  name="years_label_bn"
                  defaultValue={settings.yearsLabelBn}
                  disabled={busy}
                  className="input-lux"
                  placeholder="বছরের ঐতিহ্য"
                />
              </div>

              <div>
                <label htmlFor="years_label_en" className="label-lux">
                  {t("adminAbout.yearsLabel")} (English){" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="years_label_en"
                  name="years_label_en"
                  defaultValue={settings.yearsLabelEn}
                  disabled={busy}
                  dir="ltr"
                  className="input-lux"
                  placeholder="Years of Heritage"
                />
              </div>
            </div>

            {/* Story Heading & Paragraphs */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="story_heading_bn" className="label-lux">
                  {t("adminAbout.storyHeading")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="story_heading_bn"
                  name="story_heading_bn"
                  defaultValue={settings.storyHeadingBn}
                  disabled={busy}
                  className="input-lux font-display font-bold"
                  placeholder="বিশ্বাসের গয়না, প্রজন্মের সঙ্গী"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="story_heading_en" className="label-lux">
                  {t("adminAbout.storyHeading")} (English)
                </label>
                <input
                  id="story_heading_en"
                  name="story_heading_en"
                  defaultValue={settings.storyHeadingEn ?? ""}
                  disabled={busy}
                  dir="ltr"
                  className="input-lux font-display font-bold"
                  placeholder="Jewellery of Trust, Companion of Generations"
                />
              </div>

              <div>
                <label htmlFor="story_p1_bn" className="label-lux">
                  {t("adminAbout.storyP1")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="story_p1_bn"
                  name="story_p1_bn"
                  defaultValue={settings.storyP1Bn}
                  disabled={busy}
                  rows={4}
                  className="textarea-lux"
                />
              </div>

              <div>
                <label htmlFor="story_p1_en" className="label-lux">
                  {t("adminAbout.storyP1")} (English)
                </label>
                <textarea
                  id="story_p1_en"
                  name="story_p1_en"
                  defaultValue={settings.storyP1En ?? ""}
                  disabled={busy}
                  dir="ltr"
                  rows={4}
                  className="textarea-lux"
                />
              </div>

              <div>
                <label htmlFor="story_p2_bn" className="label-lux">
                  {t("adminAbout.storyP2")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="story_p2_bn"
                  name="story_p2_bn"
                  defaultValue={settings.storyP2Bn}
                  disabled={busy}
                  rows={4}
                  className="textarea-lux"
                />
              </div>

              <div>
                <label htmlFor="story_p2_en" className="label-lux">
                  {t("adminAbout.storyP2")} (English)
                </label>
                <textarea
                  id="story_p2_en"
                  name="story_p2_en"
                  defaultValue={settings.storyP2En ?? ""}
                  disabled={busy}
                  dir="ltr"
                  rows={4}
                  className="textarea-lux"
                />
              </div>

              <div>
                <label htmlFor="story_p3_bn" className="label-lux">
                  {t("adminAbout.storyP3")} (বাংলা){" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="story_p3_bn"
                  name="story_p3_bn"
                  defaultValue={settings.storyP3Bn}
                  disabled={busy}
                  rows={3}
                  className="textarea-lux"
                />
              </div>

              <div>
                <label htmlFor="story_p3_en" className="label-lux">
                  {t("adminAbout.storyP3")} (English)
                </label>
                <textarea
                  id="story_p3_en"
                  name="story_p3_en"
                  defaultValue={settings.storyP3En ?? ""}
                  disabled={busy}
                  dir="ltr"
                  rows={3}
                  className="textarea-lux"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="rounded-xl border border-gold-500/20 bg-cream-50 p-4">
              <h3 className="font-display text-sm font-bold text-maroon-900 mb-3">
                পরিসংখ্যান ও হাইলাইটস (Stats Strip)
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="label-lux text-[11px]">স্ট্যাট ১ মান (বাংলা)</label>
                  <input
                    name="stat1_value_bn"
                    defaultValue={settings.stat1ValueBn ?? ""}
                    className="input-lux text-xs"
                    placeholder="১০,০০০+"
                  />
                </div>
                <div>
                  <label className="label-lux text-[11px]">স্ট্যাট ১ লেবেল (বাংলা)</label>
                  <input
                    name="stat1_label_bn"
                    defaultValue={settings.stat1LabelBn ?? ""}
                    className="input-lux text-xs"
                    placeholder="সুখী গ্রাহক"
                  />
                </div>
                <div>
                  <label className="label-lux text-[11px]">স্ট্যাট ১ মান (EN)</label>
                  <input
                    name="stat1_value_en"
                    defaultValue={settings.stat1ValueEn ?? ""}
                    dir="ltr"
                    className="input-lux text-xs"
                    placeholder="10,000+"
                  />
                </div>
                <div>
                  <label className="label-lux text-[11px]">স্ট্যাট ১ লেবেল (EN)</label>
                  <input
                    name="stat1_label_en"
                    defaultValue={settings.stat1LabelEn ?? ""}
                    dir="ltr"
                    className="input-lux text-xs"
                    placeholder="Happy Customers"
                  />
                </div>

                <div>
                  <label className="label-lux text-[11px]">স্ট্যাট ২ মান (বাংলা)</label>
                  <input
                    name="stat2_value_bn"
                    defaultValue={settings.stat2ValueBn ?? ""}
                    className="input-lux text-xs"
                    placeholder="৫,০০০+"
                  />
                </div>
                <div>
                  <label className="label-lux text-[11px]">স্ট্যাট ২ লেবেল (বাংলা)</label>
                  <input
                    name="stat2_label_bn"
                    defaultValue={settings.stat2LabelBn ?? ""}
                    className="input-lux text-xs"
                    placeholder="ডিজাইনের সংগ্রহ"
                  />
                </div>
                <div>
                  <label className="label-lux text-[11px]">স্ট্যাট ২ মান (EN)</label>
                  <input
                    name="stat2_value_en"
                    defaultValue={settings.stat2ValueEn ?? ""}
                    dir="ltr"
                    className="input-lux text-xs"
                    placeholder="5,000+"
                  />
                </div>
                <div>
                  <label className="label-lux text-[11px]">স্ট্যাট ২ লেবেল (EN)</label>
                  <input
                    name="stat2_label_en"
                    defaultValue={settings.stat2LabelEn ?? ""}
                    dir="ltr"
                    className="input-lux text-xs"
                    placeholder="Design Collection"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Tab 3: Values / Core Pillars */}
        {activeTab === "values" ? (
          <div className="space-y-5 p-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-base font-bold text-maroon-900">
                  {t("adminAbout.valuesTitle")}
                </h2>
                <p className="mt-0.5 text-xs text-ink-soft">
                  {t("adminAbout.valuesHint")}
                </p>
              </div>
              <button
                type="button"
                onClick={addValueItem}
                disabled={busy}
                className="btn-gold text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                {t("adminAbout.addValue")}
              </button>
            </div>

            {/* Section Heading & Subtitle */}
            <div className="grid gap-3 rounded-xl border border-gold-500/25 bg-cream-100/30 p-3 sm:grid-cols-2">
              <div>
                <label className="label-lux text-xs">{t("adminAbout.sectionHeading")} (বাংলা)</label>
                <input
                  name="values_title_bn"
                  defaultValue={settings.valuesTitleBn ?? ""}
                  className="input-lux text-xs"
                  placeholder="আমাদের মূল্যবোধ"
                />
              </div>
              <div>
                <label className="label-lux text-xs">{t("adminAbout.sectionHeading")} (English)</label>
                <input
                  name="values_title_en"
                  defaultValue={settings.valuesTitleEn ?? ""}
                  dir="ltr"
                  className="input-lux text-xs"
                  placeholder="Our Core Values"
                />
              </div>
              <div>
                <label className="label-lux text-xs">{t("adminAbout.sectionSubtitle")} (বাংলা)</label>
                <input
                  name="values_subtitle_bn"
                  defaultValue={settings.valuesSubtitleBn ?? ""}
                  className="input-lux text-xs"
                  placeholder="প্রতিটি গয়না তৈরি হয় যত্নে..."
                />
              </div>
              <div>
                <label className="label-lux text-xs">{t("adminAbout.sectionSubtitle")} (English)</label>
                <input
                  name="values_subtitle_en"
                  defaultValue={settings.valuesSubtitleEn ?? ""}
                  dir="ltr"
                  className="input-lux text-xs"
                  placeholder="Every piece made with care..."
                />
              </div>
            </div>

            {/* Values Items List */}
            <div className="space-y-3">
              {values.map((item, index) => (
                <div
                  key={item.id || index}
                  className="rounded-xl border border-maroon-900/15 bg-white p-4 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-maroon-900/10 pb-2">
                    <span className="font-display text-xs font-bold text-gold-700">
                      স্তম্ভ #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeValueItem(index)}
                      disabled={busy || values.length <= 1}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:text-red-700 disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {t("adminAbout.removeItem")}
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="label-lux text-[11px]">
                        {t("adminAbout.icon")}
                      </label>
                      <select
                        value={item.icon}
                        onChange={(e) =>
                          updateValueItem(index, "icon", e.target.value)
                        }
                        className="select-lux text-xs"
                      >
                        {AVAILABLE_ICONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="label-lux text-[11px]">
                        {t("adminAbout.valueTitle")} (বাংলা) *
                      </label>
                      <input
                        value={item.titleBn}
                        onChange={(e) =>
                          updateValueItem(index, "titleBn", e.target.value)
                        }
                        className="input-lux text-xs font-semibold"
                        placeholder="যেমন: বিশুদ্ধতা"
                      />
                    </div>

                    <div>
                      <label className="label-lux text-[11px]">
                        {t("adminAbout.valueTitle")} (English)
                      </label>
                      <input
                        value={item.titleEn ?? ""}
                        onChange={(e) =>
                          updateValueItem(index, "titleEn", e.target.value)
                        }
                        dir="ltr"
                        className="input-lux text-xs font-semibold"
                        placeholder="e.g. Purity"
                      />
                    </div>

                    <div className="sm:col-span-3 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="label-lux text-[11px]">
                          {t("adminAbout.valueDesc")} (বাংলা) *
                        </label>
                        <textarea
                          value={item.descriptionBn}
                          onChange={(e) =>
                            updateValueItem(index, "descriptionBn", e.target.value)
                          }
                          rows={2}
                          className="textarea-lux text-xs"
                          placeholder="প্রতিটি গয়না হলমার্ক যাচাইকৃত সোনা দিয়ে তৈরি..."
                        />
                      </div>
                      <div>
                        <label className="label-lux text-[11px]">
                          {t("adminAbout.valueDesc")} (English)
                        </label>
                        <textarea
                          value={item.descriptionEn ?? ""}
                          onChange={(e) =>
                            updateValueItem(index, "descriptionEn", e.target.value)
                          }
                          dir="ltr"
                          rows={2}
                          className="textarea-lux text-xs"
                          placeholder="Every piece is crafted from hallmark certified gold..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Tab 4: Journey / Milestones */}
        {activeTab === "journey" ? (
          <div className="space-y-5 p-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-base font-bold text-maroon-900">
                  {t("adminAbout.journeyTitle")}
                </h2>
                <p className="mt-0.5 text-xs text-ink-soft">
                  {t("adminAbout.journeyHint")}
                </p>
              </div>
              <button
                type="button"
                onClick={addJourneyItem}
                disabled={busy}
                className="btn-gold text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                {t("adminAbout.addMilestone")}
              </button>
            </div>

            {/* Section Heading & Subtitle */}
            <div className="grid gap-3 rounded-xl border border-gold-500/25 bg-cream-100/30 p-3 sm:grid-cols-2">
              <div>
                <label className="label-lux text-xs">{t("adminAbout.sectionHeading")} (বাংলা)</label>
                <input
                  name="journey_title_bn"
                  defaultValue={settings.journeyTitleBn ?? ""}
                  className="input-lux text-xs"
                  placeholder="আমাদের পথচলা"
                />
              </div>
              <div>
                <label className="label-lux text-xs">{t("adminAbout.sectionHeading")} (English)</label>
                <input
                  name="journey_title_en"
                  defaultValue={settings.journeyTitleEn ?? ""}
                  dir="ltr"
                  className="input-lux text-xs"
                  placeholder="Our Journey"
                />
              </div>
              <div>
                <label className="label-lux text-xs">{t("adminAbout.sectionSubtitle")} (বাংলা)</label>
                <input
                  name="journey_subtitle_bn"
                  defaultValue={settings.journeySubtitleBn ?? ""}
                  className="input-lux text-xs"
                  placeholder="তিন দশকের যাত্রায় বিশ্বাস, পরিশ্রম..."
                />
              </div>
              <div>
                <label className="label-lux text-xs">{t("adminAbout.sectionSubtitle")} (English)</label>
                <input
                  name="journey_subtitle_en"
                  defaultValue={settings.journeySubtitleEn ?? ""}
                  dir="ltr"
                  className="input-lux text-xs"
                  placeholder="A three-decade journey of trust..."
                />
              </div>
            </div>

            {/* Journey Items List */}
            <div className="space-y-3">
              {journey.map((item, index) => (
                <div
                  key={item.id || index}
                  className="rounded-xl border border-maroon-900/15 bg-white p-4 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-maroon-900/10 pb-2">
                    <span className="font-display text-xs font-bold text-gold-700">
                      মাইলফলক #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeJourneyItem(index)}
                      disabled={busy || journey.length <= 1}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:text-red-700 disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {t("adminAbout.removeItem")}
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-4">
                    <div>
                      <label className="label-lux text-[11px]">
                        {t("adminAbout.year")} (বাংলা) *
                      </label>
                      <input
                        value={item.yearBn}
                        onChange={(e) =>
                          updateJourneyItem(index, "yearBn", e.target.value)
                        }
                        className="input-lux text-xs font-bold text-maroon-900"
                        placeholder="যেমন: শুরু বা ১৯৮৯"
                      />
                    </div>

                    <div>
                      <label className="label-lux text-[11px]">
                        {t("adminAbout.year")} (English)
                      </label>
                      <input
                        value={item.yearEn ?? ""}
                        onChange={(e) =>
                          updateJourneyItem(index, "yearEn", e.target.value)
                        }
                        dir="ltr"
                        className="input-lux text-xs font-bold text-maroon-900"
                        placeholder="e.g. Start or 1989"
                      />
                    </div>

                    <div>
                      <label className="label-lux text-[11px]">
                        {t("adminAbout.valueTitle")} (বাংলা) *
                      </label>
                      <input
                        value={item.titleBn}
                        onChange={(e) =>
                          updateJourneyItem(index, "titleBn", e.target.value)
                        }
                        className="input-lux text-xs font-semibold"
                        placeholder="যেমন: রাজবলহাটে যাত্রা"
                      />
                    </div>

                    <div>
                      <label className="label-lux text-[11px]">
                        {t("adminAbout.valueTitle")} (English)
                      </label>
                      <input
                        value={item.titleEn ?? ""}
                        onChange={(e) =>
                          updateJourneyItem(index, "titleEn", e.target.value)
                        }
                        dir="ltr"
                        className="input-lux text-xs font-semibold"
                        placeholder="e.g. Journey in Rajbalhat"
                      />
                    </div>

                    <div className="sm:col-span-4 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="label-lux text-[11px]">
                          {t("adminAbout.valueDesc")} (বাংলা) *
                        </label>
                        <textarea
                          value={item.descriptionBn}
                          onChange={(e) =>
                            updateJourneyItem(index, "descriptionBn", e.target.value)
                          }
                          rows={2}
                          className="textarea-lux text-xs"
                          placeholder="ছোট পরিসরে শুরু হয়েছিল আমাদের যাত্রা..."
                        />
                      </div>
                      <div>
                        <label className="label-lux text-[11px]">
                          {t("adminAbout.valueDesc")} (English)
                        </label>
                        <textarea
                          value={item.descriptionEn ?? ""}
                          onChange={(e) =>
                            updateJourneyItem(index, "descriptionEn", e.target.value)
                          }
                          dir="ltr"
                          rows={2}
                          className="textarea-lux text-xs"
                          placeholder="Our journey began on a modest scale..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Tab 5: Call to Action (CTA) */}
        {activeTab === "cta" ? (
          <div className="space-y-5 p-5">
            <div>
              <h2 className="font-display text-base font-bold text-maroon-900">
                {t("adminAbout.ctaTitle")}
              </h2>
              <p className="mt-0.5 text-xs text-ink-soft">
                {t("adminAbout.ctaHint")}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cta_title_bn" className="label-lux">
                  {t("adminAbout.ctaBannerTitle")} (বাংলা)
                </label>
                <input
                  id="cta_title_bn"
                  name="cta_title_bn"
                  defaultValue={settings.ctaTitleBn ?? ""}
                  disabled={busy}
                  className="input-lux font-display font-bold"
                  placeholder="আপনার বিশেষ দিনটি আমাদের দায়িত্ব"
                />
              </div>

              <div>
                <label htmlFor="cta_title_en" className="label-lux">
                  {t("adminAbout.ctaBannerTitle")} (English)
                </label>
                <input
                  id="cta_title_en"
                  name="cta_title_en"
                  defaultValue={settings.ctaTitleEn ?? ""}
                  disabled={busy}
                  dir="ltr"
                  className="input-lux font-display font-bold"
                  placeholder="Your Special Day Is Our Privilege"
                />
              </div>

              <div>
                <label htmlFor="cta_description_bn" className="label-lux">
                  {t("adminAbout.ctaBannerDesc")} (বাংলা)
                </label>
                <textarea
                  id="cta_description_bn"
                  name="cta_description_bn"
                  defaultValue={settings.ctaDescriptionBn ?? ""}
                  disabled={busy}
                  rows={4}
                  className="textarea-lux"
                  placeholder="বিয়ের গয়না, পূজার গয়না বা কাস্টম ডিজাইন..."
                />
              </div>

              <div>
                <label htmlFor="cta_description_en" className="label-lux">
                  {t("adminAbout.ctaBannerDesc")} (English)
                </label>
                <textarea
                  id="cta_description_en"
                  name="cta_description_en"
                  defaultValue={settings.ctaDescriptionEn ?? ""}
                  disabled={busy}
                  dir="ltr"
                  rows={4}
                  className="textarea-lux"
                  placeholder="Bridal jewellery, puja ornaments or custom designs..."
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Sticky Bottom Save Bar */}
      <div className="flex items-center justify-end gap-2 pt-2">
        <Link href="/admin/settings" className="btn-ghost">
          {t("common.cancel")}
        </Link>
        <button type="submit" className="btn-maroon" disabled={busy}>
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="h-4 w-4" aria-hidden="true" />
          )}
          {t("adminAbout.save")}
        </button>
      </div>
    </form>
  );
}
