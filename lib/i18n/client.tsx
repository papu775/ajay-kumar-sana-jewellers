"use client";

import { createContext, useContext, useMemo } from "react";

import {
  DEFAULT_LOCALE,
  createTranslator,
  type Locale,
  type Translator,
} from "@/lib/i18n/dictionary";

type LocaleContextValue = {
  locale: Locale;
  t: Translator;
};

const defaultTranslator = createTranslator(DEFAULT_LOCALE);

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  t: defaultTranslator,
});

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const value = useMemo<LocaleContextValue>(
    () => ({ locale, t: createTranslator(locale) }),
    [locale],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}

export function useT(): Translator {
  return useContext(LocaleContext).t;
}
