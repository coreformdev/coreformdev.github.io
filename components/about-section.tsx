"use client"

import { useLanguage } from "@/components/language-provider"

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-36">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.about.label}</p>

        <div className="mt-12 grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-20">
          <h2 className="text-balance text-3xl font-medium leading-[1.15] tracking-tight md:text-5xl">
            {t.about.heading}
          </h2>

          <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
