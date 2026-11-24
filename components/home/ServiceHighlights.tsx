import {
  CalendarCheck,
  CreditCard,
  RefreshCw,
  Scissors,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { SERVICE_HIGHLIGHTS } from "@/lib/constants";

const ICONS = {
  refresh: RefreshCw,
  scissors: Scissors,
  calendar: CalendarCheck,
  card: CreditCard,
} as const;

export function ServiceHighlights() {
  return (
    <section className="bg-cream-motif py-12 sm:py-14">
      <div className="container-lux">
        <SectionHeading
          title="আমাদের বিশেষ সুবিধা"
          subtitle="গয়না কেনার অভিজ্ঞতাকে সহজ, স্বচ্ছ ও আনন্দদায়ক করতে আমরা আছি আপনার পাশে।"
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_HIGHLIGHTS.map((service) => {
            const Icon = ICONS[service.icon];

            return (
              <div
                key={service.title}
                className="group flex items-start gap-3 rounded-2xl border border-gold-500/20 bg-cream-50 p-4 shadow-[0_14px_34px_-30px_rgba(74,4,4,0.5)] transition duration-300 hover:-translate-y-0.5 hover:border-gold-500/45 hover:shadow-lux"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/30 bg-cream-100 text-gold-700 transition group-hover:bg-maroon-900 group-hover:text-gold-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-maroon-900 sm:text-base">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-ink-soft sm:text-[13px]">
                    {service.description}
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
