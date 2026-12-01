import type { Metadata } from "next"
import { OperacionesPage } from "@/components/brand/ia/operaciones-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/operaciones`

export const metadata: Metadata = {
  title: { absolute: "Seguimiento automático de pedidos con IA | ClicKonversion" },
  description: "Un trabajador de IA avisa a cada cliente por WhatsApp el estado de su pedido o servicio, pide lo que falta y te alerta cuando algo se atrasa.",
  alternates: { canonical: url },
  openGraph: {
    title: "Tu cliente sabe en qué va su pedido sin escribirte",
    description: "Un trabajador de IA avisa a cada cliente por WhatsApp el estado de su pedido o servicio, pide lo que falta y te alerta cuando algo se atrasa.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <OperacionesPage />
}
