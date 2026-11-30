import type { Metadata } from "next"
import { GoogleAdsPage } from "@/components/brand/svc/google-ads-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/servicios/google-ads`

export const metadata: Metadata = {
  title: { absolute: "Google Ads: aparece cuando te buscan | ClicKonversion" },
  description: "Campañas de Búsqueda, Performance Max y Shopping con palabras negativas, conversiones medidas en GA4 y optimización semanal. Tarifa fija desde $150/mes.",
  alternates: { canonical: url },
  openGraph: {
    title: "Google Ads: aparece justo cuando te necesitan",
    description: "Campañas de Búsqueda, Performance Max y Shopping con palabras negativas, conversiones medidas en GA4 y optimización semanal. Tarifa fija desde $150/mes.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <GoogleAdsPage />
}
