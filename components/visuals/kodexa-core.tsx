"use client"

import { useEffect, useRef } from "react"

/**
 * Núcleo Kodexa: composición abstracta del hero.
 * Un núcleo central, órbitas inclinadas, conexiones curvas hacia seis piezas
 * (Nodo, Nexo, web, APIs, datos, infraestructura), partículas y planos translúcidos.
 * Todo es SVG + CSS: sin librerías 3D. La entrada se dibuja con stroke-dashoffset;
 * el scroll y el puntero sólo mueven transform. Con prefers-reduced-motion queda estático.
 */

type Sat = { id: string; label: string; x: number; y: number; c: [number, number]; lx: number; ly: number; anchor?: "start" | "end" | "middle" }

const SATS: Sat[] = [
  { id: "nodo", label: "NODO", x: 648, y: 232, c: [560, 372], lx: 22, ly: -14 },
  { id: "nexo", label: "NEXO", x: 694, y: 478, c: [566, 520], lx: 22, ly: 5 },
  { id: "web", label: "WEB", x: 516, y: 690, c: [392, 588], lx: 20, ly: 22 },
  { id: "api", label: "APIS", x: 186, y: 604, c: [262, 472], lx: -20, ly: 24, anchor: "end" },
  { id: "data", label: "DATOS", x: 108, y: 356, c: [252, 300], lx: -22, ly: 5, anchor: "end" },
  { id: "infra", label: "INFRA", x: 252, y: 140, c: [384, 248], lx: -18, ly: -14, anchor: "end" },
]

const CROSS = [
  "M648 232 Q 742 352 694 478",
  "M516 690 Q 352 742 186 604",
  "M108 356 Q 132 214 252 140",
]

// Partículas fijas (posiciones deterministas: nada de Math.random en SSR).
const DUST = Array.from({ length: 42 }, (_, i) => {
  const a = i * 2.399963
  const r = 150 + ((i * 53) % 230)
  return { x: 400 + Math.cos(a) * r, y: 400 + Math.sin(a) * r * 0.82, r: i % 5 === 0 ? 2.2 : 1.3, o: 0.25 + ((i * 7) % 10) / 22, d: (i % 9) * 0.6 }
})

const linkPath = (s: Sat) => `M400 400 Q ${s.c[0]} ${s.c[1]} ${s.x} ${s.y}`
const ms = (n: number) => ({ "--d": `${n}ms` }) as React.CSSProperties

