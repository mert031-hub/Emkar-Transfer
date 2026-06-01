'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { translations, Locale } from '@/lib/translations';

type TranslationValue = typeof translations[Locale];

interface LangContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: TranslationValue;
}

const LangContext = createContext<LangContextType>({
  locale: 'tr',
  setLocale: () => {},
  t: translations.tr,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('tr');
  return (
    <LangContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
