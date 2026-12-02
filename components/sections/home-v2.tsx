import Image from "next/image"
import type { ReactNode } from "react"
import { Link } from "@/components/i18n/link"
import { ButtonLink } from "@/components/ui/button"
import { ArrowRight, ArrowUpRight, Check, Whatsapp } from "@/components/ui/icons"
import { ContactForm } from "@/components/forms/contact-form"
import { EcosystemMap, type EcoKey, type EcoNode } from "@/components/visuals/ecosystem-map"
import { ProcessTimeline } from "@/components/sections/process-timeline"
import { getContent } from "@/lib/content"
import type { Product } from "@/lib/content/products"
import { whatsappHref } from "@/lib/content/site"
import { getT } from "@/lib/i18n/server"
import { cn } from "@/lib/utils"

/* ── Piezas compartidas ─────────────────────────────────────── */

function SectionIntro({
  index,
  eyebrow,
  title,
  accent,
  lead,
  id,
  onDark,
  center,
  className,
}: {
  index: string
  eyebrow: string
  title: string
  accent?: string
  lead?: string
  id: string
  onDark?: boolean
  center?: boolean
  className?: string
}) {
  return (
    <div className={cn("reveal max-w-3xl", center && "mx-auto text-center", className)}>
      <p className={cn("t-label inline-flex items-center gap-3", onDark ? "text-white/55" : "text-ink-faint")}>
        <span className={onDark ? "text-white/35" : "text-ink-faint/70"}>[{index}]</span>
        <span className={onDark ? "text-brand-soft" : "text-brand-ink"}>{eyebrow}</span>
      </p>
      <h2 id={id} className={cn("t-h2 mt-5 !text-[clamp(2.1rem,1.1rem+3vw,3.75rem)] !leading-[1.03] !tracking-[-0.04em]", onDark ? "text-white" : "text-ink")}>
        {title} {accent && <span className="text-accent">{accent}</span>}
      </h2>
      {lead && <p className={cn("t-lead mt-6", center && "mx-auto", onDark && "!text-white/65")}>{lead}</p>}
    </div>
  )
}

function BrowserFrame({ src, alt, label, dark, priority, className }: { src: string; alt: string; label: string; dark?: boolean; priority?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[1.1rem] border shadow-[0_40px_80px_-40px_rgb(16_17_20/0.45),0_2px_8px_rgb(16_17_20/0.06)]", dark ? "border-white/12 bg-ink" : "border-line bg-white", className)}>
      <div className={cn("flex items-center gap-2 border-b px-4 py-2.5", dark ? "border-white/10" : "border-line")}>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className={cn("h-2 w-2 rounded-full", dark ? "bg-white/20" : "bg-ink/12")} />
          <span className={cn("h-2 w-2 rounded-full", dark ? "bg-white/20" : "bg-ink/12")} />
          <span className={cn("h-2 w-2 rounded-full", dark ? "bg-white/20" : "bg-ink/12")} />
        </span>
        <span className={cn("mx-auto rounded-full px-3 py-0.5 font-mono text-[0.65rem] tracking-wide", dark ? "bg-white/8 text-white/55" : "bg-paper text-ink-faint")}>{label}</span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-top" />
      </div>
    </div>
  )
}

function ProductMark({ product, className }: { product: Product; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgb(16_17_20/0.08)]", className)}>
      {product.logo ? <Image src={product.logo} alt="" width={48} height={48} className="h-full w-full object-contain p-2" /> : product.badge}
    </span>
  )
}

const ms = (n: number) => ({ "--d": `${n}ms` }) as React.CSSProperties

/* ── 01 · Productos digitales ───────────────────────────────── */

