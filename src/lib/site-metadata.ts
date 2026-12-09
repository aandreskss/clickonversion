import type { Metadata, Viewport } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const gscVerify = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION

/** Shared document metadata. Each root layout re-exports this so titles keep the same template. */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ClicKonversion — Agencia de marketing digital para LATAM y el mundo",
    template: "%s | ClicKonversion",
  },
  description:
    "Agencia de marketing digital desde Venezuela. SEO local y técnico, Meta Ads y Google Ads, agentes de IA para WhatsApp. Atendemos Venezuela, LATAM y España.",
  keywords: [
    "agencia marketing digital Venezuela",
    "SEO local Venezuela",
    "Meta Ads LATAM",
    "Google Ads Venezuela",
    "agentes IA WhatsApp",
    "automatización WhatsApp negocios",
    "WhatsApp Business API",
    "SEO técnico",
    "marketing digital LATAM",
  ],
  authors: [{ name: "ClicKonversion" }],
  creator: "ClicKonversion",
  openGraph: {
    type: "website",
    locale: "es_419",
    url: siteUrl,
    siteName: "ClicKonversion",
    title: "ClicKonversion — Agencia de marketing digital para LATAM y el mundo",
    description:
      "SEO, Meta Ads y Google Ads, agentes de IA para WhatsApp. Un equipo desde Venezuela que atiende LATAM y España. Hablas con nosotros, no con un ticket.",
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, alt: "ClicKonversion — Agencia de marketing digital para LATAM" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClicKonversion — Agencia de marketing digital para LATAM y el mundo",
    description: "SEO, Meta Ads, Google Ads y agentes de IA para WhatsApp. Desde Venezuela para LATAM y España.",
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  ...(gscVerify ? { verification: { google: gscVerify } } : {}),
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#010E25",
}
