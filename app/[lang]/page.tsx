import type { Metadata } from "next"
import { Hero } from "@/components/sections/hero"
import { EcosystemSection, FinalContact, ProcessSection, ProductsShowcase, ProjectsEditorial, ResourcesSection, SolutionsSection } from "@/components/sections/home-v2"

import { pageMetadata } from "@/lib/seo"
import { getT } from "@/lib/i18n/server"

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getT()
  return pageMetadata({
    locale,
    path: "/",
    title: t("meta.siteTitle"),
    absoluteTitle: true,
    description: t("meta.siteDescription"),
    image: { url: "/og-image.png", alt: t("meta.ogAlt"), width: 1200, height: 630 },
  })
}

/**
 * Recorrido: propuesta → productos propios → desarrollo y soluciones → ecosistema →
 * proyectos → cómo trabajamos → recursos → cierre con contacto (formulario + WhatsApp).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductsShowcase />
      <SolutionsSection />
      <EcosystemSection />
      <ProjectsEditorial />
      <ProcessSection />
      <ResourcesSection />
      <FinalContact />
    </>
  )
}
