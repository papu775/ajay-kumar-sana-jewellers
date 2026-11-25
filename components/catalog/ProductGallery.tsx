"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";

import { useT } from "@/lib/i18n/client";

export function ProductGallery({
  imageUrl,
  title,
}: {
  imageUrl: string;
  title: string;
}) {
  const t = useT();
  const frameRef = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState("50% 50%");
  const [zoomed, setZoomed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  function onMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!frameRef.current) return;

    const rect = frameRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${Math.max(0, Math.min(100, x))}% ${Math.max(0, Math.min(100, y))}%`);
  }

  return (
    <>
      <div className="min-w-0 max-w-full space-y-2.5">
        <div
          ref={frameRef}
          onMouseMove={onMouseMove}
          onMouseEnter={() => setZoomed(true)}
          onMouseLeave={() => {
            setZoomed(false);
            setOrigin("50% 50%");
          }}
          onClick={() => setLightboxOpen(true)}
          className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl border border-gold-500/30 bg-maroon-950 shadow-lux"
        >
          <Image
            src={imageUrl}
            alt={title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            style={{
              transformOrigin: origin,
              transform: zoomed ? "scale(1.55)" : "scale(1)",
            }}
            className="object-cover transition-transform duration-300 ease-out"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-950/30 via-transparent to-transparent" />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 bg-maroon-950/60 px-2.5 py-1.5 text-[10px] font-semibold text-gold-300 backdrop-blur">
            <Expand className="h-3 w-3" aria-hidden="true" />
            {t("product.zoomBadge")}
          </span>
          <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold-500/20" />
        </div>

        <p className="text-center text-[11px] text-ink-soft">
          {t("product.galleryHint")}
        </p>
      </div>

      {lightboxOpen ? (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-maroon-950/95 p-4">
          <button
            type="button"
            className="absolute inset-0"
            onClick={() => setLightboxOpen(false)}
            aria-label={t("product.lightboxClose")}
          />
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/35 bg-maroon-950/70 text-gold-300 transition hover:bg-gold-500/10"
            aria-label={t("common.close")}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="relative z-[5] h-[80vh] w-full max-w-5xl">
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
          <p className="absolute bottom-5 left-1/2 z-10 line-clamp-2 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-2xl border border-gold-500/25 bg-maroon-950/70 px-4 py-2 text-center text-xs text-cream-100/80 sm:w-auto sm:rounded-full">
            {title}
          </p>
        </div>
      ) : null}
    </>
  );
}
