import {
  CreditCard,
  Gem,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { TRUST_ITEMS } from "@/lib/constants";
import { translate, type Locale } from "@/lib/i18n/dictionary";

const ICONS = {
  shield: ShieldCheck,
  gem: Gem,
  refresh: RefreshCw,
  card: CreditCard,
  truck: Truck,
} as const;

export function TrustStrip({ locale }: { locale: Locale }) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <section
      aria-label={t("trust.aria")}
      className="border-y border-gold-500/25 bg-[#1b0101] text-cream-100"
    >
      <div className="container-lux grid grid-cols-2 divide-x divide-gold-500/10 sm:grid-cols-3 lg:grid-cols-5">
        {TRUST_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];

          return (
            <div
              key={item.titleKey}
              className="flex items-center gap-2.5 px-3 py-3.5 last:col-span-2 sm:last:col-span-1 lg:px-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/25 bg-gold-500/8 text-gold-400">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold leading-4 text-cream-100 sm:text-xs">
                  {t(item.titleKey)}
                </p>
                <p className="text-[10px] leading-4 text-cream-200/55 sm:text-[11px]">
                  {t(item.subtitleKey)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
