import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import { waLink } from "@/lib/whatsapp"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/publicidad/meta-ads`

export const metadata: Metadata = {
  title: { absolute: "Meta Ads a WhatsApp para pymes | ClicKonversion" },
  description:
    "Campañas, creativos y API de conversiones bien configurada. Revisión gratis de tu cuenta.",
  alternates: { canonical: url },
  openGraph: {
    title: "Anuncios en Meta que terminan en un chat de WhatsApp",
    description:
      "Campañas, creativos y API de conversiones bien configurada. Revisión gratis de tu cuenta.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const svc = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Meta Ads — campañas click to WhatsApp",
  serviceType: "Publicidad en redes sociales",
  description: "Gestión de campañas en Facebook e Instagram con creativos, embudo completo y API de conversiones configurada. Especialidad: anuncios que terminan en un chat de WhatsApp.",
  provider: { "@type": "Organization", name: "ClicKonversion", url: svc },
  areaServed: [
    { "@type": "Country", name: "Venezuela" },
    { "@type": "Country", name: "Colombia" },
    { "@type": "Country", name: "Mexico" },
    { "@type": "Country", name: "Spain" },
  ],
  url: `${svc}/publicidad/meta-ads`,
}

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Meta Ads" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link> / Meta Ads
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFDCC7", marginBottom: 20 }}>
            Meta Ads
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Anuncios en Facebook e Instagram que terminan en un chat de WhatsApp
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Campañas con embudo completo, pruebas de creativos y API de conversiones bien configurada. El cliente hace
            clic y llega directo a tu WhatsApp, listo para comprar.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a
              href={waLink("Hola, quiero una revisión gratis de mi cuenta de Meta Ads")}
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
            >
              Revisión gratis de mi cuenta →
            </a>
          </div>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué incluye el servicio</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "Estrategia de campañas", body: "Objetivos, audiencias, presupuesto y estructura de cuenta diseñados para tu negocio, no para otra empresa." },
              { title: "Creativos y copywriting", body: "Imágenes, videos y textos probados. Rotamos variantes para saber qué funciona con tu audiencia real." },
              { title: "Campañas click to WhatsApp", body: "El anuncio lleva al usuario directo a tu WhatsApp. Menos pasos, más conversiones, más conversaciones reales." },
              { title: "API de conversiones configurada", body: "Medición correcta de lo que pasa después del clic: mensajes, ventas y leads, incluso cuando el píxel falla." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#FFDCC7", borderRadius: 20, padding: "24px 20px" }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#010E25", marginBottom: 10 }}>{t.title}</h3>
                <p style={{ fontSize: 13, color: "#3A3B40", lineHeight: 1.6 }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#010E25", padding: "56px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#FFF8F0", marginBottom: 24 }}>
            ¿Tu cuenta de anuncios está bien configurada?
          </h2>
          <p style={{ fontSize: 15, color: "#C8C5BF", lineHeight: 1.6, marginBottom: 32 }}>
            Revisamos gratis tu cuenta de Meta Ads y te decimos qué está bloqueando tus resultados: píxel mal instalado,
            audiencias frías, creativos que no rotan, API de conversiones sin configurar.
          </p>
          <a
            href={waLink("Hola, quiero la revisión gratis de mi cuenta de Meta Ads")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Pedir revisión gratis →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFDCC7", padding: "56px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", gap: 24, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#010E25", marginBottom: 8 }}>¿También necesitas medir mejor?</h3>
            <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6, marginBottom: 12 }}>
              Configuramos la API de conversiones de Meta para que tus datos lleguen completos.
            </p>
            <Link href="/publicidad/api-de-conversiones" style={{ color: "#010E25", fontSize: 14, fontWeight: 700, textDecoration: "underline" }}>
              Ver configuración de medición →
            </Link>
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#010E25", marginBottom: 8 }}>¿También usas Google Ads?</h3>
            <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6, marginBottom: 12 }}>
              Gestionamos ambas plataformas con una sola estrategia de medición.
            </p>
            <Link href="/publicidad/google-ads" style={{ color: "#010E25", fontSize: 14, fontWeight: 700, textDecoration: "underline" }}>
              Ver Google Ads →
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  )
}
