"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Lang } from "@/i18n/lang";
import { LANGS } from "@/i18n/lang";
import { TRANSLATIONS, type TranslationKey } from "@/i18n/translations";

export type I18nContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
};

export const I18nContext = createContext<I18nContextValue | null>(null);

const DEFAULT_LANG: Lang = "ru";

function readStoredLang(): Lang {
  try {
    const saved = window.localStorage.getItem("lang") as Lang | null;
    if (saved && LANGS.some((l) => l.id === saved)) return saved;
    const nav = window.navigator.language?.toLowerCase() ?? "";
    if (nav.startsWith("uz")) return "uz";
    if (nav.startsWith("en")) return "en";
  } catch {
    // ignore
  }
  return DEFAULT_LANG;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Always start with the same value on server and client (avoids hydration mismatch).
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [isLangHydrated, setIsLangHydrated] = useState(false);

  useEffect(() => {
    setLangState(readStoredLang());
    setIsLangHydrated(true);
  }, []);

  // Only persist after we've restored the saved language — otherwise the
  // initial DEFAULT_LANG ("ru") would overwrite uz/en on every refresh.
  useEffect(() => {
    if (!isLangHydrated) return;
    try {
      window.localStorage.setItem("lang", lang);
    } catch {
      // ignore
    }
  }, [lang, isLangHydrated]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const t = useCallback(
    (key: TranslationKey) =>
      TRANSLATIONS[lang][key] ?? TRANSLATIONS.ru[key],
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
    }),
    [lang, setLang, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
