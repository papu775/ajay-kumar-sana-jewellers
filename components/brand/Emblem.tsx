import { cn } from "@/lib/utils";

type EmblemProps = {
  className?: string;
  id?: string;
  label?: string;
};

export function Emblem({
  className,
  id = "aksj-emblem",
  label = "AKSJ",
}: EmblemProps) {
  const goldId = `${id}-gold`;
  const darkId = `${id}-dark`;

  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={`${label} লোগো`}
      className={cn("h-14 w-14", className)}
    >
      <defs>
        <linearGradient id={goldId} x1="18" y1="10" x2="104" y2="112">
          <stop offset="0%" stopColor="#97701C" />
          <stop offset="24%" stopColor="#D9B13C" />
          <stop offset="50%" stopColor="#F8E18E" />
          <stop offset="76%" stopColor="#D9B13C" />
          <stop offset="100%" stopColor="#97701C" />
        </linearGradient>
        <radialGradient id={darkId} cx="50%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#6D0B17" />
          <stop offset="100%" stopColor="#260409" />
        </radialGradient>
      </defs>

      <circle cx="60" cy="60" r="57" fill={`url(#${darkId})`} />
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="2.4"
      />
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="0.8"
        opacity="0.75"
      />

      <path
        d="M60 21l2.4 5.5 5.6 2.4-5.6 2.4L60 37l-2.4-5.7-5.6-2.4 5.6-2.4L60 21Z"
        fill={`url(#${goldId})`}
      />
      <path
        d="M27 45c5.5-3.8 12.2-5.6 18.7-5.2"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M93 45c-5.5-3.8-12.2-5.6-18.7-5.2"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.8"
      />

      <text
        x="60"
        y="64"
        textAnchor="middle"
        fill={`url(#${goldId})`}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="27"
        fontWeight="700"
        letterSpacing="1.6"
      >
        AKSJ
      </text>

      <g fill="none" stroke={`url(#${goldId})`} strokeWidth="1.1">
        <path d="M60 76c-4.2 0-7.6 3.4-7.6 7.6 0 4.2 3.4 7.6 7.6 7.6s7.6-3.4 7.6-7.6c0-4.2-3.4-7.6-7.6-7.6Z" />
        <path d="M60 91c-3-2.5-4.7-5.4-4.7-8.2 0-2.6 2.1-4.7 4.7-4.7s4.7 2.1 4.7 4.7c0 2.8-1.7 5.7-4.7 8.2Z" />
        <path d="M52.4 83.6c-2.8-.4-5.4-1.8-7.2-4.1 3.4-1 6.8-.6 9.6 1.2M67.6 83.6c2.8-.4 5.4-1.8 7.2-4.1-3.4-1-6.8-.6-9.6 1.2" />
      </g>

      <circle cx="60" cy="104" r="1.6" fill={`url(#${goldId})`} />
    </svg>
  );
}
