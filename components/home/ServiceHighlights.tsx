import {
  CalendarCheck,
  CreditCard,
  RefreshCw,
  Scissors,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { SERVICE_HIGHLIGHTS } from "@/lib/constants";
import { translate, type Locale } from "@/lib/i18n/dictionary";

const ICONS = {
  refresh: RefreshCw,
  scissors: Scissors,
  calendar: CalendarCheck,
  card: CreditCard,
} as const;

export function ServiceHighlights({ locale }: { locale: Locale }) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <section className="bg-cream-motif py-12 sm:py-14">
      <div className="container-lux">
        <SectionHeading
          title={t("services.title")}
          subtitle={t("services.subtitle")}
        />

        <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_HIGHLIGHTS.map((service) => {
            const Icon = ICONS[service.icon];

            return (
              <div
                key={service.titleKey}
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-gold-500/30 bg-gradient-to-b from-white to-cream-50 p-4 shadow-[0_14px_34px_-30px_rgba(38,4,9,0.55)] transition duration-300 hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-lux"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-500/40 bg-cream-100/80 text-gold-700 transition group-hover:bg-maroon-800 group-hover:text-gold-300">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="break-words font-display text-sm font-bold text-maroon-900 sm:text-base">
                    {t(service.titleKey)}
                  </h3>
                  <p className="mt-1 break-words text-xs leading-5 text-ink-soft sm:text-[13px]">
                    {t(service.descriptionKey)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
