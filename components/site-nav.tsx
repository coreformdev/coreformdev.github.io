"use client"

import { useLanguage } from "@/components/language-provider"
import { LANGS, langLabels, type Lang } from "@/lib/i18n"

export function SiteNav() {
  const { lang, t, setLang, toggleLang } = useLanguage()

  const links = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.work, href: "#projects" },
    { label: t.nav.stack, href: "#stack" },
    { label: t.nav.contact, href: "#contact" },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="font-mono text-sm tracking-tight text-foreground">
          coreform
        </a>

        <ul className="hidden items-center gap-8 font-mono text-xs uppercase tracking-[0.15em] md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground md:hidden"
          >
            {t.nav.contact}
          </a>

          <LanguageSwitcher
            lang={lang}
            switchLabel={t.nav.switchLanguage}
            onSelect={setLang}
            onToggle={toggleLang}
          />
        </div>
      </nav>
    </header>
  )
}

function LanguageSwitcher({
  lang,
  switchLabel,
  onSelect,
  onToggle,
}: {
  lang: Lang
  switchLabel: string
  onSelect: (lang: Lang) => void
  onToggle: () => void
}) {
  return (
    <div
      role="group"
      aria-label={switchLabel}
      className="flex items-center rounded-full border border-border/70 p-0.5 font-mono text-[11px] uppercase tracking-[0.15em]"
    >
      {LANGS.map((code) => {
        const active = code === lang
        return (
          <button
            key={code}
            type="button"
            onClick={() => (active ? onToggle() : onSelect(code))}
            aria-pressed={active}
            aria-label={langLabels[code]}
            className={
              "rounded-full px-2.5 py-1 transition-colors " +
              (active
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground")
            }
          >
            {langLabels[code]}
          </button>
        )
      })}
    </div>
  )
}
