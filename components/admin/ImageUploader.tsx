"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { ImageIcon, Upload, X } from "lucide-react";

import { useT } from "@/lib/i18n/client";
import { formatBytes, validateImageFile } from "@/lib/image";
import { cn } from "@/lib/utils";

export function ImageUploader({
  file,
  previewUrl,
  onFileChange,
  disabled = false,
}: {
  file: File | null;
  previewUrl: string | null;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
}) {
  const t = useT();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  function acceptFile(nextFile: File | undefined) {
    if (!nextFile) return;

    const validationError = validateImageFile(nextFile, t);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    onFileChange(nextFile);
  }

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (disabled) return;
          acceptFile(event.dataTransfer.files[0]);
        }}
        className={cn(
          "relative overflow-hidden rounded-xl border-2 border-dashed transition",
          dragging
            ? "border-gold-500 bg-gold-500/10"
            : "border-maroon-900/15 bg-cream-100/70",
          disabled && "opacity-60",
        )}
      >
        {previewUrl ? (
          <div className="relative aspect-[4/5] w-full bg-maroon-950">
            <img
              src={previewUrl}
              alt={t("imageUploader.previewAlt")}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-maroon-950/75 px-2.5 py-2 backdrop-blur">
              <span className="truncate text-[10px] text-cream-100/80">
                {file ? file.name : t("imageUploader.currentImage")}
                {file ? ` • ${formatBytes(file.size)}` : ""}
              </span>
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  onFileChange(null);
                }}
                disabled={disabled}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-50/10 text-cream-100 transition hover:bg-red-500/20 hover:text-red-200"
                aria-label={t("imageUploader.removeAria")}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={disabled}
            className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2 px-4 text-center"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/30 bg-cream-50 text-gold-700">
              <ImageIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold text-maroon-900">
              {t("imageUploader.uploadTitle")}
            </span>
            <span className="text-[10px] leading-4 text-ink-soft">
              {t("imageUploader.uploadHint")}
              <br />
              {t("imageUploader.maxSize")}
            </span>
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => {
            acceptFile(event.target.files?.[0]);
            event.currentTarget.value = "";
          }}
          disabled={disabled}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          className="inline-flex items-center gap-1.5 rounded-full border border-maroon-900/15 bg-white px-3 py-1.5 text-[11px] font-semibold text-maroon-900 transition hover:border-gold-500/50 hover:bg-cream-100 disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          {previewUrl
            ? t("imageUploader.changeImage")
            : t("imageUploader.selectImage")}
        </button>
        <span className="text-[10px] text-ink-soft">
          {t("imageUploader.compressHint")}
        </span>
      </div>

      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
