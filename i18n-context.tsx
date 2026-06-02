'use client';

/**
 * EN: Internationalization context for language switching
 * BN: ভাষা পরিবর্তনের জন্য ইন্টারন্যাশনালাইজেশন কনটেক্সট
 */

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Locale, type Dictionary, getDictionary, defaultLocale } from '@/data/dictionary';

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

// EN: Storage key for locale / BN: লোকেলের জন্য স্টোরেজ কী
const LOCALE_STORAGE_KEY = 'samonix-locale';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const [t, setT] = useState<Dictionary>(getDictionary(defaultLocale));

  // EN: Load saved locale on mount / BN: মাউন্টে সেভড লোকেল লোড করুন
  useEffect(() => {
    const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
    if (savedLocale && (savedLocale === 'en' || savedLocale === 'bn')) {
      setLocaleState(savedLocale);
      setT(getDictionary(savedLocale));
    }
  }, []);

  // EN: Update locale and save to storage / BN: লোকেল আপডেট করুন এবং স্টোরেজে সেভ করুন
  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    setT(getDictionary(newLocale));
    localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    // EN: Update HTML lang attribute / BN: HTML lang অ্যাট্রিবিউট আপডেট করুন
    document.documentElement.lang = newLocale;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

// EN: Hook to use i18n context / BN: i18n কনটেক্সট ব্যবহার করার হুক
export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

// EN: Helper to get localized text / BN: লোকালাইজড টেক্সট পেতে হেল্পার
export function useLocalizedText() {
  const { locale } = useI18n();
  
  return <T extends { en: string; bn: string }>(text: T): string => {
    return text[locale];
  };
}
