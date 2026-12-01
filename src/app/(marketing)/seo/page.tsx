import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import { waLink } from "@/lib/whatsapp"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/seo`

export const metadata: Metadata = {
  title: { absolute: "Agencia SEO en Venezuela para LATAM | ClicKonversion" },
  description:
    "Auditoría técnica, Google Business Profile, contenido y visibilidad en ChatGPT. Reportes que entiendes.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO técnico, local y on-page que trae clientes",
    description:
      "Auditoría técnica, Google Business Profile, contenido y visibilidad en ChatGPT. Reportes que entiendes.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const SEO_SERVICES = [
  {
    title: "SEO técnico",
    description: "Velocidad, rastreo, estructura y Core Web Vitals. La base que Google necesita para indexarte bien.",
    color: "#D6EBFF",
    href: "/seo/tecnico",
  },
  {
    title: "SEO local",
    description: "Google Business Profile optimizado para aparecer cuando buscan lo tuyo cerca.",
    color: "#D3F2E3",
    href: "/seo/local",
  },
  {
    title: "SEO on-page y contenido",
    description: "Páginas y artículos que posicionan en Google y aparecen en las respuestas de ChatGPT.",
    color: "#FFDCC7",
    href: "/seo/on-page",
  },
]

const svc = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO técnico, local y on-page",
  serviceType: "SEO",
  description: "Auditoría técnica, Google Business Profile, contenido y visibilidad en ChatGPT y AI Overviews para empresas de LATAM y España.",
  provider: { "@type": "Organization", name: "ClicKonversion", url: svc },
  areaServed: [
    { "@type": "Country", name: "Venezuela" },
    { "@type": "Country", name: "Colombia" },
    { "@type": "Country", name: "Mexico" },
    { "@type": "Country", name: "Spain" },
    { "@type": "Country", name: "United States" },
  ],
  url: `${svc}/seo`,
}

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "SEO" }]} />
      {/* Breadcrumb */}
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link> / SEO
      </nav>

      {/* Hero */}
      <section style={{ background: "#010E25", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--ck-mono, monospace)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#D6EBFF",
              marginBottom: 20,
            }}
          >
            SEO
          </p>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 50px)",
              fontWeight: 800,
              color: "#FFF8F0",
              lineHeight: 1.15,
              marginBottom: 24,
            }}
          >
            SEO técnico, local y on-page que trae clientes
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 600, margin: "0 auto 40px" }}>
            Posicionamos tu web en Google con auditoría técnica, contenido y autoridad. Y la preparamos para aparecer
            también en las respuestas de ChatGPT y los AI Overviews. Resultados medidos, reportes que entiendes.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href={waLink("Hola, quiero una auditoría SEO gratis")}
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
            >
              Auditoría gratis →
            </a>
            <Link
              href="#servicios"
              style={{ background: "transparent", color: "#FFF8F0", border: "1.5px solid #FFF8F0", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
            >
              Ver servicios ↓
            </Link>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 40 }}>
            Los tres pilares del SEO
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {SEO_SERVICES.map((s) => (
              <Link key={s.href} href={s.href} style={{ textDecoration: "none" }}>
                <div
                  style={{
                    background: s.color,
                    borderRadius: 20,
                    padding: "32px 28px",
                    height: "100%",
                  }}
                >
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#010E25", marginBottom: 12 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "#3A3B40", lineHeight: 1.6, marginBottom: 20 }}>{s.description}</p>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#010E25" }}>Saber más →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Por qué funciona */}
      <section style={{ background: "#fff", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 40 }}>
            Lo que medimos, no solo lo que hacemos
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            <div>
              <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 32, fontWeight: 800, color: "#FE5C02", marginBottom: 8 }}>+8 años</p>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>en posicionamiento orgánico para empresas de LATAM, España y EE. UU.</p>
            </div>
            <div>
              <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 32, fontWeight: 800, color: "#FE5C02", marginBottom: 8 }}>Reportes reales</p>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>Clics, impresiones, posición promedio y conversiones — sin métricas de vanidad.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#010E25", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            ¿Tu web aparece cuando te buscan?
          </h2>
          <p style={{ fontSize: 16, color: "#C8C5BF", marginBottom: 32, lineHeight: 1.6 }}>
            Revisamos tu sitio gratis y te decimos qué está bloqueando tu visibilidad.
          </p>
          <a
            href={waLink("Hola, quiero una auditoría SEO gratis de mi web")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "16px 32px", borderRadius: 999, fontSize: 16, fontWeight: 700, textDecoration: "none" }}
          >
            Pedir auditoría gratis →
          </a>
        </div>
      </section>
    </MarketingLayout>
  )
}
