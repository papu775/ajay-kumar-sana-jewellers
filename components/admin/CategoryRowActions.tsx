"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Loader2,
  Trash2,
} from "lucide-react";

import {
  deleteCategoryAction,
  moveCategoryAction,
  toggleCategoryAction,
} from "@/app/admin/(dashboard)/categories/actions";
import { cn } from "@/lib/utils";

export function CategoryRowActions({
  categoryId,
  categoryName,
  isActive,
  productCount,
  isFirst,
  isLast,
}: {
  categoryId: string;
  categoryName: string;
  isActive: boolean;
  productCount: number;
  isFirst: boolean;
  isLast: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function run(
    task: () => Promise<{ success: boolean; message?: string }>,
  ) {
    setError(null);

    startTransition(async () => {
      const result = await task();

      if (!result.success) {
        setError(result.message ?? "কাজটি সম্পন্ন করা যায়নি।");
        return;
      }

      router.refresh();
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => run(() => moveCategoryAction(categoryId, "up"))}
          disabled={isPending || isFirst}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
          aria-label={`${categoryName} উপরে সরান`}
          title="উপরে সরান"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => run(() => moveCategoryAction(categoryId, "down"))}
          disabled={isPending || isLast}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream-100 hover:text-maroon-800 disabled:opacity-30"
          aria-label={`${categoryName} নিচে সরান`}
          title="নিচে সরান"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() =>
            run(() => toggleCategoryAction(categoryId, !isActive))
          }
          disabled={isPending}
          className={cn(
            "inline-flex h-8 w-8 items-center justify-center rounded-full transition disabled:opacity-40",
            isActive
              ? "text-emerald-700 hover:bg-emerald-50"
              : "text-ink-soft hover:bg-cream-100",
          )}
          aria-label={
            isActive
              ? `${categoryName} লুকান`
              : `${categoryName} দৃশ্যমান করুন`
          }
          aria-pressed={isActive}
          title={isActive ? "লুকান" : "দৃশ্যমান করুন"}
        >
          {isActive ? (
            <Eye className="h-4 w-4" aria-hidden="true" />
          ) : (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            if (productCount > 0) {
              setError(
                "এই ক্যাটাগরিতে পণ্য রয়েছে। আগে পণ্যগুলো সরান বা মুছে ফেলুন।",
              );
              return;
            }

            if (
              window.confirm(
                `“${categoryName}” ক্যাটাগরিটি কি স্থায়ীভাবে মুছে ফেলবেন?`,
              )
            ) {
              run(() => deleteCategoryAction(categoryId));
            }
          }}
          disabled={isPending}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
          aria-label={`${categoryName} মুছে ফেলুন`}
          title="মুছে ফেলুন"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {error ? (
        <p className="max-w-56 text-right text-[10px] leading-4 text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
