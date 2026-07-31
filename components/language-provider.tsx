"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  detectLang,
  isLang,
  translations,
  type Dictionary,
  type Lang,
} from "@/lib/i18n"

type LanguageContextValue = {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  t: translations[DEFAULT_LANG],
  setLang: () => {},
  toggleLang: () => {},
})

/** Read a previously stored explicit choice, tolerating disabled storage. */
function readStoredLang(): Lang | null {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    return isLang(stored) ? stored : null
  } catch {
    return null
  }
}

/** Persist an explicit choice, tolerating unavailable storage (private mode). */
function persistLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // Storage may be blocked — the in-memory choice still applies for the session.
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Start on the default so SSR and the first client render match, then adapt.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG)

  // Resolve the initial language once, after mount: an explicit stored choice
  // wins; otherwise fall back to the browser's preferences.
  useEffect(() => {
    const stored = readStoredLang()
    if (stored) {
      setLangState(stored)
      return
    }
    const browserCandidates = [navigator.language, ...(navigator.languages ?? [])].filter(
      Boolean,
    ) as string[]
    const detected = detectLang(browserCandidates)
    if (detected) setLangState(detected)
  }, [])

  // Keep the document lang attribute in sync for accessibility and SEO.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    persistLang(next)
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((current) => {
      const next: Lang = current === "en" ? "ru" : "en"
      persistLang(next)
      return next
    })
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: translations[lang], setLang, toggleLang }),
    [lang, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
