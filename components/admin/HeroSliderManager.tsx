"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  ImageIcon,
  Images,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import {
  deleteHeroSlideAction,
  moveHeroSlideAction,
  toggleHeroSlideAction,
} from "@/app/admin/(dashboard)/settings/hero-actions";
import { HeroSlideForm } from "@/components/admin/HeroSlideForm";
import { useT } from "@/lib/i18n/client";
import { formatNumber, type Locale } from "@/lib/i18n/dictionary";
import { skipImageOptimization } from "@/lib/image";
import type { HeroSlide } from "@/lib/types";
import { cn } from "@/lib/utils";

export function HeroSliderManager({
  slides,
  locale,
}: {
  slides: HeroSlide[];
  locale: Locale;
}) {
  const t = useT();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const activeCount = slides.filter((slide) => slide.isActive).length;

  function run(task: () => Promise<{ success: boolean; message?: string }>) {
    setError(null);
    setNotice(null);

    startTransition(async () => {
      const result = await task();

      if (!result.success) {
        setError(result.message ?? t("adminSettings.slideActionFailed"));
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
    <section className="admin-card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-bold text-maroon-900">
            {t("adminSettings.heroTitle")}
          </h2>
          <p className="mt-1 max-w-xl text-[11px] leading-5 text-ink-soft">
            {t("adminSettings.heroDescription")}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-gold-700">
            {t("adminSettings.slideCount", {
              count: formatNumber(slides.length, locale),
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
            className="btn-ghost"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t("adminSettings.slideAddTitle")}
          </button>
        ) : null}
      </div>

      {error ? (
        <p className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs leading-5 text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      {notice ? (
        <p className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {notice}
        </p>
      ) : null}

      {showAdd ? (
        <div className="mt-4">
          <h3 className="mb-2 font-display text-sm font-bold text-maroon-900">
            {t("adminSettings.slideAddTitle")}
          </h3>
          <p className="mb-3 text-[11px] leading-5 text-ink-soft">
            {t("adminSettings.slideAddDescription")}
          </p>
          <HeroSlideForm
            onDone={closeEditors}
            onCancel={() => setShowAdd(false)}
          />
        </div>
      ) : null}

      <div className="mt-4 space-y-2.5">
        {slides.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-maroon-900/15 bg-cream-100/60 px-4 py-10 text-center">
            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/25 bg-cream-50 text-gold-600">
              <Images className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-xs text-ink-soft">
              {t("adminSettings.slidesEmpty")}
            </p>
          </div>
        ) : (
          slides.map((slide, index) => {
            const editing = editingId === slide.id;
            const heading =
              slide.title1Bn +
              (slide.title2Bn ? ` ${slide.title2Bn}` : "");

            return (
              <div
                key={slide.id}
                className={cn(
                  "rounded-xl border p-2.5 transition",
                  editing
                    ? "border-gold-500/50 bg-cream-50"
                    : "border-maroon-900/10 bg-white",
                  !slide.isActive && "opacity-70",
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-14 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-maroon-950">
                    {slide.imageUrl ? (
                      <span className="relative h-full w-full">
                        <Image
                          src={slide.imageUrl}
                          alt={heading}
                          fill
                          sizes="96px"
                          className="object-cover"
                          unoptimized={skipImageOptimization(slide.imageUrl)}
                        />
                      </span>
                    ) : (
                      <ImageIcon
                        className="h-5 w-5 text-cream-200/50"
                        aria-hidden="true"
                      />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-maroon-900/8 px-2 py-0.5 text-[10px] font-bold text-maroon-800">
                        {t("adminSettings.slideNumber", {
                          number: formatNumber(index + 1, locale),
                        })}
                      </span>
                      {!slide.isActive ? (
                        <span className="badge-muted">
                          {t("adminSettings.slideHiddenBadge")}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 truncate text-xs font-semibold text-maroon-900">
                      {heading}
                    </p>
                    <p className="truncate font-mono text-[10px] text-ink-soft">
                      {slide.href}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        run(() => moveHeroSlideAction(slide.id, "up"))
                      }
                      disabled={isPending || index === 0}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                      aria-label={t("adminSettings.moveUp")}
                      title={t("adminSettings.moveUp")}
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        run(() => moveHeroSlideAction(slide.id, "down"))
                      }
                      disabled={isPending || index === slides.length - 1}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
                      aria-label={t("adminSettings.moveDown")}
                      title={t("adminSettings.moveDown")}
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        run(() =>
                          toggleHeroSlideAction(slide.id, !slide.isActive),
                        )
                      }
                      disabled={isPending}
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-full transition disabled:opacity-40",
                        slide.isActive
                          ? "text-emerald-700 hover:bg-emerald-50"
                          : "text-ink-soft hover:bg-cream-100",
                      )}
                      aria-label={
                        slide.isActive
                          ? t("adminSettings.hideSlide")
                          : t("adminSettings.showSlide")
                      }
                      aria-pressed={slide.isActive}
                      title={
                        slide.isActive
                          ? t("adminSettings.hideSlide")
                          : t("adminSettings.showSlide")
                      }
                    >
                      {isPending ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : slide.isActive ? (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(editing ? null : slide.id);
                        setShowAdd(false);
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800"
                      aria-label={t("adminSettings.editSlide")}
                      title={t("adminSettings.editSlide")}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (
                          window.confirm(t("adminSettings.deleteSlideConfirm"))
                        ) {
                          run(() => deleteHeroSlideAction(slide.id));
                        }
                      }}
                      disabled={isPending}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                      aria-label={t("adminSettings.deleteSlide")}
                      title={t("adminSettings.deleteSlide")}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {editing ? (
                  <div className="mt-2.5">
                    <HeroSlideForm
                      slide={slide}
                      onDone={closeEditors}
                      onCancel={() => setEditingId(null)}
                    />
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
