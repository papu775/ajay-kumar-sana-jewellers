import { cn } from "@/lib/utils";

type LaurelProps = {
  className?: string;
};

const LEAVES = [
  { x: 24, y: 54, rotate: -52 },
  { x: 19, y: 46, rotate: -34 },
  { x: 16, y: 37, rotate: -16 },
  { x: 17, y: 28, rotate: 4 },
  { x: 21, y: 20, rotate: 24 },
  { x: 28, y: 13, rotate: 44 },
];

function Branch({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <g transform={mirrored ? "translate(72 0) scale(-1 1)" : undefined}>
      <path d="M36 65C22 61 13 49 13 35c0-9 3-17 9-23" />
      {LEAVES.map((leaf) => (
        <g
          key={`${leaf.x}-${leaf.y}`}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate})`}
        >
          <path
            d="M0 0c4.2-3.2 8.8-3.2 12.4 0-3.6 3.4-8.2 3.4-12.4 0Z"
            fill="currentColor"
            fillOpacity="0.16"
          />
        </g>
      ))}
      <path d="M36 61.5v-4" opacity="0.7" />
    </g>
  );
}

/**
 * A pair of gold laurel branches framing the trust-stat icons.
 */
export function Laurel({ className }: LaurelProps) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={cn("h-16 w-16", className)}
    >
      <g
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.9"
      >
        <Branch />
        <Branch mirrored />
      </g>
    </svg>
  );
}