export function KodexaCore({ label, className }: { label: string; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const tilt = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      svg.current?.pauseAnimations?.()
      return
    }
    let raf = 0
    let px = 0
    let py = 0
    const apply = () => {
      raf = 0
      const y = Math.min(window.scrollY, 900)
      if (wrap.current) wrap.current.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(${1 - y * 0.00012})`
      if (tilt.current) tilt.current.style.transform = `rotateX(${py * -5}deg) rotateY(${px * 6}deg)`
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply) }
    const onMove = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth - 0.5
      py = e.clientY / window.innerHeight - 0.5
      queue()
    }
    const fine = window.matchMedia("(pointer: fine)").matches
    window.addEventListener("scroll", queue, { passive: true })
    if (fine) window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("scroll", queue)
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={wrap} className={className} style={{ willChange: "transform" }}>
      <div className="kc-stage" style={{ perspective: "1400px" }}>
        <div ref={tilt} className="kc-tilt relative aspect-square w-full" style={{ transformStyle: "preserve-3d" }}>
          {/* Planos translúcidos */}
          <div aria-hidden="true" className="kc-fade absolute left-[14%] top-[56%] h-[36%] w-[72%] rounded-[2.4rem] border border-brand/10" style={{ ...ms(200), transform: "rotateX(66deg) rotateZ(-32deg)" }}>
            <div className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(to_right,rgb(49_95_232/0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgb(49_95_232/0.12)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(closest-side,black,transparent)]" />
          </div>
          <div aria-hidden="true" className="kc-plane kc-fade kc-float-b absolute left-[12%] top-[18%] h-[22%] w-[22%] rounded-[1.4rem]" style={{ ...ms(450), transform: "rotate(-12deg)" }} />
          <div aria-hidden="true" className="kc-plane kc-fade kc-float-a absolute right-[10%] top-[64%] h-[15%] w-[17%] rounded-[1.1rem]" style={{ ...ms(600), transform: "rotate(9deg)" }} />

          <svg ref={svg} viewBox="0 0 800 800" role="img" aria-label={label} className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <radialGradient id="kc-core" cx="38%" cy="32%" r="72%">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.22" stopColor="#dbe4fd" />
                <stop offset="0.52" stopColor="#6485f2" />
                <stop offset="0.8" stopColor="#315fe8" />
                <stop offset="1" stopColor="#1d3aa6" />
              </radialGradient>
              <filter id="kc-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
              <radialGradient id="kc-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#315fe8" stopOpacity="0.38" />
                <stop offset="0.55" stopColor="#6485f2" stopOpacity="0.12" />
                <stop offset="1" stopColor="#6485f2" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="kc-line" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#6485f2" stopOpacity="0.15" />
                <stop offset="0.5" stopColor="#315fe8" stopOpacity="0.75" />
                <stop offset="1" stopColor="#2447bd" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="kc-ring" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#315fe8" stopOpacity="0.05" />
                <stop offset="0.5" stopColor="#315fe8" stopOpacity="0.45" />
                <stop offset="1" stopColor="#315fe8" stopOpacity="0.05" />
              </linearGradient>
              {SATS.map((s) => <path key={s.id} id={`kc-p-${s.id}`} d={linkPath(s)} />)}
            </defs>

            <circle cx="400" cy="400" r="330" fill="url(#kc-glow)" className="kc-fade" style={ms(100)} />

            {/* Órbitas inclinadas */}
            <g fill="none" strokeWidth="1.1" stroke="url(#kc-ring)">
              <ellipse cx="400" cy="400" rx="318" ry="92" transform="rotate(-18 400 400)" pathLength={1} className="kc-draw" style={ms(250)} />
              <ellipse cx="400" cy="400" rx="262" ry="150" transform="rotate(32 400 400)" pathLength={1} className="kc-draw" style={ms(400)} />
              <ellipse cx="400" cy="400" rx="352" ry="58" transform="rotate(8 400 400)" pathLength={1} className="kc-draw" style={ms(550)} />
            </g>
            <circle cx="400" cy="400" r="150" fill="none" stroke="#315fe8" strokeOpacity="0.28" strokeDasharray="2 9" className="kc-spin kc-fade" style={ms(500)} />
            <circle cx="400" cy="400" r="196" fill="none" stroke="#315fe8" strokeOpacity="0.12" className="kc-fade" style={ms(600)} />

            {/* Conexiones */}
            <g fill="none" stroke="url(#kc-line)" strokeWidth="1.5" strokeLinecap="round">
              {SATS.map((s, i) => <path key={s.id} d={linkPath(s)} pathLength={1} className="kc-draw" style={ms(650 + i * 90)} />)}
            </g>
            <g fill="none" stroke="#315fe8" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 7">
              {CROSS.map((d, i) => <path key={d} d={d} className="kc-fade" style={ms(1300 + i * 120)} />)}
            </g>

            {/* Partículas */}
            <g fill="#315fe8">
              {DUST.map((p, i) => (
                <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r} opacity={p.o} className="kc-twinkle" style={{ animationDelay: `${p.d}s` }} />
              ))}
            </g>
            <g fill="#315fe8" className="kc-fade" style={ms(1500)}>
              {SATS.map((s, i) => (
                <circle key={s.id} r="3.2">
                  <animateMotion dur={`${3.2 + (i % 3) * 0.7}s`} begin={`${1.6 + i * 0.35}s`} repeatCount="indefinite" keyPoints={i % 2 ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear">
                    <mpath href={`#kc-p-${s.id}`} />
                  </animateMotion>
                </circle>
              ))}
            </g>

            {/* Piezas */}
            {SATS.map((s, i) => (
              <g key={s.id} className="kc-pop" style={{ ...ms(1100 + i * 90), transformOrigin: `${s.x}px ${s.y}px` }}>
                <circle cx={s.x} cy={s.y} r="17" fill="#ffffff" fillOpacity="0.7" stroke="#315fe8" strokeOpacity="0.22" />
                <circle cx={s.x} cy={s.y} r="5.5" fill="#315fe8" />
                <text x={s.x + s.lx} y={s.y + s.ly} textAnchor={s.anchor ?? "start"} className="fill-ink-soft font-mono text-[17px] tracking-[0.16em]">{s.label}</text>
              </g>
            ))}

            {/* Núcleo */}
            <g className="kc-pop" style={{ ...ms(150), transformOrigin: "400px 400px" }}>
              <circle cx="400" cy="400" r="104" fill="#315fe8" opacity="0.14" />
              <circle cx="400" cy="400" r="92" fill="url(#kc-core)" />
              <ellipse cx="374" cy="362" rx="38" ry="22" fill="#ffffff" opacity="0.42" transform="rotate(-30 374 362)" filter="url(#kc-soft)" />
              <circle cx="400" cy="400" r="92" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.2" />
              <svg x="368" y="368" width="64" height="64" viewBox="150 122 215 240" fill="#101114" stroke="#101114" strokeWidth="22" strokeLinejoin="round" aria-hidden="true">
                <path d="M171 146h66v96l-68 100h-2c-6 0-1-6-1-10Z" />
                <path d="M252 238 334 148h12v90Z" />
                <path d="M254 258 342 316v26h-88Z" />
              </svg>
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}
