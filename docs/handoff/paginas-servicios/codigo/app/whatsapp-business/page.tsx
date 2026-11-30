import type { Metadata } from "next"
import { WhatsappBusinessPage } from "@/components/brand/svc/whatsapp-business-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/servicios/whatsapp-business`

export const metadata: Metadata = {
  title: { absolute: "WhatsApp Business API: alta oficial sin perder tu número | ClicKonversion" },
  description: "Alta completa de la API oficial de WhatsApp Business: verificación en Meta, cuenta WABA, número en coexistencia con la app, plantillas y plataforma. Desde $120.",
  alternates: { canonical: url },
  openGraph: {
    title: "WhatsApp Business API sin perder tu número",
    description: "Alta completa de la API oficial de WhatsApp Business: verificación en Meta, cuenta WABA, número en coexistencia con la app, plantillas y plataforma. Desde $120.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return <WhatsappBusinessPage />
}
