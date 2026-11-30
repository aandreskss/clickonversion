import type { Metadata } from "next"
import { LocalSeoPage } from "@/components/brand/svc/local-seo-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/servicios/local-seo`

export const metadata: Metadata = {
  title: { absolute: "SEO local: aparece primero en Google Maps | ClicKonversion" },
  description: "Optimizamos tu Perfil de Empresa en Google, ordenamos tus datos en directorios y montamos un sistema de reseñas reales para ganar el mapa de tu ciudad. Desde $180.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO local: gana el mapa de tu ciudad",
    description: "Optimizamos tu Perfil de Empresa en Google, ordenamos tus datos en directorios y montamos un sistema de reseñas reales para ganar el mapa de tu ciudad. Desde $180.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <LocalSeoPage />
}
