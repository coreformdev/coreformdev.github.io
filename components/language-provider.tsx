"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { translations, type Dictionary, type Lang } from "@/lib/i18n"

type LanguageContextValue = {
  lang: Lang
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  t: translations.en,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Start on "en" so SSR and first client render match, then auto-adapt.
  const [lang, setLang] = useState<Lang>("en")

  useEffect(() => {
    const candidates = [navigator.language, ...(navigator.languages ?? [])].filter(
      Boolean,
    ) as string[]
    const prefersRussian = candidates.some((l) => l.toLowerCase().startsWith("ru"))
    if (prefersRussian) setLang("ru")
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
