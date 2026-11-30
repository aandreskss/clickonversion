import type { Metadata } from "next"
import { MetaAdsPage } from "@/components/brand/svc/meta-ads-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/servicios/meta-ads`

export const metadata: Metadata = {
  title: { absolute: "Meta Ads: campañas en Facebook e Instagram que venden | ClicKonversion" },
  description: "Gestión de Meta Ads con embudo completo, pruebas de creativos y medición real: anuncios que terminan en mensajes de WhatsApp, leads y ventas. Desde $150/mes.",
  alternates: { canonical: url },
  openGraph: {
    title: "Meta Ads: anuncios que terminan en un chat",
    description: "Gestión de Meta Ads con embudo completo, pruebas de creativos y medición real: anuncios que terminan en mensajes de WhatsApp, leads y ventas. Desde $150/mes.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <MetaAdsPage />
}
