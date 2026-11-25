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
    <div className="w-full max-w-full overflow-x-clip border-b border-gold-500/20 bg-[#240307] text-gold-300">
      <div className="container-lux flex h-10 min-w-0 items-center justify-between gap-2 overflow-hidden text-[11px] sm:h-9 sm:text-xs">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
          <span className="min-w-0 truncate whitespace-nowrap tracking-wide">
            {localizeStoreText(settings.address, locale)}
          </span>
        </div>

        <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap md:flex">
          <Clock className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
          <span className="truncate tracking-wide">{localizeStoreText(settings.openingHours, locale)}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1 whitespace-nowrap sm:gap-2">
          <a
            href={`tel:+${settings.whatsappNumber}`}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 font-medium transition hover:text-gold-200 active:scale-95"
            aria-label={`${t("topbar.callAria")} ${formatPhoneDisplay(
              settings.whatsappNumber,
            )}`}
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap tracking-wide sm:inline">
              {formatPhoneDisplay(settings.whatsappNumber)}
            </span>
          </a>
          <a
            href={`https://wa.me/${settings.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-gold-500/35 px-2.5 font-semibold transition hover:bg-gold-500/10 hover:text-gold-200 active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap md:inline">{t("topbar.whatsapp")}</span>
          </a>
          <LanguageSwitcher
            variant="dark"
            showLabel={false}
            className="ml-0.5 max-w-full shrink-0 whitespace-nowrap"
          />
        </div>
      </div>
    </div>
  );
}
