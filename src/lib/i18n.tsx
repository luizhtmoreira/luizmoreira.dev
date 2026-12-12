"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { L, Lang } from "@/content/profile";

const STORAGE_KEY = "lmp.lang";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggle: () => void };

const LangContext = createContext<Ctx>({ lang: "pt", setLang: () => {}, toggle: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  // O idioma só é lido depois da hidratação, para que servidor e cliente
  // concordem no primeiro render (sempre pt-BR).
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "pt" || stored === "en") {
      setLangState(stored);
      return;
    }
    if (!navigator.language.toLowerCase().startsWith("pt")) setLangState("en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const toggle = useCallback(() => setLang(lang === "pt" ? "en" : "pt"), [lang, setLang]);

  return <LangContext.Provider value={{ lang, setLang, toggle }}>{children}</LangContext.Provider>;
}

/** Resolve um texto bilíngue — ou devolve a string, quando o termo não traduz. */
export function useT() {
  const { lang } = useContext(LangContext);
  return useCallback((value: L | string) => (typeof value === "string" ? value : value[lang]), [lang]);
}

export function useLang() {
  return useContext(LangContext);
}
