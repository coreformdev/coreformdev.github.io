"use client"

import { useLanguage } from "@/components/language-provider"

const stack = [
  "TypeScript",
  "React / Next.js",
  "Node / Backend",
  "Telegram Bots",
  "Telegram Mini Apps",
  "Desktop Programs",
  "UI / Motion",
  "Deploy / Domains",
]

export function StackSection() {
  const { t } = useLanguage()

  return (
    <section id="stack" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-36">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.stack.label}</p>

        <div className="mt-12 flex flex-wrap gap-x-3 gap-y-5">
          {stack.map((item, i) => (
            <span key={item} className="flex items-center gap-3">
              <span className="text-2xl font-medium tracking-tight text-foreground md:text-4xl">
                {item}
              </span>
              {i < stack.length - 1 && (
                <span aria-hidden="true" className="text-2xl text-muted-foreground md:text-4xl">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
