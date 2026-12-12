import { createContext, useContext, useMemo, type ReactNode } from 'react';
import {
  getLocaleCode,
  getTranslations,
  type TranslationPack,
} from '../utils/i18n';
import type { AppLanguage } from '../utils/settings';

interface LanguageContextValue {
  lang: AppLanguage;
  localeCode: string;
  t: TranslationPack;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'tr',
  localeCode: 'tr-TR',
  t: getTranslations('tr'),
});

export function LanguageProvider({
  language,
  children,
}: {
  language: AppLanguage;
  children: ReactNode;
}) {
  const value = useMemo<LanguageContextValue>(
    () => ({
      lang: language,
      localeCode: getLocaleCode(language),
      t: getTranslations(language),
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
