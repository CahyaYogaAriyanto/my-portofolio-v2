import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'en' | 'id';

import en from '../locales/en.json';
import id from '../locales/id.json';

export const translations = { en, id };
export type Translations = typeof en;

// ── Context ─────────────────────────────────────────────────────────────────
interface LanguageContextValue {
  lang: Language;
  t: Translations;
  toggleLang: () => void;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'id' : 'en'));

  const value: LanguageContextValue = {
    lang,
    t: translations[lang],
    toggleLang,
    setLanguage: setLang,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

// ── Hook ────────────────────────────────────────────────────────────────────
export const useTranslation = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useTranslation must be used inside <LanguageProvider>');
  return ctx;
};

// Backwards-compatible alias for existing integrations.
export const useLang = useTranslation;
