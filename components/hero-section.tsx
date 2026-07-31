"use client"

import dynamic from "next/dynamic"
import { useLanguage } from "@/components/language-provider"

const ASCIIText = dynamic(() => import("@/components/ascii-text"), { ssr: false })

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-between px-6 pt-28 pb-10 md:px-10">
      {/* ASCII name canvas — content is language-independent, so it must never remount on language change */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="pointer-events-auto relative h-[38vh] w-full max-w-5xl sm:h-[46vh]">
          <ASCIIText text="coreform" asciiFontSize={7} textFontSize={190} enableWaves />
        </div>
      </div>

      {/* Top meta row */}
      <div className="fade-up relative flex items-start justify-between font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span>{t.hero.independent}</span>
        <span className="hidden sm:block">{t.hero.established}</span>
        <span>{t.hero.available}</span>
      </div>

      {/* Bottom intro */}
      <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="fade-up max-w-xl" style={{ animationDelay: "0.1s" }}>
          <p className="text-pretty text-lg leading-relaxed text-foreground md:text-xl">
            {t.hero.intro}
            <span className="text-muted-foreground">{t.hero.introMuted}</span>
          </p>
        </div>
        <div
          className="fade-up flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
          style={{ animationDelay: "0.2s" }}
        >
          <span>{t.hero.scroll}</span>
          <span className="cursor-blink">↓</span>
        </div>
      </div>
    </section>
  )
}
