import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import {
  localizeStoreText,
  translate,
  type Locale,
} from "@/lib/i18n/dictionary";
import type { StoreSettings } from "@/lib/types";
import { formatPhoneDisplay } from "@/lib/utils";

export function TopBar({
  settings,
  locale,
}: {
  settings: StoreSettings;
  locale: Locale;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  return (
    <div className="bg-maroon-950 text-gold-300">
      <div className="container-lux flex h-9 items-center justify-between gap-2 text-[11px] sm:text-xs">
        <div className="flex min-w-0 items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
          <span className="truncate">
            {localizeStoreText(settings.address, locale)}
          </span>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
          <span>{localizeStoreText(settings.openingHours, locale)}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={`tel:+${settings.whatsappNumber}`}
            className="inline-flex items-center gap-1.5 rounded-full px-1.5 py-1 transition hover:text-gold-400"
            aria-label={`${t("topbar.callAria")} ${formatPhoneDisplay(
              settings.whatsappNumber,
            )}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {formatPhoneDisplay(settings.whatsappNumber)}
            </span>
          </a>
          <a
            href={`https://wa.me/${settings.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-gold-500/30 px-2 py-1 font-semibold transition hover:bg-gold-500/10"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">{t("topbar.whatsapp")}</span>
          </a>
          <LanguageSwitcher
            variant="dark"
            showLabel={false}
            className="ml-0.5"
          />
        </div>
      </div>
    </div>
  );
}
