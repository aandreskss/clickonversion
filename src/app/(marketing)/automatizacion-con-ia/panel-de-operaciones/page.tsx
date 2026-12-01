import type { Metadata } from "next"
import { PanelPage } from "@/components/brand/ia/panel-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/panel-de-operaciones`

export const metadata: Metadata = {
  title: { absolute: "Panel de operaciones y ganancia real | ClicKonversion" },
  description: "Pedidos, facturas, cobros y costos en un solo panel conectado a tu facturador, con la ganancia real por operación. Informe CEO cada mañana por WhatsApp.",
  alternates: { canonical: url },
  openGraph: {
    title: "Mira cuánto ganas de verdad en cada operación",
    description: "Pedidos, facturas, cobros y costos en un solo panel conectado a tu facturador, con la ganancia real por operación. Informe CEO cada mañana por WhatsApp.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <PanelPage />
}
