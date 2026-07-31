export type Lang = "en" | "ru"

export const translations = {
  en: {
    hero: {
      intro: "I design and build websites, programs, Telegram bots and mini apps",
      introMuted: " — shipped end to end, deployed to a domain, done right.",
      independent: "Independent developer",
      available: "Available for work",
    },
    about: {
      heading: "I build fast, reliable products where engineering and design share the same frame.",
      p1: "I'm coreform. I design and ship websites, desktop programs, Telegram bots and Telegram mini apps — then put them straight on a domain, wired up and production-ready.",
      p2: "The work spans front-end interfaces, back-end tooling and automation. The approach is quiet and precise: clear hierarchy, responsive behaviour, and just enough motion to make things feel alive.",
    },
    projects: {
      slots: "slots",
      heading: "Selected work, landing here soon.",
      comingSoon: "Coming soon",
    },
    contact: {
      heading: "Let's build something.",
      footerRight: "Built end to end",
    },
  },
  ru: {
    hero: {
      intro: "Я проектирую и создаю сайты, программы, Telegram-ботов и мини-приложения",
      introMuted: " — под ключ, с деплоем на домен, как надо.",
      independent: "Независимый разработчик",
      available: "Открыт для заказов",
    },
    about: {
      heading: "Я создаю быстрые и надёжные продукты, где инженерия и дизайн живут в одной системе.",
      p1: "Я — coreform. Проектирую и выпускаю сайты, десктопные программы, Telegram-ботов и мини-приложения — и сразу размещаю их на домене, настроенными и готовыми к продакшену.",
      p2: "Работа охватывает фронтенд-интерфейсы, бэкенд-инструменты и автоматизацию. Подход спокойный и точный: чёткая иерархия, адаптивность и ровно столько анимации, чтобы всё ощущалось живым.",
    },
    projects: {
      slots: "слотов",
      heading: "Избранные работы скоро появятся здесь.",
      comingSoon: "Скоро",
    },
    contact: {
      heading: "Давайте что-нибудь создадим.",
      footerRight: "Сделано под ключ",
    },
  },
} as const

export type Dictionary = (typeof translations)["en"]
