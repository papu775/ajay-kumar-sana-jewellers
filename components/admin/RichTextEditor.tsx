"use client";

import dynamic from "next/dynamic";

import { useT } from "@/lib/i18n/client";

const CkEditorInner = dynamic(() => import("./CkEditorInner"), {
  ssr: false,
  loading: () => <EditorLoading />,
});

function EditorLoading() {
  const t = useT();

  return (
    <div className="flex min-h-48 items-center justify-center rounded-xl border border-maroon-900/15 bg-cream-100/60 px-4 text-xs text-ink-soft">
      {t("adminPages.editorLoading")}
    </div>
  );
}

export function RichTextEditor({
  value,
  onChange,
  disabled = false,
  placeholder,
  ariaLabel,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  ariaLabel?: string;
}) {
  return (
    <CkEditorInner
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
      ariaLabel={ariaLabel}
    />
  );
}
