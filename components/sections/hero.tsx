import { Link } from "@/components/i18n/link"
import { ButtonLink } from "@/components/ui/button"
import { whatsappHref } from "@/lib/content/site"
import { ArrowRight, Whatsapp } from "@/components/ui/icons"
import { KodexaCore } from "@/components/visuals/kodexa-core"
import { getT } from "@/lib/i18n/server"

const d = (n: number) => ({ "--d": `${n}ms` }) as React.CSSProperties

/**
 * Hero editorial: titular protagonista por líneas, núcleo Kodexa a la derecha
 * y un índice de lo que hacemos abajo. El texto entra en <600 ms: la animación
 * acompaña, nunca bloquea la lectura ni los botones.
 */
export async function Hero() {
  const { locale, t } = await getT()
  const index = t.raw<{ label: string; href: string }[]>("home.hero.index")
  return (
    <section aria-labelledby="hero-title" className="hero-atmos relative isolate overflow-hidden pt-32 pb-12 md:pt-36 lg:flex lg:min-h-[100svh] lg:flex-col lg:pb-10">
      {/* guías verticales sutiles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 wrap">
        <div className="h-full w-full bg-[linear-gradient(to_right,rgb(16_17_20/0.045)_1px,transparent_1px)] bg-[size:25%_100%] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_70%,transparent)]" />
      </div>

      <div className="wrap relative flex flex-1 flex-col">
        <div className="pointer-events-none relative order-2 mx-auto -my-4 w-[min(84vw,26rem)] lg:order-none lg:absolute lg:right-[-1%] lg:top-[44%] lg:mx-0 lg:mb-0 lg:w-[min(40vw,35rem)] lg:-translate-y-1/2 xl:right-0">
          <KodexaCore label={t("home.hero.visualLabel")} />
        </div>

        <div className="relative z-10 order-1 max-w-[54rem] lg:order-none lg:mt-[4svh]">
          <p className="enter t-label inline-flex items-center gap-3 text-brand-ink" style={d(0)}>
            <span aria-hidden="true" className="h-px w-8 bg-brand" />
            {t("home.hero.eyebrow")}
          </p>
          <h1 id="hero-title" className="mt-6 font-[family-name:var(--font-display)] text-[clamp(2.35rem,0.9rem+4.1vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink">
            <span className="line-rise"><span style={d(80)}>{t("home.hero.line1")}</span></span>
            <span className="line-rise">
              <span style={d(180)}>
                <span className="text-shine">{t("home.hero.highlight")}</span> {t("home.hero.after")}
              </span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 order-3 mt-6 lg:order-none lg:mt-auto lg:pt-14">
          <p className="t-lead enter max-w-md" style={d(320)}>{t("home.hero.lead2")}</p>
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={d(440)}>
            <ButtonLink href="#productos" className="w-full sm:w-auto sm:px-7" event="cta_click" eventProps={{ location: "hero", label: "explorar_kodexa" }}>
              {t("home.hero.explore")}
              <ArrowRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
            {locale === "es" ? (
              <ButtonLink href={whatsappHref(t("home.hero.talkMessage"))} variant="secondary" className="w-full sm:w-auto" whatsapp={{ location: "hero", label: "hero_primary" }}>
                <Whatsapp width={18} height={18} />
                {t("home.hero.talk")}
              </ButtonLink>
            ) : (
              <ButtonLink href="/contacto#formulario" variant="secondary" className="w-full sm:w-auto" event="contact_cta_click" eventProps={{ location: "hero", label: "hero_primary" }}>
                {t("home.hero.talk")}
              </ButtonLink>
            )}
          </div>
          <p className="enter mt-6 flex items-center gap-2 text-sm text-ink-faint" style={d(540)}>
            <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-brand" />
            {t("home.hero.trust")}
          </p>
        </div>

        <nav aria-label={t("home.hero.indexLabel")} className="enter relative z-10 order-4 mt-12 lg:order-none lg:mt-12" style={d(620)}>
          <ol className="grid border-t border-line sm:grid-cols-3">
            {index.map((item, i) => (
              <li key={item.href} className="border-b border-line sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
                <Link href={item.href} className="group flex items-center gap-4 py-4 text-[0.95rem] font-medium text-ink transition-colors hover:text-brand-ink">
                  <span className="font-mono text-xs text-ink-faint transition-colors group-hover:text-brand">0{i + 1}</span>
                  <span className="flex-1">{item.label}</span>
                  <ArrowRight width={15} height={15} className="-translate-x-1 opacity-30 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
