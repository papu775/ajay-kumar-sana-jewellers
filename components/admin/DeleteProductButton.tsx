"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2, Trash2, X } from "lucide-react";

import { deleteProductAction } from "@/app/admin/(dashboard)/products/actions";
import { useT } from "@/lib/i18n/client";

export function DeleteProductButton({
  productId,
  productTitle,
}: {
  productId: string;
  productTitle: string;
}) {
  const router = useRouter();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onDelete() {
    setDeleting(true);
    setError(null);
    const result = await deleteProductAction(productId);

    if (!result.success) {
      setError(result.message ?? t("deleteProduct.failed"));
      setDeleting(false);
      return;
    }

    setOpen(false);
    setDeleting(false);
    router.refresh();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-red-50 hover:text-red-700"
        aria-label={t("deleteProduct.aria", { name: productTitle })}
        title={t("common.delete")}
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-maroon-950/65 backdrop-blur-sm"
            onClick={() => {
              if (!deleting) setOpen(false);
            }}
            aria-label={t("deleteProduct.closeDialog")}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-product-title"
            className="relative w-full max-w-md rounded-2xl border border-gold-500/25 bg-cream-50 p-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => {
                if (!deleting) setOpen(false);
              }}
              className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-200"
              aria-label={t("common.close")}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-700">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2
              id="delete-product-title"
              className="mt-3 font-display text-lg font-bold text-maroon-900"
            >
              {t("deleteProduct.title")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              {t("deleteProduct.description", { name: productTitle })}
            </p>

            {error ? (
              <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
                {error}
              </p>
            ) : null}

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-ghost flex-1"
                disabled={deleting}
              >
                {t("common.cancel")}
              </button>
              <button
                type="button"
                onClick={onDelete}
                className="btn-danger flex-1"
                disabled={deleting}
              >
                {deleting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                )}
                {t("deleteProduct.confirm")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
