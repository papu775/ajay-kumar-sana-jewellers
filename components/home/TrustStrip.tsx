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
      className="relative w-full max-w-full overflow-x-clip border-y border-gold-500/30 bg-[#1d0206] text-cream-100"
    >
      <div className="container-lux grid min-w-0 grid-cols-2 divide-x divide-gold-500/15 sm:grid-cols-3 lg:grid-cols-5">
        {TRUST_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];

          return (
            <div
              key={item.titleKey}
              className="flex min-w-0 items-center gap-2.5 px-2.5 py-4 last:col-span-2 sm:gap-3 sm:px-3 sm:last:col-span-1 lg:px-5"
            >
              <Icon
                className="h-5 w-5 shrink-0 text-gold-400 sm:h-6 sm:w-6"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="break-words text-[11px] font-semibold leading-4 text-cream-50 sm:text-xs">
                  {t(item.titleKey)}
                </p>
                <p className="break-words text-[10px] leading-4 text-cream-200/60 sm:text-[11px]">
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
