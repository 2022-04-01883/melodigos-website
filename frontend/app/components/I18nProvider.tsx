"use client";

import { NextIntlClientProvider } from "next-intl";
import { createContext, useContext, useEffect, useState } from "react";
import englishMessages from "../../messages/en.json";
import swahiliMessages from "../../messages/sw.json";

export type Locale = "en" | "sw";

const LocaleContext = createContext<(locale: Locale) => void>(() => {});

export function useSetLocale() {
  return useContext(LocaleContext);
}

export default function I18nProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("melodigos-locale");
    if (savedLocale === "en" || savedLocale === "sw") setLocale(savedLocale);
  }, []);

  function changeLocale(nextLocale: Locale) {
    window.localStorage.setItem("melodigos-locale", nextLocale);
    document.documentElement.lang = nextLocale;
    setLocale(nextLocale);
  }

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={changeLocale}>
      <NextIntlClientProvider
        locale={locale}
        messages={locale === "en" ? englishMessages : swahiliMessages}
      >
        {children}
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  );
}
