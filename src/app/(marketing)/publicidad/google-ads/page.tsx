import type { Metadata } from "next"
import { GoogleAdsPage } from "@/components/brand/svc/google-ads-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/publicidad/google-ads`

export const metadata: Metadata = {
  title: { absolute: "Google Ads para pymes en LATAM | ClicKonversion" },
  description:
    "Campañas de búsqueda y Performance Max que traen clientes listos para comprar. Con medición de conversiones correctamente configurada.",
  alternates: { canonical: url },
  openGraph: {
    title: "Google Ads: que te encuentren cuando ya están buscando",
    description:
      "Campañas de búsqueda y Performance Max que traen clientes listos para comprar. Con medición de conversiones correctamente configurada.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <GoogleAdsPage
      canonical="/publicidad/google-ads"
      active="seo-ads"
      parent={{ href: "/publicidad", label: "Publicidad" }}
    />
  )
}
