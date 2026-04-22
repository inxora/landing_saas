import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { getCopy } from '../i18n/saasCopy';
import type { SaasLang } from '../types/lang';

const STORAGE_KEY = 'inxora_saas_lang_v1';

type Ctx = {
  lang: SaasLang;
  setLang: (l: SaasLang) => void;
};

const I18nContext = createContext<Ctx | null>(null);

function readLang(): SaasLang {
  try {
    const v = localStorage.getItem(STORAGE_KEY) as SaasLang | null;
    if (v === 'en' || v === 'es' || v === 'pt') return v;
  } catch {
    /* ignore */
  }
  if (typeof navigator !== 'undefined') {
    const n = navigator.language?.toLowerCase() ?? '';
    if (n.startsWith('en')) return 'en';
    if (n.startsWith('pt')) return 'pt';
  }
  return 'es';
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<SaasLang>(() => readLang());

  const setLang = useCallback((l: SaasLang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (lang === 'en') html.lang = 'en';
    else if (lang === 'pt') html.lang = 'pt-BR';
    else html.lang = 'es';
    const { title, description } = getCopy(lang).doc;
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', description);
  }, [lang]);

  return <I18nContext.Provider value={{ lang, setLang }}>{children}</I18nContext.Provider>;
};

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n debe usarse dentro de I18nProvider');
  return ctx;
}

export function useI18nCopy() {
  const { lang, setLang } = useI18n();
  const copy = getCopy(lang);
  return { lang, setLang, copy };
}
