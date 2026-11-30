import type { Metadata } from "next"
import { AiAgentsPage } from "@/components/brand/svc/ai-agents-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/servicios/ai-agents`

export const metadata: Metadata = {
  title: { absolute: "Agentes de IA para WhatsApp que atienden 24/7 | ClicKonversion" },
  description: "Diseñamos agentes de inteligencia artificial para WhatsApp, Instagram y web, con la información de tu negocio, reglas claras, conexión a tu CRM y paso a una persona. Desde $350.",
  alternates: { canonical: url },
  openGraph: {
    title: "Agentes de IA que atienden 24/7",
    description: "Diseñamos agentes de inteligencia artificial para WhatsApp, Instagram y web, con la información de tu negocio, reglas claras, conexión a tu CRM y paso a una persona. Desde $350.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <AiAgentsPage />
}
