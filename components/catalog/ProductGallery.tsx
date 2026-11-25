"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";

import { useT } from "@/lib/i18n/client";
import { skipImageOptimization } from "@/lib/image";
import { cn } from "@/lib/utils";

export function ProductGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const t = useT();
  const frameRef = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState("50% 50%");
  const [zoomed, setZoomed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const unique = Array.from(new Set(images.filter(Boolean)));
  const safeIndex = Math.min(activeIndex, Math.max(unique.length - 1, 0));
  const activeImage = unique[safeIndex] ?? "";

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") {
        setActiveIndex((index) =>
          unique.length === 0 ? 0 : (index + 1) % unique.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) =>
          unique.length === 0
            ? 0
            : (index - 1 + unique.length) % unique.length,
        );
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, unique.length]);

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
          {activeImage ? (
            <Image
              src={activeImage}
              alt={title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{
                transformOrigin: origin,
                transform: zoomed ? "scale(1.55)" : "scale(1)",
              }}
              className="object-cover transition-transform duration-300 ease-out"
              unoptimized={skipImageOptimization(activeImage)}
            />
          ) : null}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-950/30 via-transparent to-transparent" />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 bg-maroon-950/60 px-2.5 py-1.5 text-[10px] font-semibold text-gold-300 backdrop-blur">
            <Expand className="h-3 w-3" aria-hidden="true" />
            {t("product.zoomBadge")}
          </span>
          {unique.length > 1 ? (
            <span className="absolute bottom-3 left-3 rounded-full border border-gold-500/35 bg-maroon-950/60 px-2.5 py-1.5 text-[10px] font-semibold text-cream-100/90 backdrop-blur">
              {safeIndex + 1} / {unique.length}
            </span>
          ) : null}
          <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold-500/20" />
        </div>

        {unique.length > 1 ? (
          <ul
            className="flex min-w-0 gap-2 overflow-x-auto pb-1"
            aria-label={t("product.galleryThumbsAria")}
          >
            {unique.map((image, index) => {
              const active = index === safeIndex;

              return (
                <li key={`${image}-${index}`} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-current={active ? "true" : undefined}
                    aria-label={t("product.galleryThumbAria", {
                      current: index + 1,
                      total: unique.length,
                    })}
                    className={cn(
                      "relative h-16 w-16 overflow-hidden rounded-xl border-2 bg-maroon-950 transition sm:h-20 sm:w-20",
                      active
                        ? "border-gold-500 shadow-[0_0_0_2px_rgba(217,177,60,0.28)]"
                        : "border-gold-500/25 opacity-80 hover:opacity-100",
                    )}
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                      unoptimized={skipImageOptimization(image)}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-center text-[11px] text-ink-soft">
            {t("product.galleryHint")}
          </p>
        )}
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
            {activeImage ? (
              <Image
                src={activeImage}
                alt={title}
                fill
                sizes="90vw"
                className="object-contain"
                unoptimized={skipImageOptimization(activeImage)}
              />
            ) : null}
          </div>
          <p className="absolute bottom-5 left-1/2 z-10 line-clamp-2 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-2xl border border-gold-500/25 bg-maroon-950/70 px-4 py-2 text-center text-xs text-cream-100/80 sm:w-auto sm:rounded-full">
            {title}
          </p>
        </div>
      ) : null}
    </>
  );
}
