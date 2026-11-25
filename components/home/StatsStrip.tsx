import { Crown, Gem, Sparkles, Users } from "lucide-react";

import { Laurel } from "@/components/brand/Laurel";
import { TRUST_STATS } from "@/lib/constants";
import { translate, type Locale } from "@/lib/i18n/dictionary";

const ICONS = {
  gem: Gem,
  crown: Crown,
  sparkles: Sparkles,
  users: Users,
} as const;

export function StatsStrip({ locale }: { locale: Locale }) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <section className="relative w-full max-w-full overflow-hidden border-y border-gold-500/35 bg-maroon-motif py-9 text-cream-50 sm:py-11">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-300/80 to-transparent" />

      <div className="container-lux grid min-w-0 grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-4 lg:grid-cols-4">
        {TRUST_STATS.map((stat) => {
          const Icon = ICONS[stat.icon];

          return (
            <div
              key={stat.labelKey}
              className="flex min-w-0 flex-col items-center text-center"
            >
              <span className="relative mb-1 flex h-16 w-16 items-center justify-center">
                <Laurel className="absolute inset-0 h-full w-full text-gold-500/55" />
                <Icon
                  className="h-6 w-6 text-gold-300"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <p className="font-display text-xl font-bold tracking-wide text-gold-300 sm:text-2xl">
                {t(stat.valueKey)}
              </p>
              <p className="mt-1 break-words text-[11px] font-medium tracking-wide text-cream-200/75 sm:text-xs">
                {t(stat.labelKey)}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
