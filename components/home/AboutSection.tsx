import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  MapPin,
  Store,
  Users,
} from "lucide-react";

import { SectionHeading } from "@/components/brand/SectionHeading";
import { translate, type Locale } from "@/lib/i18n/dictionary";
import type { StoreSettings } from "@/lib/types";

const TRUST_BADGES = [
  {
    titleKey: "aboutSection.badges.purity.title",
    descriptionKey: "aboutSection.badges.purity.description",
    icon: BadgeCheck,
  },
  {
    titleKey: "aboutSection.badges.craft.title",
    descriptionKey: "aboutSection.badges.craft.description",
    icon: Award,
  },
  {
    titleKey: "aboutSection.badges.service.title",
    descriptionKey: "aboutSection.badges.service.description",
    icon: Users,
  },
  {
    titleKey: "aboutSection.badges.local.title",
    descriptionKey: "aboutSection.badges.local.description",
    icon: Store,
  },
] as const;

export function AboutSection({
  settings,
  locale,
}: {
  settings: StoreSettings;
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <section className="bg-cream-50 py-12 sm:py-16">
      <div className="container-lux grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-500/35 shadow-lux">
            <Image
              src="/images/storefront.webp"
              alt={t("aboutSection.imageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/35 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-4 -right-2 rounded-2xl border border-gold-500/35 bg-maroon-950 px-4 py-3 text-center shadow-xl sm:-right-4">
            <p className="font-display text-2xl font-bold text-gold-300">
              {t("aboutSection.years")}
            </p>
            <p className="text-[10px] font-medium tracking-wide text-cream-200/75">
              {t("aboutSection.yearsLabel")}
            </p>
          </div>

          <div className="absolute -left-2 -top-3 hidden items-center gap-1.5 rounded-full border border-gold-500/35 bg-cream-50 px-3 py-1.5 text-[11px] font-semibold text-maroon-900 shadow-md sm:flex">
            <MapPin className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {t("aboutSection.location")}
          </div>
        </div>

        <div className="min-w-0">
          <SectionHeading
            title={t("aboutSection.title")}
            align="left"
            className="mb-5"
          />

          <div className="space-y-3 text-sm leading-7 text-ink-soft sm:text-[15px]">
            <p>
              <span className="font-semibold text-maroon-900">
                {settings.storeName}
              </span>{" "}
              — {t("aboutSection.p1")}
            </p>
            <p>{t("aboutSection.p2")}</p>
          </div>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {TRUST_BADGES.map((badge) => {
              const Icon = badge.icon;

              return (
                <div
                  key={badge.titleKey}
                  className="flex min-w-0 items-start gap-2.5 rounded-xl border border-gold-500/20 bg-cream-100/60 p-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/30 bg-cream-50 text-gold-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="break-words text-xs font-bold text-maroon-900">
                      {t(badge.titleKey)}
                    </p>
                    <p className="mt-0.5 break-words text-[11px] leading-5 text-ink-soft">
                      {t(badge.descriptionKey)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link href="/about" className="btn-maroon mt-6">
            {t("aboutSection.learnMore")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
