import type { Metadata } from "next"
import { CapiPage } from "@/components/brand/svc/capi-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/servicios/configuracion-api-de-conversiones`

export const metadata: Metadata = {
  title: { absolute: "API de conversiones de Meta: configuración y medición | ClicKonversion" },
  description: "Configuramos el píxel y la API de conversiones de Meta, las conversiones de Google Ads y GA4, y el píxel de TikTok, con deduplicación y verificación. Desde $150.",
  alternates: { canonical: url },
  openGraph: {
    title: "API de conversiones: que tus campañas vean tus ventas",
    description: "Configuramos el píxel y la API de conversiones de Meta, las conversiones de Google Ads y GA4, y el píxel de TikTok, con deduplicación y verificación. Desde $150.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <CapiPage />
}
