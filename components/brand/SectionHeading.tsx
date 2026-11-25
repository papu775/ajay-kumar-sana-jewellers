import { GoldOrnament } from "@/components/brand/GoldOrnament";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
  id?: string;
};

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  light = false,
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-8 sm:mb-10",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      <div
        className={cn(
          "mb-3 flex items-center",
          align === "center" ? "justify-center" : "justify-start",
        )}
      >
        <GoldOrnament
          className={cn(
            "h-5 w-40 sm:w-48",
            light ? "text-gold-400" : "text-gold-600",
          )}
        />
      </div>

      <h2
        id={id}
        className={cn(
          "break-words font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2.15rem]",
          light ? "text-gold-300" : "text-maroon-900",
        )}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={cn(
            "mx-auto mt-2 max-w-2xl break-words text-sm leading-7 sm:text-base",
            align === "left" && "mx-0",
            light ? "text-cream-200/80" : "text-ink-soft",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
