import type { Metadata } from "next"
import { MetaAdsPage } from "@/components/brand/svc/meta-ads-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/publicidad/meta-ads`

export const metadata: Metadata = {
  title: { absolute: "Meta Ads para empresas en LATAM | ClicKonversion" },
  description:
    "Creamos y gestionamos tus campañas en Facebook e Instagram con embudo completo, pruebas de creativos y medición real. Más mensajes, leads y ventas.",
  alternates: { canonical: url },
  openGraph: {
    title: "Meta Ads: anuncios en Instagram que terminan en un chat",
    description:
      "Creamos y gestionamos tus campañas en Facebook e Instagram con embudo completo, pruebas de creativos y medición real. Más mensajes, leads y ventas.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MetaAdsPage
      canonical="/publicidad/meta-ads"
      active="seo-ads"
      parent={{ href: "/publicidad", label: "Publicidad" }}
    />
  )
}
