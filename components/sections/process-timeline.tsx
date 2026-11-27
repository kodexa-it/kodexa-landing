"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Cuatro etapas sobre una línea que se completa con el scroll (horizontal en desktop,
 * vertical en mobile). No intercepta el scroll: sólo lee la posición de la sección.
 * Con prefers-reduced-motion la línea aparece completa.
 */
export function ProcessTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1)
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 cuando el bloque entra por abajo del 85% del viewport, 1 cuando su final pasa el 55%.
      const start = vh * 0.85
      const end = vh * 0.55
      const total = r.height + (start - end)
      setP(Math.min(1, Math.max(0, (start - r.top) / total)))
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", queue, { passive: true })
    window.addEventListener("resize", queue)
    return () => {
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <ol ref={ref} className="relative mt-16 grid gap-12 pl-10 md:grid-cols-4 md:gap-8 md:pl-0 md:pt-0">
      {/* riel */}
      <div aria-hidden="true" className="absolute bottom-2 left-[0.4rem] top-2 w-px bg-line md:bottom-auto md:left-0 md:right-0 md:top-[0.45rem] md:h-px md:w-auto" />
      <div aria-hidden="true" className="absolute bottom-2 left-[0.4rem] top-2 w-px origin-top bg-brand md:hidden" style={{ transform: `scaleY(${p})` }} />
      <div aria-hidden="true" className="absolute left-0 right-0 top-[0.45rem] hidden h-px origin-left bg-brand md:block" style={{ transform: `scaleX(${p})` }} />
      {steps.map((s, i) => {
        const on = p >= (i + 0.15) / steps.length || p === 1
        return (
          <li key={s.title} className="relative md:pr-4">
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-10 top-0 z-10 grid h-[0.95rem] w-[0.95rem] place-items-center rounded-full border transition-all duration-500 md:relative md:left-0",
                on ? "border-brand bg-brand shadow-[0_0_0_6px_rgb(49_95_232/0.14)]" : "border-ink/20 bg-paper",
              )}
            />
            <div className={cn("transition-all duration-700 ease-out motion-reduce:transition-none", on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-40")}>
              <p className="mt-0 font-mono text-xs tracking-[0.16em] text-brand-ink md:mt-7">0{i + 1}</p>
              <h3 className="t-h3 mt-3">{s.title}</h3>
              <p className="mt-3 max-w-xs text-[0.97rem] text-ink-soft">{s.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
