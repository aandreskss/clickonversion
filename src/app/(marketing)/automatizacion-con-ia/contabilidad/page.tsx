import type { Metadata } from "next"
import { ContabilidadPage } from "@/components/brand/ia/contabilidad-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/contabilidad`

export const metadata: Metadata = {
  title: { absolute: "Trabajador de IA para contabilidad y cobranza | ClicKonversion" },
  description: "Cruza facturas contra cobros, recuerda cuentas vencidas por WhatsApp y calcula la ganancia real de cada operación. Automatización de contabilidad para pymes.",
  alternates: { canonical: url },
  openGraph: {
    title: "IA para contabilidad y cobranza: sin perseguir números",
    description: "Cruza facturas contra cobros, recuerda cuentas vencidas por WhatsApp y calcula la ganancia real de cada operación. Automatización de contabilidad para pymes.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <ContabilidadPage />
}
