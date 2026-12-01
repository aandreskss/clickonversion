import type { Metadata } from "next"
import { AtencionWhatsappPage } from "@/components/brand/ia/atencion-whatsapp-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/atencion-whatsapp`

export const metadata: Metadata = {
  title: { absolute: "Atención y ventas por WhatsApp con IA | ClicKonversion" },
  description: "Responde y cotiza con tus precios, agenda citas en tu calendario y pasa a una persona cuando hace falta. Atención 24/7 por WhatsApp para tu empresa.",
  alternates: { canonical: url },
  openGraph: {
    title: "Tu cliente siempre recibe respuesta por WhatsApp, a cualquier hora",
    description: "Responde y cotiza con tus precios, agenda citas en tu calendario y pasa a una persona cuando hace falta. Atención 24/7 por WhatsApp para tu empresa.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <AtencionWhatsappPage />
}
