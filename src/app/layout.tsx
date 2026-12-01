import type { Metadata, Viewport } from "next"
import { Inter, Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono, Outfit, Caveat } from "next/font/google"
import Script from "next/script"
import { CartProvider } from "@/components/shop/cart-provider"
import { Providers } from "@/components/providers"
import "./globals.css"
import "./brand.css"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-serif",
  style: ["normal", "italic"],
  weight: "400",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700"],
})

// Marca v4 (manual de identidad): Outfit = la voz, Caveat = la mano
const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
})

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
  weight: ["500", "700"],
})

const siteUrl   = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const gscVerify = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
// Validate GA ID format to prevent injection via env var
const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? ""
const gaId = /^G-[A-Z0-9]{4,12}$/.test(rawGaId) ? rawGaId : undefined

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${siteUrl}/#organization`,
      name: "ClicKonversion",
      url: siteUrl,
      description: "Automatizamos empresas con trabajadores de IA: contabilidad, operaciones, atención por WhatsApp y marketing, con un panel que muestra la ganancia real de cada operación. También ofrecemos SEO técnico, local y on-page, y gestión de Meta Ads y Google Ads para empresas de LATAM y España.",
      logo: { "@type": "ImageObject", url: `${siteUrl}/brand/clickonversion-logo-color.svg` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Valencia",
        addressRegion: "Carabobo",
        addressCountry: "VE",
      },
      areaServed: [
        { "@type": "Country", name: "Venezuela" },
        { "@type": "Country", name: "Colombia" },
        { "@type": "Country", name: "Mexico" },
        { "@type": "Country", name: "Spain" },
        { "@type": "Country", name: "United States" },
      ],
      serviceType: [
        "Automatización con IA para empresas", "Trabajadores de IA", "Panel de operaciones",
        "SEO técnico", "SEO local", "SEO on-page",
        "Meta Ads", "Google Ads", "API de conversiones",
        "Atención por WhatsApp con IA",
      ],
      knowsAbout: [
        "Automatización empresarial con IA", "Agentes de IA para empresas",
        "Panel de operaciones y ganancia real", "Informe CEO por WhatsApp",
        "SEO técnico", "SEO local Venezuela", "Posicionamiento en Google",
        "Meta Ads LATAM", "Google Ads", "API de conversiones de Meta",
        "WhatsApp Business Platform",
      ],
      founder: {
        "@type": "Person",
        name: "Arnaldo Casadiego",
        url: `${siteUrl}/about/arnaldo`,
        sameAs: "https://www.linkedin.com/in/arnaldocasadiego/",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@clickonversion.com",
        contactType: "customer support",
        availableLanguage: ["Spanish", "English"],
      },
      sameAs: [
        "https://www.linkedin.com/in/arnaldocasadiego/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "ClicKonversion",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
}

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${outfit.variable} ${caveat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-inter, var(--font-sans))" }}>
        <Providers>
        <CartProvider>
        {children}
        </CartProvider>
        </Providers>

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script
              id="gtag-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{send_page_view:true});`,
              }}
            />
            {/* WhatsApp CTA click tracking — fires before the browser opens wa.me */}
            <Script
              id="wa-click-tracker"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `document.addEventListener('click',function(e){var el=e.target.closest('a[href*="wa.me"]');if(!el||typeof gtag!=='function')return;gtag('event','whatsapp_click',{event_category:'engagement',event_label:el.textContent.trim().slice(0,100),page_location:window.location.href,page_title:document.title});});`,
              }}
            />
          </>
        )}
      </body>
    </html>
  )
}
