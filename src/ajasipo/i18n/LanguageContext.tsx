import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type AjasipoLang = 'en' | 'as';

const STORAGE_KEY = 'ajasipo:lang';

const readInitialLang = (): AjasipoLang => {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'as' || param === 'en') return param;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'as' || saved === 'en') return saved;
  } catch {
    // ignore storage/URL errors
  }
  return 'en';
};

interface LanguageContextValue {
  lang: AjasipoLang;
  setLang: (next: AjasipoLang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AjasipoLang>(readInitialLang);

  const setLang = useCallback((next: AjasipoLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      // Keep URL query param synced without pushing history clutter or dropping pathname
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'as' : 'en');
  }, [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Keep synced if user clicks Back/Forward across ?lang= URLs
  useEffect(() => {
    const onPop = () => {
      try {
        const param = new URLSearchParams(window.location.search).get('lang');
        if (param === 'as' || param === 'en') setLangState(param);
      } catch {
        // ignore
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
};
