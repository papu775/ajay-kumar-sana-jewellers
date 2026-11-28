"use client";

import Image from "next/image";
import { useState } from "react";

import { Emblem } from "@/components/brand/Emblem";
import { cn } from "@/lib/utils";

type StoreLogoProps = {
  logoUrl?: string | null;
  storeName?: string;
  className?: string;
  id?: string;
};

export function StoreLogo({
  logoUrl,
  storeName = "Ajay Kumar Sana Jewellers",
  className,
  id = "store-logo",
}: StoreLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!logoUrl || imageFailed) {
    return <Emblem id={id} className={className} />;
  }

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold-500/40 bg-maroon-950 p-1 shadow-md",
        className || "h-11 w-11",
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-full">
        <Image
          src={logoUrl}
          alt={storeName}
          fill
          sizes="96px"
          priority
          className="object-contain"
          onError={() => setImageFailed(true)}
          unoptimized={logoUrl.startsWith("blob:") || logoUrl.startsWith("data:")}
        />
      </div>
    </div>
  );
}
