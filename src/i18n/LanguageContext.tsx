import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, TranslationBundle } from './translations';

const STORAGE_KEY = 'crazy_camper_lang';
const SUPPORTED_LANGUAGES: Language[] = ['sv', 'en', 'de', 'nl', 'fr', 'it', 'es'];
const SUPPORTED_SET = new Set<Language>(SUPPORTED_LANGUAGES);

function normalizeLanguage(value: string | null | undefined): Language | null {
  if (!value) return null;
  const twoLetter = value.trim().slice(0, 2).toLowerCase() as Language;
  return SUPPORTED_SET.has(twoLetter) ? twoLetter : null;
}

function readLanguageFromUrl(): Language | null {
  if (typeof window === 'undefined' || !window.location) return null;

  const extractFromParams = (params: URLSearchParams): Language | null => {
    return normalizeLanguage(params.get('lang') ?? params.get('language'));
  };

  // 1) Check window.location.search
  try {
    if (window.location.search) {
      const fromSearch = extractFromParams(new URLSearchParams(window.location.search));
      if (fromSearch) return fromSearch;
    }
  } catch {
    // ignore
  }

  // 2) Check window.location.hash (supports #?lang=de, #/path?lang=de, #lang=de)
  try {
    const hash = window.location.hash;
    if (hash) {
      const queryIndex = hash.indexOf('?');
      const hashParams = queryIndex >= 0 ? hash.slice(queryIndex + 1) : hash.replace(/^#\/?/, '');
      const fromHash = extractFromParams(new URLSearchParams(hashParams));
      if (fromHash) return fromHash;
    }
  } catch {
    // ignore
  }

  // 3) Check full window.location.href
  try {
    const href = window.location.href;
    if (href) {
      const parsed = new URL(href);
      const fromHrefSearch = extractFromParams(parsed.searchParams);
      if (fromHrefSearch) return fromHrefSearch;

      const match = href.match(/[?&#](?:lang|language)=([^&#]+)/i);
      if (match && match[1]) {
        const fromRegex = normalizeLanguage(decodeURIComponent(match[1]));
        if (fromRegex) return fromRegex;
      }
    }
  } catch {
    // ignore
  }

  return null;
}

/**
 * Pure synchronous startup language resolution in exact priority order:
 * a) URL parameter lang or language (search, hash, full href) -> saved to localStorage immediately
 * b) Saved language in localStorage
 * c) Browser language (navigator.languages / navigator.language) matched on first 2 letters
 * d) English ('en') fallback
 */
export function resolveInitialLanguage(): Language {
  // a) URL parameter lang / language
  const urlLang = readLanguageFromUrl();
  if (urlLang) {
    try {
      localStorage.setItem(STORAGE_KEY, urlLang);
    } catch {
      // ignore storage errors
    }
    return urlLang;
  }

  // b) Saved language in localStorage
  if (typeof window !== 'undefined') {
    try {
      const saved = normalizeLanguage(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
  }

  // c) Browser language (navigator.languages / navigator.language)
  if (typeof navigator !== 'undefined') {
    try {
      const candidates: string[] = [];
      if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
        candidates.push(...navigator.languages);
      }
      if (navigator.language) {
        candidates.push(navigator.language);
      }

      for (const candidate of candidates) {
        const matched = normalizeLanguage(candidate);
        if (matched) {
          return matched;
        }
      }
    } catch {
      // ignore
    }
  }

  // d) Fallback to English ('en')
  return 'en';
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => resolveInitialLanguage());

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      if (typeof window !== 'undefined' && window.location && window.history?.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.delete('lang');
        url.searchParams.delete('language');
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
