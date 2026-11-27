"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Loader2,
  Save,
} from "lucide-react";

import {
  createFaqAction,
  updateFaqAction,
} from "@/app/admin/(dashboard)/faqs/actions";
import { AdminSwitch } from "@/components/admin/AdminSwitch";
import { useT } from "@/lib/i18n/client";
import type { ActionResult, Faq } from "@/lib/types";

const initialState: ActionResult = { success: false };

export function FaqForm({
  faq,
  saved = false,
}: {
  faq?: Faq;
  saved?: boolean;
}) {
  const t = useT();
  const router = useRouter();
  const isEdit = Boolean(faq);
  const [state, formAction, isPending] = useActionState(
    isEdit ? updateFaqAction : createFaqAction,
    initialState,
  );
  const [isSubmitting, startSubmitTransition] = useTransition();

  const [questionBn, setQuestionBn] = useState(faq?.questionBn ?? "");
  const [questionEn, setQuestionEn] = useState(faq?.questionEn ?? "");
  const [answerBn, setAnswerBn] = useState(faq?.answerBn ?? "");
  const [answerEn, setAnswerEn] = useState(faq?.answerEn ?? "");
  const [isActive, setIsActive] = useState(faq?.isActive ?? true);

  useEffect(() => {
    if (!state.success) return;

    if (!isEdit && state.id) {
      router.replace(`/admin/faqs/${state.id}?saved=1`);
      return;
    }

    router.refresh();
  }, [state.success, state.id, isEdit, router]);

  const busy = isPending || isSubmitting;

  function fieldError(field: string) {
    return state.fieldErrors?.[field]?.[0];
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    formData.set("question_bn", questionBn);
    formData.set("question_en", questionEn);
    formData.set("answer_bn", answerBn);
    formData.set("answer_en", answerEn);
    formData.set("is_active", isActive ? "true" : "false");

    if (faq?.id) formData.set("id", faq.id);

    startSubmitTransition(async () => {
      await formAction(formData);
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
        <div className="min-w-0">
          <Link
            href="/admin/faqs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-maroon-800 transition hover:text-maroon-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t("adminFaqs.back")}
          </Link>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
              {isEdit ? t("adminFaqs.editTitle") : t("adminFaqs.createTitle")}
            </h1>
            <span className={isActive ? "badge-green" : "badge-muted"}>
              {isActive ? t("adminFaqs.active") : t("adminFaqs.inactive")}
            </span>
          </div>

          <p className="mt-1 max-w-2xl text-xs leading-5 text-ink-soft">
            {isEdit ? t("adminFaqs.editSubtitle") : t("adminFaqs.createSubtitle")}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Link href="/admin/faqs" className="btn-ghost">
            {t("common.cancel")}
          </Link>
          <button type="submit" className="btn-maroon" disabled={busy}>
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {isEdit ? t("adminFaqs.save") : t("adminFaqs.add")}
          </button>
        </div>
      </div>

      {state.success || (!state.message && saved) ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          {state.message ?? t("adminFaqs.saved")}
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
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("adminFaqs.bnSection")}
            </h2>

            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="faq-question-bn" className="label-lux">
                  {t("adminFaqs.questionBn")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="faq-question-bn"
                  value={questionBn}
                  onChange={(event) => setQuestionBn(event.target.value)}
                  className="input-lux"
                  placeholder={t("adminFaqs.questionBnPlaceholder")}
                  maxLength={300}
                  disabled={busy}
                  aria-invalid={Boolean(fieldError("question_bn"))}
                />
                <div className="mt-1 flex items-center justify-between gap-2">
                  {fieldError("question_bn") ? (
                    <p className="field-error">
                      {fieldError("question_bn")}
                    </p>
                  ) : (
                    <p className="hint-lux mb-0">
                      {t("adminFaqs.questionHint")}
                    </p>
                  )}
                  <span className="shrink-0 text-[10px] text-ink-soft">
                    {questionBn.length}/300
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="faq-answer-bn" className="label-lux">
                  {t("adminFaqs.answerBn")}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="faq-answer-bn"
                  value={answerBn}
                  onChange={(event) => setAnswerBn(event.target.value)}
                  className="textarea-lux min-h-28"
                  placeholder={t("adminFaqs.answerBnPlaceholder")}
                  maxLength={5000}
                  disabled={busy}
                  aria-invalid={Boolean(fieldError("answer_bn"))}
                />
                <div className="mt-1 flex items-center justify-between gap-2">
                  {fieldError("answer_bn") ? (
                    <p className="field-error">{fieldError("answer_bn")}</p>
                  ) : (
                    <p className="hint-lux mb-0">{t("adminFaqs.answerHint")}</p>
                  )}
                  <span className="shrink-0 text-[10px] text-ink-soft">
                    {answerBn.length}/5000
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-maroon-900">
              {t("adminFaqs.enSection")}
            </h2>

            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="faq-question-en" className="label-lux">
                  {t("adminFaqs.questionEn")}
                </label>
                <input
                  id="faq-question-en"
                  value={questionEn}
                  onChange={(event) => setQuestionEn(event.target.value)}
                  className="input-lux"
                  placeholder={t("adminFaqs.questionEnPlaceholder")}
                  maxLength={300}
                  dir="ltr"
                  disabled={busy}
                  aria-invalid={Boolean(fieldError("question_en"))}
                />
                <div className="mt-1 flex items-center justify-between gap-2">
                  {fieldError("question_en") ? (
                    <p className="field-error">
                      {fieldError("question_en")}
                    </p>
                  ) : (
                    <p className="hint-lux mb-0">
                      {t("adminFaqs.questionHint")}
                    </p>
                  )}
                  <span className="shrink-0 text-[10px] text-ink-soft">
                    {questionEn.length}/300
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="faq-answer-en" className="label-lux">
                  {t("adminFaqs.answerEn")}
                </label>
                <textarea
                  id="faq-answer-en"
                  value={answerEn}
                  onChange={(event) => setAnswerEn(event.target.value)}
                  className="textarea-lux min-h-28"
                  placeholder={t("adminFaqs.answerEnPlaceholder")}
                  maxLength={5000}
                  dir="ltr"
                  disabled={busy}
                  aria-invalid={Boolean(fieldError("answer_en"))}
                />
                <div className="mt-1 flex items-center justify-between gap-2">
                  {fieldError("answer_en") ? (
                    <p className="field-error">{fieldError("answer_en")}</p>
                  ) : (
                    <p className="hint-lux mb-0">{t("adminFaqs.answerHint")}</p>
                  )}
                  <span className="shrink-0 text-[10px] text-ink-soft">
                    {answerEn.length}/5000
                  </span>
                </div>
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-2 lg:hidden">
            <Link href="/admin/faqs" className="btn-ghost">
              {t("common.cancel")}
            </Link>
            <button type="submit" className="btn-maroon" disabled={busy}>
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="h-4 w-4" aria-hidden="true" />
              )}
              {isEdit ? t("adminFaqs.save") : t("adminFaqs.add")}
            </button>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-4">
          <section className="admin-card p-4">
            <h2 className="font-display text-sm font-bold text-maroon-900">
              {t("adminFaqs.visibilityTitle")}
            </h2>

            <div className="mt-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-maroon-900">
                  {isActive ? (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {isActive ? t("adminFaqs.active") : t("adminFaqs.inactive")}
                </p>
                <p className="mt-0.5 text-[10px] leading-4 text-ink-soft">
                  {t("adminFaqs.activeHint")}
                </p>
              </div>
              <AdminSwitch
                checked={isActive}
                onChange={setIsActive}
                disabled={busy}
                label={t("adminFaqs.active")}
              />
            </div>
          </section>

          <section className="admin-card p-4">
            <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-maroon-900">
              <HelpCircle className="h-4 w-4 text-gold-600" aria-hidden="true" />
              {t("adminFaqs.answerPreview")}
            </h2>

            <div className="mt-3 rounded-xl border border-gold-500/25 bg-cream-50 p-3">
              <p className="text-sm font-semibold leading-6 text-maroon-900">
                {questionBn || t("adminFaqs.questionBnPlaceholder")}
              </p>
              <p className="mt-1.5 whitespace-pre-line text-xs leading-6 text-ink-soft">
                {answerBn || t("adminFaqs.answerBnPlaceholder")}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-gold-500/25 bg-cream-100/60 p-4">
            <h2 className="font-display text-sm font-bold text-maroon-900">
              {t("adminFaqs.tipsTitle")}
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-5 text-ink-soft">
              <li>{t("adminFaqs.tip1")}</li>
              <li>{t("adminFaqs.tip2")}</li>
              <li>{t("adminFaqs.tip3")}</li>
            </ul>
          </section>

          <div className="hidden justify-end gap-2 lg:flex">
            <Link href="/admin/faqs" className="btn-ghost">
              {t("common.cancel")}
            </Link>
            <button type="submit" className="btn-maroon" disabled={busy}>
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="h-4 w-4" aria-hidden="true" />
              )}
              {isEdit ? t("adminFaqs.save") : t("adminFaqs.add")}
            </button>
          </div>
        </aside>
      </div>
    </form>
  );
}
