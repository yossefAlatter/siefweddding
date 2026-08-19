'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { getDictionary, locales, type Locale, type TranslationKey } from '@/lib/i18n';

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: TranslationKey) => string;
  rtl: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return path;
  }, obj) as string;
}

export function I18nProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    if (typeof window !== 'undefined') {
      localStorage.setItem('wedding-locale', l);
      const url = new URL(window.location.href);
      const segments = url.pathname.split('/');
      if (locales.includes(segments[1] as Locale)) {
        segments[1] = l;
      }
      url.pathname = segments.join('/');
      window.history.pushState({}, '', url.toString());
      document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = l;
    }
  }, []);

  const dict = getDictionary(locale);

  const t = useCallback(
    (key: TranslationKey): string => {
      return getNestedValue(dict as Record<string, unknown>, key);
    },
    [dict]
  );

  const rtl = locale === 'ar';

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, rtl }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useTranslation must be used within I18nProvider');
  return ctx;
}
