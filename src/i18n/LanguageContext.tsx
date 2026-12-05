import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, TranslationBundle } from './translations';

const STORAGE_KEY = 'crazy_camper_lang';
const SUPPORTED_LANGUAGES: Language[] = ['sv', 'en', 'de', 'nl', 'fr', 'it', 'es'];
const SUPPORTED_SET = new Set<Language>(SUPPORTED_LANGUAGES);

/**
 * Startup language detection in exact priority order:
 * 1) URL parameter ?lang= (e.g. ?lang=de)
 * 2) Saved language in localStorage
 * 3) Browser language (navigator.language / navigator.languages) matched against the 7 supported languages
 * 4) English ('en') as automatic fallback for all other languages
 */
function detectInitialLanguage(): Language {
  // 1) URL-parameter ?lang=
  if (typeof window !== 'undefined' && window.location?.search) {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang')?.toLowerCase();
      if (urlLang && SUPPORTED_SET.has(urlLang as Language)) {
        return urlLang as Language;
      }
    } catch {
      // ignore
    }
  }

  // 2) Saved language in localStorage
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)?.toLowerCase();
      if (saved && SUPPORTED_SET.has(saved as Language)) {
        return saved as Language;
      }
    } catch {
      // ignore storage errors
    }
  }

  // 3) Browser language (navigator.language / navigator.languages) matched against 7 supported languages
  if (typeof navigator !== 'undefined') {
    try {
      const candidates: string[] = [];
      if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
        candidates.push(...navigator.languages);
      } else if (navigator.language) {
        candidates.push(navigator.language);
      }

      for (const candidate of candidates) {
        if (!candidate) continue;
        const code = candidate.split('-')[0].toLowerCase() as Language;
        if (SUPPORTED_SET.has(code)) {
          return code;
        }
      }
    } catch {
      // ignore
    }
  }

  // 4) English (en) as automatic fallback for all other languages
  return 'en';
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => detectInitialLanguage());

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      if (typeof window !== 'undefined' && window.location && window.history?.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // ignore storage errors
    }
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t.pageTitle]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
