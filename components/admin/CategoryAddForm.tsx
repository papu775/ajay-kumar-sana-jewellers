"use client";

import { useActionState, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Plus } from "lucide-react";

import { createCategoryAction } from "@/app/admin/(dashboard)/categories/actions";
import { useT } from "@/lib/i18n/client";
import type { ActionResult } from "@/lib/types";
import { slugify } from "@/lib/utils";

const initialState: ActionResult = { success: false };

export function CategoryAddForm() {
  const t = useT();
  const [state, formAction, isPending] = useActionState(
    createCategoryAction,
    initialState,
  );
  const [name, setName] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);

  function onNameEnChange(value: string) {
    setNameEn(value);

    // Bengali names cannot be transliterated, so the slug follows the English
    // name until the owner edits it manually.
    if (!slugEdited) {
      setSlug(slugify(value));
    }
  }

  return (
    <form action={formAction} className="admin-card p-4 sm:p-5" noValidate>
      <h2 className="font-display text-base font-bold text-maroon-900">
        {t("adminCategories.addTitle")}
      </h2>
      <p className="mt-1 text-[11px] leading-5 text-ink-soft">
        {t("adminCategories.addDescription")}
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div>
          <label htmlFor="category-name" className="label-lux">
            {t("adminCategories.name")}{" "}
            <span className="text-red-600">*</span>
          </label>
          <input
            id="category-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="input-lux"
            placeholder={t("adminCategories.namePlaceholder")}
            disabled={isPending}
            aria-invalid={Boolean(state.fieldErrors?.name)}
          />
          {state.fieldErrors?.name?.[0] ? (
            <p className="field-error">{state.fieldErrors.name[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="category-name-en" className="label-lux">
            {t("adminCategories.nameEn")}{" "}
            <span className="text-red-600">*</span>
          </label>
          <input
            id="category-name-en"
            name="name_en"
            value={nameEn}
            onChange={(event) => onNameEnChange(event.target.value)}
            className="input-lux"
            placeholder={t("adminCategories.nameEnPlaceholder")}
            disabled={isPending}
            aria-invalid={Boolean(state.fieldErrors?.name_en)}
          />
          {state.fieldErrors?.name_en?.[0] ? (
            <p className="field-error">{state.fieldErrors.name_en[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="category-slug" className="label-lux">
            {t("adminCategories.slug")}{" "}
            <span className="text-red-600">*</span>
          </label>
          <input
            id="category-slug"
            name="slug"
            value={slug}
            onChange={(event) => {
              setSlugEdited(true);
              setSlug(event.target.value.toLowerCase());
            }}
            className="input-lux font-mono text-xs"
            placeholder="necklace"
            disabled={isPending}
            aria-invalid={Boolean(state.fieldErrors?.slug)}
          />
          {state.fieldErrors?.slug?.[0] ? (
            <p className="field-error">{state.fieldErrors.slug[0]}</p>
          ) : (
            <p className="hint-lux">{t("adminCategories.slugHint")}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-5 text-ink-soft">
          {t("adminCategories.orderHint")}
        </p>
        <button
          type="submit"
          className="btn-maroon w-full shrink-0 sm:w-auto"
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4" aria-hidden="true" />
          )}
          {t("adminCategories.add")}
        </button>
      </div>

      {state.message ? (
        <p
          className={
            state.success
              ? "mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-800"
              : "mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs leading-5 text-red-700"
          }
          role={state.success ? "status" : "alert"}
        >
          {state.success ? (
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
          )}
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
