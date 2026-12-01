import type { Metadata } from "next"
import { LocalSeoPage } from "@/components/brand/svc/local-seo-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/seo/local`

export const metadata: Metadata = {
  title: { absolute: "SEO local y Google Business Profile | ClicKonversion" },
  description:
    "Aparece cuando buscan tu servicio cerca. Optimizamos tu ficha de Google y tu sitio para búsquedas locales en LATAM.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO local: aparece cuando te buscan cerca",
    description:
      "Aparece cuando buscan tu servicio cerca. Optimizamos tu ficha de Google y tu sitio para búsquedas locales en LATAM.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <LocalSeoPage
      canonical="/seo/local"
      active="seo-ads"
      parent={{ href: "/seo", label: "SEO" }}
    />
  )
}
