"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Mapa del ecosistema Kodexa. Kodexa es el núcleo de desarrollo e integración;
 * alrededor, seis piezas. Las líneas sólidas son conexiones que existen hoy
 * (Nexo → Nodo, sitio → Nexo); las punteadas se desarrollan según cada proyecto.
 * Nada sugiere integraciones técnicas que no existen.
 */

export type EcoKey = "nodo" | "nexo" | "web" | "integraciones" | "automatizacion" | "infraestructura"
type Kind = "available" | "project"

const POS: Record<EcoKey, [number, number]> = {
  infraestructura: [22, 20],
  nodo: [78, 20],
  nexo: [91, 58],
  automatizacion: [68, 88],
  web: [32, 88],
  integraciones: [9, 58],
}
const LINKS: [EcoKey, EcoKey, Kind][] = [
  ["nexo", "nodo", "available"],
  ["web", "nexo", "available"],
  ["web", "integraciones", "project"],
  ["integraciones", "nodo", "project"],
  ["automatizacion", "nexo", "project"],
  ["automatizacion", "integraciones", "project"],
  ["infraestructura", "web", "project"],
]
const ORDER: EcoKey[] = ["nodo", "nexo", "automatizacion", "web", "integraciones", "infraestructura"]

const W = 1000
const H = 620
const pt = (k: EcoKey) => [(POS[k][0] / 100) * W, (POS[k][1] / 100) * H] as const
const C = [W / 2, H / 2] as const

function curve(a: readonly [number, number], b: readonly [number, number], bend = 0.22) {
  const mx = (a[0] + b[0]) / 2
  const my = (a[1] + b[1]) / 2
  const dx = mx - C[0]
  const dy = my - C[1]
  const len = Math.hypot(dx, dy) || 1
  const push = Math.hypot(b[0] - a[0], b[1] - a[1]) * bend
  return `M${a[0]} ${a[1]} Q ${mx + (dx / len) * push} ${my + (dy / len) * push} ${b[0]} ${b[1]}`
}

type Labels = {
  core: string
  hint: string
  legendAvailable: string
  legendProject: string
  connectsWith: string
  nodes: Record<EcoKey, { name: string; text: string }>
}

