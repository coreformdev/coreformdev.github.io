"use client"

import { useRef } from "react"
import { PixelCanvas, type PixelCanvasHandle } from "@/components/pixel-canvas"
import { useLanguage } from "@/components/language-provider"
import type { Dictionary } from "@/lib/i18n"

const projects = [
  { index: "01", name: "TINT TERRA", tags: ["Vite", "JS", "Web"], href: "/cases/tinterra/" },
  { index: "02", name: "flowdesk", tags: ["React", "TS", "Web"], href: "/cases/flowdesk/" },
  { index: "03", nameKey: "telegramBot", tags: ["Telegram", "Bot"] },
  { index: "04", nameKey: "telegramMiniApp", tags: ["Mini App", "TS"] },
  { index: "05", nameKey: "desktopProgram", tags: ["Program", "Tooling"] },
  { index: "06", nameKey: "automation", tags: ["Automation", "API"] },
] as const satisfies ReadonlyArray<{
  index: string
  name?: string
  nameKey?: keyof Dictionary["projects"]["names"]
  tags: string[]
  href?: string
}>

function ProjectRow({
  index,
  name,
  tags,
  comingSoon,
  openCase,
  href,
}: {
  index: string
  name: string
  tags: string[]
  comingSoon: string
  openCase: string
  href?: string
}) {
  const canvasRef = useRef<PixelCanvasHandle>(null)

  return (
    <div
      className="group relative overflow-hidden border-b border-border transition-colors hover:border-foreground/40"
      onMouseEnter={() => canvasRef.current?.appear()}
      onMouseLeave={() => canvasRef.current?.disappear()}
    >
      {/* Pixel hover effect */}
      <PixelCanvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-4 px-1 py-8 md:grid-cols-[3rem_1fr_auto] md:gap-8">
        <span className="font-mono text-xs text-muted-foreground">{index}</span>

        {/* Name on top, stack below */}
        <div className="flex flex-col gap-3">
          <span className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">
            {name}
          </span>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${openCase}: ${name}`}
            className="flex w-full items-center justify-between gap-3 rounded-full border border-border bg-background/60 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-foreground backdrop-blur-sm transition-colors hover:border-foreground/40 hover:bg-foreground hover:text-background md:w-auto"
          >
            {openCase}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-label={comingSoon}
            className="flex w-full items-center justify-between gap-3 rounded-full border border-border bg-background/60 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground opacity-70 backdrop-blur-sm md:w-auto"
          >
            {comingSoon}
            <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-36">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.projects.label}</p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {projects.length} {t.projects.slots}
          </p>
        </div>

        <h2 className="mt-10 max-w-2xl text-balance text-4xl font-medium leading-[1.1] tracking-tight md:text-6xl">
          {t.projects.heading}
        </h2>

        <div className="mt-16 border-t border-border">
          {projects.map((project) => (
            <ProjectRow
              key={project.index}
              index={project.index}
              name={"name" in project ? project.name : t.projects.names[project.nameKey]}
              tags={project.tags}
              comingSoon={t.projects.comingSoon}
              openCase={t.projects.openCase}
              href={"href" in project ? project.href : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