export async function ProductsShowcase() {
  const { locale, t } = await getT()
  const { productList } = getContent(locale)
  const nodo = productList.find((p) => p.slug === "nodo")!
  const nexo = productList.find((p) => p.slug === "elio")!
  const nodoBenefits = t.raw<string[]>("home.products.nodo.benefits")
  const nexoBenefits = t.raw<string[]>("home.products.nexo.benefits")

  return (
    <section id="productos" aria-labelledby="products-title" className="relative scroll-mt-24 py-24 md:py-36">
      <div className="wrap">
        <SectionIntro index="01" id="products-title" eyebrow={t("home.products.eyebrow")} title={t("home.products.title")} accent={t("home.products.titleAccent")} lead={t("home.products.lead")} />

        {/* Nodo: protagonista, claro */}
        <article className="reveal relative mt-16 overflow-hidden rounded-[2.25rem] border border-line bg-white md:mt-20">
          <div aria-hidden="true" className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(49_95_232/0.14),transparent)]" />
          <div className="relative grid lg:grid-cols-12">
            <div className="p-8 md:p-12 lg:col-span-5 lg:pb-36 lg:pr-4">
              <div className="flex items-center gap-4">
                <ProductMark product={nodo} />
                <div>
                  <p className="t-label text-ink-faint">{t("home.products.nodo.kicker")}</p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.03em]">{t("home.products.nodo.name")}</h3>
                </div>
              </div>
              <p className="mt-8 text-xl leading-snug tracking-[-0.01em] text-ink md:text-2xl">{t("home.products.nodo.desc")}</p>
              <ul className="mt-8 space-y-3">
                {nodoBenefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[0.97rem] text-ink-soft">
                    <span aria-hidden="true" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/10 text-brand-ink"><Check width={12} height={12} /></span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href="/productos/nodo" event="cta_click" eventProps={{ location: "home_products", label: "conocer_nodo" }}>
                  {t("home.products.nodo.cta")} <ArrowRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
                {nodo.site && (
                  <a href={nodo.site.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-ink-soft transition-colors hover:text-brand-ink">
                    {nodo.site.label} <ArrowUpRight width={15} height={15} />
                  </a>
                )}
              </div>
            </div>
            {nodo.site && (
              <div className="relative px-6 pb-8 md:px-12 lg:col-span-7 lg:px-0 lg:pb-0 lg:pt-14">
                <BrowserFrame src={nodo.site.image} alt={nodo.site.imageAlt} label={nodo.site.label} className="lg:-mr-10 lg:translate-y-4 lg:rounded-r-none" />
              </div>
            )}
          </div>
        </article>

        {/* Elio: segundo bloque, oscuro, se superpone */}
        <article className="on-dark reveal relative z-10 -mt-6 overflow-hidden rounded-[2.25rem] bg-ink-2 text-white shadow-[0_50px_100px_-50px_rgb(16_17_20/0.6)] md:-mt-10 lg:ml-[6%] lg:-mt-24">
          <div aria-hidden="true" className="absolute -left-32 bottom-[-12rem] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(49_95_232/0.35),transparent)]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:12.5%_100%]" />
          <div className="relative grid items-center lg:grid-cols-12">
            {nexo.site && (
              <div className="order-2 px-6 pb-8 md:px-12 lg:order-1 lg:col-span-7 lg:py-14 lg:pl-12 lg:pr-0">
                <BrowserFrame dark src={nexo.site.image} alt={nexo.site.imageAlt} label={nexo.site.label} />
              </div>
            )}
            <div className="order-1 p-8 md:p-12 lg:order-2 lg:col-span-5">
              <div className="flex items-center gap-4">
                <ProductMark product={nexo} />
                <div>
                  <p className="t-label text-white/50">{t("home.products.nexo.kicker")}</p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.03em]">{t("home.products.nexo.name")}</h3>
                </div>
              </div>
              <p className="mt-8 text-xl leading-snug tracking-[-0.01em] text-white md:text-2xl">{t("home.products.nexo.desc")}</p>
              <ul className="mt-8 space-y-3">
                {nexoBenefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[0.97rem] text-white/65">
                    <span aria-hidden="true" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/25 text-brand-soft"><Check width={12} height={12} /></span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href="/productos/elio" event="cta_click" eventProps={{ location: "home_products", label: "conocer_nexo" }}>
                  {t("home.products.nexo.cta")} <ArrowRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
                {nexo.site && (
                  <a href={nexo.site.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-white/60 transition-colors hover:text-white">
                    {nexo.site.label} <ArrowUpRight width={15} height={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>

        <p className="reveal mt-10 max-w-2xl text-sm text-ink-faint">{t("home.products.note")}</p>
      </div>
    </section>
  )
}

/* ── 02 · Desarrollo y soluciones ───────────────────────────── */

const ART: ReactNode[] = [
  // Presencia digital: ventana de navegador que se arma
  <>
    <rect className="draw" pathLength={1} x="6" y="8" width="108" height="66" rx="8" />
    <line className="draw" pathLength={1} x1="6" y1="22" x2="114" y2="22" />
    <line className="draw" pathLength={1} x1="18" y1="38" x2="70" y2="38" />
    <line className="draw" pathLength={1} x1="18" y1="48" x2="56" y2="48" />
    <rect className="pop" x="18" y="58" width="28" height="8" rx="4" fill="currentColor" stroke="none" />
    <rect className="draw" pathLength={1} x="80" y="34" width="24" height="30" rx="4" />
  </>,
  // Sistemas y plataformas: capas
  <>
    <path className="draw" pathLength={1} d="M60 10 108 30 60 50 12 30Z" />
    <path className="draw" pathLength={1} d="M12 42 60 62 108 42" />
    <path className="draw" pathLength={1} d="M12 54 60 74 108 54" />
    <circle className="pop" cx="60" cy="30" r="4" fill="currentColor" stroke="none" />
  </>,
  // Integraciones: dos piezas conectadas
  <>
    <rect className="draw" pathLength={1} x="6" y="24" width="34" height="34" rx="9" />
    <rect className="draw" pathLength={1} x="80" y="24" width="34" height="34" rx="9" />
    <path className="draw" pathLength={1} d="M40 41 C 56 41, 52 20, 60 20 S 64 62, 80 41" />
    <circle className="pop" cx="23" cy="41" r="4" fill="currentColor" stroke="none" />
    <circle className="pop" cx="97" cy="41" r="4" fill="currentColor" stroke="none" />
  </>,
  // Automatización: un ciclo que se completa
  <>
    <path className="draw" pathLength={1} d="M88 26A32 32 0 1 0 92 48" />
    <path className="draw" pathLength={1} d="M80 22 89 26 86 35" />
    <circle className="pop" cx="60" cy="41" r="6" fill="currentColor" stroke="none" />
    <line className="draw" pathLength={1} x1="104" y1="41" x2="116" y2="41" />
  </>,
]
const SPAN = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"]

export async function SolutionsSection() {
  const { t } = await getT()
  const areas = t.raw<{ title: string; items: string[]; detail: string; ideal: string; href: string; slug: string }[]>("home.solutions.areas")
  return (
    <section id="soluciones" aria-labelledby="solutions-title" className="relative scroll-mt-24 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIntro index="02" id="solutions-title" eyebrow={t("home.solutions.eyebrow")} title={t("home.solutions.title")} accent={t("home.solutions.titleAccent")} lead={t("home.solutions.lead")} />
          <ButtonLink href="/servicios" variant="secondary" className="reveal shrink-0 self-start lg:self-auto">
            {t("home.solutions.all")} <ArrowRight width={18} height={18} />
          </ButtonLink>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {areas.map((a, i) => (
            <div
              key={a.title}
              className={cn(
                "reveal group relative flex min-h-[17rem] flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-[0_40px_70px_-45px_rgb(49_95_232/0.55)] focus-within:border-brand/30 md:p-9 motion-reduce:hover:translate-y-0",
                SPAN[i],
              )}
              style={ms(i * 80)}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="font-mono text-xs tracking-[0.16em] text-ink-faint transition-colors group-hover:text-brand-ink">0{i + 1}</span>
                <svg viewBox="0 0 120 80" aria-hidden="true" className="sol-art h-16 w-24 text-brand md:h-20 md:w-28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {ART[i]}
                </svg>
              </div>
              <h3 className="t-h3 mt-2 !text-[clamp(1.5rem,1.2rem+0.9vw,2rem)]">{a.title}</h3>
              <p className="mt-3 inline-flex w-fit items-start gap-2 rounded-2xl bg-brand/[0.07] px-3 py-1 text-[0.8rem] font-medium text-brand-ink ring-1 ring-brand/15 sm:items-center sm:rounded-full">
                <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand sm:mt-0" />
                {a.ideal}
              </p>
              <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">{a.detail}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {a.items.map((it) => (
                  <li key={it} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[0.85rem] text-ink transition-colors duration-300 group-hover:border-brand/20">
                    <Check width={13} height={13} aria-hidden="true" className="shrink-0 text-brand" />
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                <Link
                  href={a.href}
                  className="group/btn inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-sm font-medium text-white shadow-[0_14px_30px_-18px_rgb(16_17_20/0.7)] transition-all duration-300 hover:bg-brand hover:shadow-[var(--shadow-brand)] focus-visible:bg-brand"
                >
                  {t("home.solutions.more")}<span className="sr-only"> ({a.title})</span>
                  <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-white/12 transition-all duration-300 group-hover:bg-brand group-hover/btn:bg-white group-hover/btn:text-brand-ink">
                    <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </span>
                </Link>
                <ButtonLink
                  href={`/contacto?servicio=${a.slug}#formulario`}
                  variant="ghost"
                  className="!px-0 !py-0 text-sm font-medium text-ink-soft underline decoration-ink/20 underline-offset-[6px] transition-colors hover:!bg-transparent hover:text-brand-ink hover:decoration-brand"
                  event="service_cta_click"
                  eventProps={{ location: "home_solutions", service: a.slug }}
                >
                  {t("home.solutions.consult")}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 03 · Ecosistema ────────────────────────────────────────── */

export async function EcosystemSection() {
  const { t } = await getT()
  const keys: EcoKey[] = ["nodo", "nexo", "web", "integraciones", "automatizacion", "infraestructura"]
  const nodes = t.raw<Record<EcoKey, EcoNode>>("home.ecosystem.nodes")
  return (
    <section id="ecosistema" aria-labelledby="ecosystem-title" className="on-dark relative scroll-mt-24 overflow-hidden bg-ink py-24 text-white md:py-36">
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgb(100_133_242/0.6),transparent)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:8.333%_100%] [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" />
      <div className="wrap relative">
        <SectionIntro center onDark index="03" id="ecosystem-title" eyebrow={t("home.ecosystem.eyebrow")} title={t("home.ecosystem.title")} accent={t("home.ecosystem.titleAccent")} lead={t("home.ecosystem.lead")} />

        <div className="reveal mt-16 md:mt-20">
          <EcosystemMap
            labels={{
              core: t("home.ecosystem.core"),
              hint: t("home.ecosystem.hint"),
              legendAvailable: t("home.ecosystem.legendAvailable"),
              legendProject: t("home.ecosystem.legendProject"),
              connectsWith: t("home.ecosystem.connectsWith"),
              includes: t("home.ecosystem.includes"),
              nodes,
            }}
          />
        </div>

        <div className="reveal mt-20 flex flex-col items-start gap-8 border-t border-white/10 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight tracking-[-0.03em] text-white md:text-3xl">
            {t("home.ecosystem.statement")}
          </p>
          <ButtonLink href={whatsappHref(t("home.ecosystem.message"))} className="shrink-0" whatsapp={{ location: "products", label: "products_ecosystem", service: "nexo-nodo" }}>
            {t("home.ecosystem.button")} <ArrowRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

/* ── 04 · Proyectos ─────────────────────────────────────────── */

export async function ProjectsEditorial() {
  const { locale, t } = await getT()
  const { featuredProjects, kindLabel } = getContent(locale)
  return (
    <section aria-labelledby="work-title" className="relative py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIntro index="04" id="work-title" eyebrow={t("home.projects.eyebrow")} title={t("home.projects.title")} accent={t("home.projects.titleAccent")} lead={t("home.projects.lead")} />
          <ButtonLink href="/proyectos" variant="secondary" className="reveal shrink-0 self-start lg:self-auto">
            {t("home.projects.all")} <ArrowRight width={18} height={18} />
          </ButtonLink>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {featuredProjects.map((p, i) => {
            const flip = i % 2 === 1
            const badge = p.status ?? (p.url ? t("project.published") : null)
            return (
              <article key={p.slug} className="reveal group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={cn("relative lg:col-span-7", flip && "lg:order-2")}>
                  <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#ffffff,#e9ecf4)] p-3 ring-1 ring-line md:p-5">
                    <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgb(49_95_232/0.16),transparent)]" />
                    <div className="relative aspect-[16/11] overflow-hidden rounded-[1.3rem] shadow-[0_30px_60px_-36px_rgb(16_17_20/0.45)]">
                      {p.image && (
                        <Image
                          src={p.image}
                          alt={p.imageAlt ?? `${p.title} — ${p.category}`}
                          fill
                          sizes="(min-width: 1024px) 56vw, 100vw"
                          className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      )}
                    </div>
                  </div>
                </div>
                <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink-soft">{kindLabel[p.kind]}</span>
                    {badge && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand-ink">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                        {badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-8 font-mono text-xs tracking-[0.16em] text-ink-faint">0{i + 1} — {p.category}</p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,1.4rem+1.8vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{p.title}</h3>
                  <p className="mt-5 max-w-md text-ink-soft">{p.summary}</p>
                  {p.bullets && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.bullets.map((b) => (
                        <li key={b} className="rounded-full bg-mist px-3 py-1 text-xs text-ink-soft">{b}</li>
                      ))}
                    </ul>
                  )}
                  {p.via && <p className="mt-5 text-sm text-ink-faint">{t("home.projects.via", { partner: p.via })}</p>}
                  <div className="mt-7 flex flex-wrap gap-3">
                    {p.caseStudy && (
                      <Link href={p.caseStudy} className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand">
                        {t("home.projects.case")}<span className="sr-only"> — {p.title}</span> <ArrowRight width={15} height={15} />
                      </Link>
                    )}
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand-ink">
                        {t("home.projects.visit")}<span className="sr-only"> — {p.title}</span> <ArrowUpRight width={15} height={15} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── 05 · Cómo trabajamos ───────────────────────────────────── */

export async function ProcessSection() {
  const { t } = await getT()
  return (
    <section aria-labelledby="process-title" className="relative border-t border-line bg-white py-24 md:py-32">
      <div className="wrap">
        <SectionIntro index="05" id="process-title" eyebrow={t("home.process.eyebrow")} title={t("home.process.title")} accent={t("home.process.titleAccent")} />
        <ProcessTimeline steps={t.raw<{ title: string; text: string }[]>("home.process.steps")} />
      </div>
    </section>
  )
}

/* ── Cierre: CTA + contacto ─────────────────────────────────── */

export async function FinalContact() {
  const { locale, t } = await getT()
  return (
    <section id="contact" aria-labelledby="home-contact-title" className="on-dark relative overflow-hidden bg-ink py-24 text-white md:py-36">
      <div aria-hidden="true" className="drift absolute -left-40 top-1/4 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgb(49_95_232/0.4),transparent_65%)] blur-2xl" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:8.333%_100%]" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="reveal">
          <p className="t-label text-brand-soft">{t("home.final.eyebrow")}</p>
          <h2 id="home-contact-title" className="mt-6 font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.2rem+4vw,5rem)] font-semibold leading-[1] tracking-[-0.045em] text-white">
            {t("home.final.title")} <span className="text-accent">{t("home.final.titleAccent")}</span>
          </h2>
          <p className="mt-7 max-w-md text-lg text-white/65">{t("home.final.lead")}</p>
          <div className="mt-10">
            {locale === "es" ? (
              <ButtonLink href={whatsappHref(t("common.whatsappDefault"))} className="w-full sm:w-auto sm:px-8 sm:py-4 sm:text-base" whatsapp={{ location: "contact", label: "home_contact_whatsapp" }}>
                <Whatsapp width={18} height={18} /> {t("home.final.button")}
              </ButtonLink>
            ) : (
              <ButtonLink href="/contacto#formulario" className="w-full sm:w-auto sm:px-8 sm:py-4 sm:text-base" event="contact_cta_click" eventProps={{ location: "contact", label: "home_contact_form" }}>
                {t("home.final.button")} <ArrowRight width={18} height={18} />
              </ButtonLink>
            )}
            <p className="mt-4 text-sm text-white/45">{t("home.contact.note")}</p>
          </div>
          <ul className="mt-10 space-y-3 text-white/70">
            {t.raw<string[]>("home.contact.bullets").map((b) => (
              <li key={b} className="flex items-center gap-3">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <ContactForm variant="quick" source="home" />
        </div>
      </div>
    </section>
  )
}

/* ── 06 · Recursos ──────────────────────────────────────────── */

export async function ResourcesSection() {
  const { locale, t } = await getT()
  const { articles } = getContent(locale)
  return (
    <section aria-labelledby="resources-title" className="relative border-t border-line py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIntro index="06" id="resources-title" eyebrow={t("home.resources.eyebrow")} title={t("home.resources.title")} lead={t("home.resources.lead")} />
          <ButtonLink href="/recursos" variant="secondary" className="reveal shrink-0 self-start lg:self-auto">
            {t("home.resources.all")} <ArrowRight width={18} height={18} />
          </ButtonLink>
        </div>
        <ul className="mt-14 grid border-t border-line md:grid-cols-2">
          {articles.slice(0, 2).map((a, i) => (
            <li key={a.slug} className={cn("border-b border-line", i === 0 && "md:border-r")}>
              <Link href={`/recursos/${a.slug}`} className={cn("reveal group flex h-full flex-col py-10 transition-colors md:px-10", i === 0 && "md:pl-0")}>
                <span className="font-mono text-xs tracking-[0.14em] text-ink-faint">{t("recursos.readingTime", { time: a.readingTime })}</span>
                <h3 className="t-h3 mt-4 transition-colors group-hover:text-brand-ink">{a.title}</h3>
                <p className="mt-3 max-w-lg text-[0.97rem] text-ink-soft">{a.description}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink">
                  {t("home.resources.read")} <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
