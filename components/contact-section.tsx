"use client"

import { useLanguage } from "@/components/language-provider"

const channels = [
  { label: "Telegram", value: "@coreformdev", href: "https://t.me/coreformdev", external: true },
  { label: "Email", value: "coreformdev@proton.me", href: "mailto:coreformdev@proton.me", external: false },
  { label: "GitHub", value: "coreformdev", href: "https://github.com/coreformdev", external: true },
]

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-36">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.contact.label}</p>

        <h2 className="mt-12 max-w-3xl text-balance text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
          {t.contact.heading}
        </h2>

        <div className="mt-16 flex flex-col divide-y divide-border border-y border-border">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between py-6 transition-colors hover:text-foreground"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {channel.label}
              </span>
              <span className="flex items-center gap-4 text-lg tracking-tight text-foreground md:text-2xl">
                {channel.value}
                <span
                  aria-hidden="true"
                  className="text-muted-foreground transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>{t.contact.footerLeft}</span>
          <span>{t.contact.footerRight}</span>
        </div>
      </div>
    </section>
  )
}
