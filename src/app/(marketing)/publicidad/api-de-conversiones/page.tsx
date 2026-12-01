import type { Metadata } from "next"
import { CapiPage } from "@/components/brand/svc/capi-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/publicidad/api-de-conversiones`

export const metadata: Metadata = {
  title: { absolute: "API de conversiones Meta y Google: configuración y medición | ClicKonversion" },
  description:
    "Configuramos la API de conversiones de Meta y Google Ads para que tus datos de ventas y leads lleguen completos. Medición real, decisiones correctas.",
  alternates: { canonical: url },
  openGraph: {
    title: "API de conversiones: que tus datos lleguen completos",
    description:
      "Configuramos la API de conversiones de Meta y Google Ads para que tus datos de ventas y leads lleguen completos. Medición real, decisiones correctas.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <CapiPage
      canonical="/publicidad/api-de-conversiones"
      active="seo-ads"
      parent={{ href: "/publicidad", label: "Publicidad" }}
    />
  )
}
