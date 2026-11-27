"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Link2,
  Loader2,
  RefreshCw,
  Save,
  Search,
} from "lucide-react";

import {
  createCmsPageAction,
  updateCmsPageAction,
} from "@/app/admin/(dashboard)/pages/actions";
import { AdminSwitch } from "@/components/admin/AdminSwitch";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { useT } from "@/lib/i18n/client";
import { formatDate, type Locale } from "@/lib/i18n/dictionary";
import type { ActionResult, CmsPage } from "@/lib/types";
import { cn, slugify } from "@/lib/utils";

const initialState: ActionResult = { success: false };

export function CmsPageForm({
  page,
  locale,
  saved = false,
}: {
  page?: CmsPage;
  locale: Locale;
  saved?: boolean;
}) {
  const t = useT();
  const router = useRouter();
  const isEdit = Boolean(page);
  const [state, formAction, isPending] = useActionState(
    isEdit ? updateCmsPageAction : createCmsPageAction,
    initialState,
  );
  const [isSubmitting, startSubmitTransition] = useTransition();

  const [tab, setTab] = useState<"bn" | "en">("bn");
  const [titleBn, setTitleBn] = useState(page?.titleBn ?? "");
  const [titleEn, setTitleEn] = useState(page?.titleEn ?? "");
  const [slug, setSlug] = useState(page?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(page));
  const [contentBn, setContentBn] = useState(page?.contentBn ?? "");
  const [contentEn, setContentEn] = useState(page?.contentEn ?? "");
  const [metaBn, setMetaBn] = useState(page?.metaDescriptionBn ?? "");
  const [metaEn, setMetaEn] = useState(page?.metaDescriptionEn ?? "");
  const [isPublished, setIsPublished] = useState(page?.isPublished ?? true);
  const [showInFooter, setShowInFooter] = useState(
    page?.showInFooter ?? true,
  );

  useEffect(() => {
    if (!state.success) return;

    if (!isEdit && state.id) {
      router.replace(`/admin/pages/${state.id}?saved=1`);
      return;
    }

    router.refresh();
  }, [state.success, state.id, isEdit, router]);

  const busy = isPending || isSubmitting;

  function fieldError(field: string) {
    return state.fieldErrors?.[field]?.[0];
  }

  function onTitleBnChange(value: string) {
    setTitleBn(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    formData.set("slug", slug);
    formData.set("title_bn", titleBn);
    formData.set("title_en", titleEn);
    formData.set("content_bn", contentBn);
    formData.set("content_en", contentEn);
    formData.set("meta_description_bn", metaBn);
    formData.set("meta_description_en", metaEn);
    formData.set("is_published", isPublished ? "true" : "false");
    formData.set("show_in_footer", showInFooter ? "true" : "false");

    if (page?.id) formData.set("id", page.id);

    startSubmitTransition(async () => {
      await formAction(formData);
    });
  }

  return (
    <form
      id="cms-page-form"
      onSubmit={onSubmit}
      noValidate
      className="space-y-5"
    >
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
        <div className="min-w-0">
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-maroon-800 transition hover:text-maroon-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t("adminPages.backToList")}
          </Link>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
              {isEdit ? t("adminPages.editTitle") : t("adminPages.createTitle")}
            </h1>
            <span
              className={
                isPublished ? "badge-green" : "badge-muted"
              }
            >
              {isPublished
                ? t("adminPages.active")
                : t("adminPages.draftBadge")}
            </span>
          </div>

          <p className="mt-1 max-w-2xl text-xs leading-5 text-ink-soft">
            {isEdit
              ? t("adminPages.editSubtitle")
              : t("adminPages.createSubtitle")}
          </p>

          {page ? (
            <p className="mt-1 text-[11px] text-ink-soft/80">
              {t("adminPages.lastUpdated")}{" "}
              {formatDate(page.updatedAt, locale)}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {page?.isPublished ? (
            <Link
              href={`/${page.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {t("adminPages.viewLive")}
            </Link>
          ) : null}
          <Link href="/admin/pages" className="btn-ghost">
            {t("common.cancel")}
          </Link>
          <button type="submit" className="btn-maroon" disabled={busy}>
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {isEdit ? t("adminPages.save") : t("adminPages.add")}
          </button>
        </div>
      </div>

      {state.success || (!state.message && saved) ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          {state.message ?? t("adminPages.saved")}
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

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-4">
          <section className="admin-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-maroon-900/10 bg-cream-100/60 px-3 py-2">
              <div role="tablist" className="flex items-center gap-1">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "bn"}
                  onClick={() => setTab("bn")}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-xs font-semibold transition",
                    tab === "bn"
                      ? "bg-white text-maroon-900 shadow-sm"
                      : "text-ink-soft hover:text-maroon-900",
                  )}
                >
                  {t("adminPages.tabBn")}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "en"}
                  onClick={() => setTab("en")}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-xs font-semibold transition",
                    tab === "en"
                      ? "bg-white text-maroon-900 shadow-sm"
                      : "text-ink-soft hover:text-maroon-900",
                  )}
                >
                  {t("adminPages.tabEn")}
                </button>
              </div>
              <p className="text-[10px] text-ink-soft">
                {tab === "bn"
                  ? t("adminPages.bnSectionHint")
                  : t("adminPages.enSectionHint")}
              </p>
            </div>

            {tab === "bn" ? (
            <div className="space-y-4 p-4 sm:p-5">
              <div>
                <label htmlFor="cms-title-bn" className="label-lux">
                  {t("adminPages.titleLabel")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="cms-title-bn"
                  value={titleBn}
                  onChange={(event) => onTitleBnChange(event.target.value)}
                  className="input-lux font-display text-base"
                  placeholder={t("adminPages.titleBnPlaceholder")}
                  disabled={busy}
                  aria-invalid={Boolean(fieldError("title_bn"))}
                />
                {fieldError("title_bn") ? (
                  <p className="field-error">{fieldError("title_bn")}</p>
                ) : null}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="label-lux mb-0">
                    {t("adminPages.bnSectionTitle")}{" "}
                    <span className="text-red-600">*</span>
                  </span>
                  <span className="text-[10px] text-ink-soft">
                    {t("adminPages.contentHint")}
                  </span>
                </div>
                <RichTextEditor
                  value={contentBn}
                  onChange={setContentBn}
                  disabled={busy}
                  placeholder={t("adminPages.contentPlaceholder")}
                  ariaLabel={t("adminPages.bnSectionTitle")}
                />
                {fieldError("content_bn") ? (
                  <p className="field-error">{fieldError("content_bn")}</p>
                ) : null}
              </div>
            </div>
            ) : null}

            {tab === "en" ? (
            <div className="space-y-4 p-4 sm:p-5">
              <div>
                <label htmlFor="cms-title-en" className="label-lux">
                  {t("adminPages.titleEn")}
                </label>
                <input
                  id="cms-title-en"
                  value={titleEn}
                  onChange={(event) => setTitleEn(event.target.value)}
                  className="input-lux font-display text-base"
                  placeholder={t("adminPages.titleEnPlaceholder")}
                  dir="ltr"
                  disabled={busy}
                  aria-invalid={Boolean(fieldError("title_en"))}
                />
                {fieldError("title_en") ? (
                  <p className="field-error">{fieldError("title_en")}</p>
                ) : null}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="label-lux mb-0">
                    {t("adminPages.enSectionTitle")}
                  </span>
                  <span className="text-[10px] text-ink-soft">
                    {t("adminPages.contentEnHint")}
                  </span>
                </div>
                <RichTextEditor
                  value={contentEn}
                  onChange={setContentEn}
                  disabled={busy}
                  placeholder={t("adminPages.contentPlaceholder")}
                  ariaLabel={t("adminPages.enSectionTitle")}
                />
                {fieldError("content_en") ? (
                  <p className="field-error">{fieldError("content_en")}</p>
                ) : null}
              </div>
            </div>
            ) : null}
          </section>

          <section className="rounded-2xl border border-gold-500/25 bg-cream-100/60 p-4">
            <h2 className="font-display text-sm font-bold text-maroon-900">
              {t("adminPages.helpTitle")}
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-5 text-ink-soft">
              <li>{t("adminPages.helpTip1")}</li>
              <li>{t("adminPages.helpTip2")}</li>
              <li>{t("adminPages.helpTip3")}</li>
            </ul>
          </section>

          <div className="flex justify-end gap-2 lg:hidden">
            <Link href="/admin/pages" className="btn-ghost">
              {t("common.cancel")}
            </Link>
            <button type="submit" className="btn-maroon" disabled={busy}>
              {busy ? (
                <Loader2
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Save className="h-4 w-4" aria-hidden="true" />
              )}
              {isEdit ? t("adminPages.save") : t("adminPages.add")}
            </button>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-4">
          <section className="admin-card p-4">
            <h2 className="font-display text-sm font-bold text-maroon-900">
              {t("adminPages.publishTitle")}
            </h2>

            <div className="mt-3 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-maroon-900">
                    {isPublished ? (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {t("adminPages.published")}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-4 text-ink-soft">
                    {t("adminPages.publishedHint")}
                  </p>
                </div>
                <AdminSwitch
                  checked={isPublished}
                  onChange={setIsPublished}
                  disabled={busy}
                  label={t("adminPages.published")}
                />
              </div>

              <div className="border-t border-maroon-900/8 pt-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-maroon-900">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("adminPages.showInFooter")}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-4 text-ink-soft">
                      {t("adminPages.showInFooterHint")}
                    </p>
                  </div>
                  <AdminSwitch
                    checked={showInFooter}
                    onChange={setShowInFooter}
                    disabled={busy}
                    label={t("adminPages.showInFooter")}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="admin-card p-4">
            <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-maroon-900">
              <Link2 className="h-4 w-4 text-gold-600" aria-hidden="true" />
              {t("adminPages.linkTitle")}
            </h2>
            <p className="mt-1 text-[10px] leading-4 text-ink-soft">
              {t("adminPages.linkDescription")}
            </p>

            <div className="mt-2.5 flex items-stretch overflow-hidden rounded-xl border border-maroon-900/15 bg-white focus-within:border-gold-500/60">
              <span className="flex items-center border-r border-maroon-900/10 bg-cream-100/70 px-2.5 font-mono text-[11px] text-ink-soft">
                /
              </span>
              <input
                value={slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  setSlug(event.target.value.toLowerCase());
                }}
                className="min-w-0 flex-1 bg-transparent px-2.5 py-2 font-mono text-xs text-maroon-900 outline-none"
                placeholder={t("adminPages.slugPlaceholder")}
                aria-label={t("adminPages.slugLabel")}
                aria-invalid={Boolean(fieldError("slug"))}
                disabled={busy}
              />
            </div>
            {fieldError("slug") ? (
              <p className="field-error">{fieldError("slug")}</p>
            ) : (
              <p className="hint-lux">{t("adminPages.slugHint")}</p>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSlug(slugify(titleBn));
                  setSlugTouched(false);
                }}
                disabled={busy || !titleBn.trim()}
                className="inline-flex items-center gap-1 rounded-full border border-maroon-900/15 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-maroon-900 transition hover:border-gold-500/50 hover:bg-cream-100 disabled:opacity-40"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                {t("adminPages.regenerateSlug")}
              </button>

              {slug ? (
                <a
                  href={`/${slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-maroon-800 underline decoration-gold-500/50 underline-offset-4 transition hover:text-maroon-700"
                >
                  /{slug}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </section>

          <section className="admin-card p-4">
            <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-maroon-900">
              <Search className="h-4 w-4 text-gold-600" aria-hidden="true" />
              {t("adminPages.seoTitle")}
            </h2>
            <p className="mt-1 text-[10px] leading-4 text-ink-soft">
              {t("adminPages.seoDescription")}
            </p>

            <div className="mt-3">
              <label htmlFor="cms-meta-bn" className="label-lux">
                {t("adminPages.metaBn")}
              </label>
              <textarea
                id="cms-meta-bn"
                value={metaBn}
                onChange={(event) => setMetaBn(event.target.value)}
                className="textarea-lux min-h-20 text-xs"
                maxLength={300}
                disabled={busy}
                aria-invalid={Boolean(fieldError("meta_description_bn"))}
              />
              <div className="mt-1 flex items-center justify-between gap-2">
                {fieldError("meta_description_bn") ? (
                  <p className="field-error">
                    {fieldError("meta_description_bn")}
                  </p>
                ) : (
                  <p className="hint-lux mb-0">{t("adminPages.metaHint")}</p>
                )}
                <span className="shrink-0 text-[10px] text-ink-soft">
                  {metaBn.length}/300
                </span>
              </div>
            </div>

            <div className="mt-3">
              <label htmlFor="cms-meta-en" className="label-lux">
                {t("adminPages.metaEn")}
              </label>
              <textarea
                id="cms-meta-en"
                value={metaEn}
                onChange={(event) => setMetaEn(event.target.value)}
                className="textarea-lux min-h-20 text-xs"
                maxLength={300}
                dir="ltr"
                disabled={busy}
                aria-invalid={Boolean(fieldError("meta_description_en"))}
              />
              {fieldError("meta_description_en") ? (
                <p className="field-error">
                  {fieldError("meta_description_en")}
                </p>
              ) : (
                <p className="hint-lux">
                  {metaEn.length}/300
                </p>
              )}
            </div>
          </section>

          <div className="hidden justify-end gap-2 lg:flex">
            <Link href="/admin/pages" className="btn-ghost">
              {t("common.cancel")}
            </Link>
            <button type="submit" className="btn-maroon" disabled={busy}>
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="h-4 w-4" aria-hidden="true" />
              )}
              {isEdit ? t("adminPages.save") : t("adminPages.add")}
            </button>
          </div>
        </aside>
      </div>
    </form>
  );
}
