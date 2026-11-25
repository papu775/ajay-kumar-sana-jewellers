import { cn } from "@/lib/utils";

type GoldOrnamentProps = {
  className?: string;
};

/**
 * The filigree divider used above storefront section titles: a pair of curling
 * gold vines meeting at a small diamond flourish. Inherits `currentColor`, so
 * callers control the exact gold tone.
 */
export function GoldOrnament({ className }: GoldOrnamentProps) {
  return (
    <svg
      viewBox="0 0 200 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-44", className)}
    >
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M3 12h61" />
        <path d="M64 12c5.5 0 8.5-2 11.5-5" />
        <path d="M64 12c5.5 0 8.5 2 11.5 5" opacity="0.6" />
        <path
          d="M75.5 12c3.2-2.7 7.3-2.7 10.5 0-3.2 2.7-7.3 2.7-10.5 0Z"
          fill="currentColor"
          fillOpacity="0.3"
        />
        <circle cx="91.5" cy="12" r="1" fill="currentColor" />
        <path d="M3 12c1.4-2 3-3 4.8-3.4" opacity="0.6" />

        <g transform="translate(200 0) scale(-1 1)">
          <path d="M3 12h61" />
          <path d="M64 12c5.5 0 8.5-2 11.5-5" />
          <path d="M64 12c5.5 0 8.5 2 11.5 5" opacity="0.6" />
          <path
            d="M75.5 12c3.2-2.7 7.3-2.7 10.5 0-3.2 2.7-7.3 2.7-10.5 0Z"
            fill="currentColor"
            fillOpacity="0.3"
          />
          <circle cx="91.5" cy="12" r="1" fill="currentColor" />
          <path d="M3 12c1.4-2 3-3 4.8-3.4" opacity="0.6" />
        </g>
      </g>

      <path
        d="M100 6.2l1.7 4.1 4.1 1.7-4.1 1.7-1.7 4.1-1.7-4.1-4.1-1.7 4.1-1.7 1.7-4.1Z"
        fill="currentColor"
      />
    </svg>
  );
}
