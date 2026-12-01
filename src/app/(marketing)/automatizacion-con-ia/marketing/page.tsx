import type { Metadata } from "next"
import { MarketingIaPage } from "@/components/brand/ia/marketing-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/marketing`

export const metadata: Metadata = {
  title: { absolute: "Trabajador de IA para marketing: calendario, piezas y reportes | ClicKonversion" },
  description: "Arma el calendario de publicaciones, redacta piezas para tu revisión y reporta leads y costo por lead. Marketing sin depender de que alguien tenga tiempo.",
  alternates: { canonical: url },
  openGraph: {
    title: "Marketing que no para cuando tu equipo está ocupado",
    description: "Arma el calendario de publicaciones, redacta piezas para tu revisión y reporta leads y costo por lead. Marketing sin depender de que alguien tenga tiempo.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <MarketingIaPage />
}
