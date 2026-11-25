import { Crown, Gem, Sparkles, Users } from "lucide-react";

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
    <section className="relative w-full max-w-full overflow-hidden border-y border-gold-500/30 bg-maroon-motif py-9 text-cream-50 sm:py-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />

      <div className="container-lux grid min-w-0 grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 lg:grid-cols-4">
        {TRUST_STATS.map((stat) => {
          const Icon = ICONS[stat.icon];

          return (
            <div
              key={stat.labelKey}
              className="flex min-w-0 flex-col items-center text-center"
            >
              <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/8 text-gold-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-display text-xl font-bold text-gold-300 sm:text-2xl">
                {t(stat.valueKey)}
              </p>
              <p className="mt-1 break-words text-[11px] font-medium tracking-wide text-cream-200/70 sm:text-xs">
                {t(stat.labelKey)}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
