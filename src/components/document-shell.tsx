import { Inter, Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono, Outfit, Caveat } from "next/font/google"
import Script from "next/script"
import { CartProvider } from "@/components/shop/cart-provider"
import { Providers } from "@/components/providers"
import type { HtmlLang } from "@/lib/html-lang"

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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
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

const fontClass = `${inter.variable} ${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${outfit.variable} ${caveat.variable}`

/**
 * The `<html>` document. `lang` comes from the root layout of the route:
 * Spanish for the site, pt-BR for articles whose `lang` is Portuguese.
 */
export function DocumentShell({ lang, children }: { lang: HtmlLang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={fontClass}>
      <body style={{ fontFamily: "var(--font-inter, var(--font-sans))" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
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
