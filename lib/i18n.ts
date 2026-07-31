export type Lang = "en" | "ru"

export const LANGS: readonly Lang[] = ["en", "ru"] as const

export const DEFAULT_LANG: Lang = "en"

/** localStorage key holding the visitor's explicit language choice. */
export const LANG_STORAGE_KEY = "coreform-lang"

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value)
}

/** Map any BCP-47 tag (e.g. "ru-RU", "en-GB") onto a supported language. */
export function normalizeLang(tag: string | null | undefined): Lang | null {
  if (!tag) return null
  const base = tag.toLowerCase().split("-")[0]
  return isLang(base) ? base : null
}

/** Pick the best supported language from an ordered list of browser preferences. */
export function detectLang(candidates: readonly string[]): Lang | null {
  for (const tag of candidates) {
    const lang = normalizeLang(tag)
    if (lang) return lang
  }
  return null
}

/** Human-readable label shown in the language switcher. */
export const langLabels: Record<Lang, string> = {
  en: "EN",
  ru: "RU",
}

export const translations = {
  en: {
    nav: {
      about: "About",
      work: "Work",
      stack: "Stack",
      contact: "Contact",
      switchLanguage: "Switch language",
    },
    hero: {
      intro: "I design and build websites, programs, Telegram bots and mini apps",
      introMuted: " — shipped end to end, deployed to a domain, done right.",
      independent: "Independent developer",
      available: "Available for work",
      established: "Est. 2024",
      scroll: "Scroll",
    },
    about: {
      label: "About",
      heading: "I build fast, reliable products where engineering and design share the same frame.",
      p1: "I'm coreform. I design and ship websites, desktop programs, Telegram bots and Telegram mini apps — then put them straight on a domain, wired up and production-ready.",
      p2: "The work spans front-end interfaces, back-end tooling and automation. The approach is quiet and precise: clear hierarchy, responsive behaviour, and just enough motion to make things feel alive.",
    },
    projects: {
      label: "Work",
      slots: "slots",
      heading: "Selected work.",
      comingSoon: "Coming soon",
      openCase: "Open site",
      names: {
        website: "Website",
        webApp: "Web app",
        telegramBot: "Telegram bot",
        telegramMiniApp: "Telegram mini app",
        desktopProgram: "Desktop program",
        automation: "Automation",
      },
    },
    stack: {
      label: "Stack",
    },
    contact: {
      label: "Contact",
      heading: "Let's build something.",
      footerLeft: "© 2026 coreform",
      footerRight: "Built end to end",
    },
  },
  ru: {
    nav: {
      about: "О себе",
      work: "Работы",
      stack: "Стек",
      contact: "Контакты",
      switchLanguage: "Сменить язык",
    },
    hero: {
      intro: "Я проектирую и создаю сайты, программы, Telegram-ботов и мини-приложения",
      introMuted: " — под ключ, с деплоем на домен, как надо.",
      independent: "Независимый разработчик",
      available: "Открыт для заказов",
      established: "С 2024",
      scroll: "Листай",
    },
    about: {
      label: "О себе",
      heading: "Я создаю быстрые и надёжные продукты, где инженерия и дизайн живут в одной системе.",
      p1: "Я — coreform. Проектирую и выпускаю сайты, десктопные программы, Telegram-ботов и мини-приложения — и сразу размещаю их на домене, настроенными и готовыми к продакшену.",
      p2: "Работа охватывает фронтенд-интерфейсы, бэкенд-инструменты и автоматизацию. Подход спокойный и точный: чёткая иерархия, адаптивность и ровно столько анимации, чтобы всё ощущалось живым.",
    },
    projects: {
      label: "Работы",
      slots: "слотов",
      heading: "Избранные работы.",
      comingSoon: "Скоро",
      openCase: "Открыть сайт",
      names: {
        website: "Сайт",
        webApp: "Веб-приложение",
        telegramBot: "Telegram-бот",
        telegramMiniApp: "Telegram mini app",
        desktopProgram: "Десктопная программа",
        automation: "Автоматизация",
      },
    },
    stack: {
      label: "Стек",
    },
    contact: {
      label: "Контакты",
      heading: "Давайте что-нибудь создадим.",
      footerLeft: "© 2026 coreform",
      footerRight: "Сделано под ключ",
    },
  },
} as const

/**
 * Widen the `as const` literal types (e.g. "About") to their base types
 * (string) so every language's dictionary conforms to the same shape.
 * Without this, `Dictionary` would be pinned to the English string literals
 * and the Russian branch wouldn't be assignable.
 */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { -readonly [K in keyof T]: Widen<T[K]> }

export type Dictionary = Widen<(typeof translations)["en"]>