export function EcosystemMap({ labels }: { labels: Labels }) {
  const [active, setActive] = useState<EcoKey>("nodo")
  const related = LINKS.filter(([a, b]) => a === active || b === active).map(([a, b, kind]) => ({ key: a === active ? b : a, kind }))
  const isRelated = (k: EcoKey) => k === active || related.some((r) => r.key === k)

  return (
    <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-center lg:gap-14">
      <div className="relative">
        <div className="relative aspect-[1000/620] w-full">
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <radialGradient id="eco-core" cx="40%" cy="35%" r="70%">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.3" stopColor="#a9bdf8" />
                <stop offset="0.7" stopColor="#315fe8" />
                <stop offset="1" stopColor="#1d3aa6" />
              </radialGradient>
              <radialGradient id="eco-glow">
                <stop offset="0" stopColor="#315fe8" stopOpacity="0.5" />
                <stop offset="1" stopColor="#315fe8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={C[0]} cy={C[1]} r="230" fill="url(#eco-glow)" opacity="0.5" />
            <ellipse cx={C[0]} cy={C[1]} rx="420" ry="250" fill="none" stroke="#ffffff" strokeOpacity="0.06" />
            <ellipse cx={C[0]} cy={C[1]} rx="300" ry="180" fill="none" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="2 8" />

            {/* núcleo → piezas */}
            {ORDER.map((k) => {
              const on = k === active
              return (
                <path
                  key={`c-${k}`}
                  d={curve(C, pt(k), 0.12)}
                  fill="none"
                  stroke="#6485f2"
                  strokeWidth={on ? 2 : 1.2}
                  strokeOpacity={on ? 0.95 : 0.28}
                  strokeDasharray="6 8"
                  className="eco-flow transition-[stroke-opacity,stroke-width] duration-500"
                />
              )
            })}

            {/* piezas entre sí */}
            {LINKS.map(([a, b, kind]) => {
              const on = a === active || b === active
              return (
                <path
                  key={`${a}-${b}`}
                  d={curve(pt(a), pt(b), 0.18)}
                  fill="none"
                  stroke={kind === "available" ? "#315fe8" : "#ffffff"}
                  strokeWidth={on ? 2.2 : 1.2}
                  strokeOpacity={on ? (kind === "available" ? 1 : 0.6) : kind === "available" ? 0.45 : 0.12}
                  strokeDasharray={kind === "available" ? undefined : "3 7"}
                  className="transition-[stroke-opacity,stroke-width] duration-500"
                />
              )
            })}

            <circle cx={C[0]} cy={C[1]} r="64" fill="url(#eco-core)" />
            <circle cx={C[0]} cy={C[1]} r="64" fill="none" stroke="#ffffff" strokeOpacity="0.5" />
            <circle cx={C[0]} cy={C[1]} r="88" fill="none" stroke="#6485f2" strokeOpacity="0.35" className="eco-pulse" />
            <svg x={C[0] - 22} y={C[1] - 24} width="44" height="48" viewBox="150 122 215 240" fill="#ffffff" stroke="#ffffff" strokeWidth="22" strokeLinejoin="round">
              <path d="M171 146h66v96l-68 100h-2c-6 0-1-6-1-10Z" />
              <path d="M252 238 334 148h12v90Z" />
              <path d="M254 258 342 316v26h-88Z" />
            </svg>
          </svg>

          <p className="pointer-events-none absolute left-1/2 top-[calc(50%+4.6rem)] hidden -translate-x-1/2 whitespace-nowrap sm:block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/55 sm:top-[calc(50%+5.4rem)] sm:text-[0.68rem]">
            Kodexa · {labels.core}
          </p>

          {ORDER.map((k) => {
            const on = k === active
            return (
              <button
                key={k}
                type="button"
                onClick={() => setActive(k)}
                onMouseEnter={() => setActive(k)}
                onFocus={() => setActive(k)}
                aria-pressed={on}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[0.7rem] font-medium backdrop-blur-md transition-all duration-300 sm:px-4 sm:py-2 sm:text-sm",
                  on
                    ? "border-brand bg-brand text-white shadow-[0_0_0_6px_rgb(49_95_232/0.18),0_14px_30px_-10px_rgb(49_95_232/0.8)]"
                    : isRelated(k)
                      ? "border-white/30 bg-white/12 text-white"
                      : "border-white/12 bg-white/[0.06] text-white/70 hover:border-white/30 hover:text-white",
                )}
                style={{ left: `${POS[k][0]}%`, top: `${POS[k][1]}%` }}
              >
                {labels.nodes[k].name}
              </button>
            )
          })}
        </div>
        <p className="mt-6 text-center font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/40 lg:hidden">{labels.hint}</p>
      </div>

      <div aria-live="polite" className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl md:p-8">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-brand-soft">0{ORDER.indexOf(active) + 1} / 06</p>
        <h3 className="t-h3 mt-4 text-white">{labels.nodes[active].name}</h3>
        <p className="mt-3 text-white/65">{labels.nodes[active].text}</p>

        <p className="mt-8 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/40">{labels.connectsWith}</p>
        <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
          {related.map((r) => (
            <li key={r.key}>
              <button type="button" onClick={() => setActive(r.key)} className="flex w-full items-center justify-between gap-4 py-3 text-left text-[0.95rem] text-white/85 transition-colors hover:text-white">
                {labels.nodes[r.key].name}
                <span className={cn("inline-flex shrink-0 items-center gap-2 text-xs", r.kind === "available" ? "text-brand-soft" : "text-white/45")}>
                  <span aria-hidden="true" className={cn("inline-block h-px w-5", r.kind === "available" ? "bg-brand-soft" : "border-t border-dashed border-white/50")} />
                  <span className="hidden sm:inline">{r.kind === "available" ? labels.legendAvailable : labels.legendProject}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-2 text-xs text-white/50 sm:flex-row sm:gap-5">
          <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="inline-block h-0.5 w-6 rounded bg-brand" />{labels.legendAvailable}</span>
          <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="inline-block w-6 border-t border-dashed border-white/60" />{labels.legendProject}</span>
        </div>
      </div>
    </div>
  )
}
