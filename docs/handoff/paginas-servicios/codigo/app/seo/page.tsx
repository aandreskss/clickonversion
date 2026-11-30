import type { Metadata } from "next"
import { SeoPage } from "@/components/brand/svc/seo-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/servicios/seo`

export const metadata: Metadata = {
  title: { absolute: "SEO para empresas: posicionamiento en Google y en la IA | ClicKonversion" },
  description: "Posicionamos tu web en Google con SEO técnico, contenido y autoridad, y la preparamos para aparecer en ChatGPT y los AI Overviews. Auditoría desde $120.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO: que te encuentren cuando te buscan",
    description: "Posicionamos tu web en Google con SEO técnico, contenido y autoridad, y la preparamos para aparecer en ChatGPT y los AI Overviews. Auditoría desde $120.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <SeoPage />
}
