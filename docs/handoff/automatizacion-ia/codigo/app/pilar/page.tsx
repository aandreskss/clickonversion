import type { Metadata } from "next"
import { PilarPage } from "@/components/brand/ia/pilar-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia`

export const metadata: Metadata = {
  title: { absolute: "Automatización de empresas con IA: tu equipo de IA | ClicKonversion" },
  description: "Trabajadores de IA por área (contabilidad, operaciones, WhatsApp y marketing) con reglas de aprobación y un panel con todo lo que hacen. Diagnóstico gratis.",
  alternates: { canonical: url },
  openGraph: {
    title: "Automatiza tu empresa con un equipo de trabajadores de IA",
    description: "Trabajadores de IA por área (contabilidad, operaciones, WhatsApp y marketing) con reglas de aprobación y un panel con todo lo que hacen. Diagnóstico gratis.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <PilarPage />
}
