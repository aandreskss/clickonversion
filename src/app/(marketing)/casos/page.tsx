import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/casos`

export const metadata: Metadata = {
  title: { absolute: "Casos: resultados reales con clientes reales | ClicKonversion" },
  description:
    "Proyectos de automatización con IA, SEO y publicidad. Números reales, procesos concretos.",
  alternates: { canonical: url },
  openGraph: {
    title: "Casos de éxito: lo que hemos hecho y cuánto dio",
    description:
      "Proyectos de automatización con IA, SEO y publicidad. Números reales, procesos concretos.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const CASES = [
  {
    client: "Box To Go",
    service: "Automatización con IA",
    tag: "IA",
    color: "#E4DEFF",
    headline: "Panel de operaciones y seguimiento automático de embarques",
    description:
      "Empresa de logística en República Dominicana. Implementamos el Panel de operaciones con seguimiento automático de pedidos y el Informe CEO diario por WhatsApp.",
    metric: "[•••] pedidos/mes sin errores manuales",
    placeholder: true,
  },
]

const SERVICES_FILTER = ["Todos", "IA", "SEO", "Publicidad"]

export default function Page() {
  return (
    <MarketingLayout active="casos">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Casos" }]} />
      {/* Breadcrumb */}
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link> / Casos
      </nav>

      {/* Hero */}
      <section style={{ background: "#010E25", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--ck-mono, monospace)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#E4DEFF",
              marginBottom: 20,
            }}
          >
            Casos
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 20 }}>
            Lo que hemos hecho y cuánto dio
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7 }}>
            Resultados reales con empresas reales. Automatización con IA, SEO y publicidad.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section style={{ background: "#FFF8F0", padding: "24px", borderBottom: "1px solid #EFE3D6" }}>
        <div style={{ maxWidth: 920, margin: "0 auto", display: "flex", gap: 10, flexWrap: "wrap" }}>
          {SERVICES_FILTER.map((f) => (
            <span
              key={f}
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 600,
                background: f === "Todos" ? "#010E25" : "transparent",
                color: f === "Todos" ? "#FFF8F0" : "#010E25",
                border: "1.5px solid #010E25",
                cursor: "pointer",
              }}
            >
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Cases grid */}
      <section style={{ background: "#FFF8F0", padding: "56px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {CASES.map((c) => (
            <div
              key={c.client}
              style={{
                background: c.color,
                borderRadius: 24,
                padding: "32px 28px",
                position: "relative",
              }}
            >
              {c.placeholder && (
                <span
                  style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    background: "rgba(0,0,0,0.1)",
                    borderRadius: 999,
                    padding: "3px 10px",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "#010E25",
                    textTransform: "uppercase",
                  }}
                >
                  Pronto
                </span>
              )}
              <div
                style={{
                  display: "inline-block",
                  background: "#010E25",
                  color: "#FFF8F0",
                  padding: "3px 10px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 700,
                  marginBottom: 16,
                }}
              >
                {c.service}
              </div>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: "#010E25", marginBottom: 12, lineHeight: 1.2 }}>
                {c.client}
              </h2>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#010E25", marginBottom: 12, lineHeight: 1.4 }}>
                {c.headline}
              </h3>
              <p style={{ fontSize: 13, color: "#3A3B40", lineHeight: 1.6, marginBottom: 20 }}>{c.description}</p>
              <p
                style={{
                  fontFamily: "var(--ck-mono, monospace)",
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#010E25",
                  borderTop: "1px solid rgba(0,0,0,0.1)",
                  paddingTop: 16,
                }}
              >
                {c.metric}
              </p>
            </div>
          ))}

          {/* Placeholder card */}
          <div
            style={{
              background: "#fff",
              borderRadius: 24,
              padding: "32px 28px",
              border: "2px dashed #EFE3D6",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              minHeight: 280,
            }}
          >
            <p style={{ fontSize: 32, marginBottom: 12 }}>📊</p>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#010E25", marginBottom: 8 }}>
              Tu empresa podría ser el próximo caso
            </p>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, marginBottom: 20 }}>
              Cuéntanos qué proceso te quita más tiempo.
            </p>
            <a
              href={waLink("Hola, quiero hablar sobre automatización para mi empresa")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#010E25",
                color: "#FFF8F0",
                padding: "10px 20px",
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Hablemos →
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#010E25", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            ¿Quieres resultados como estos en tu empresa?
          </h2>
          <a
            href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "16px 32px", borderRadius: 999, fontSize: 16, fontWeight: 700, textDecoration: "none" }}
          >
            Pedir diagnóstico gratis →
          </a>
        </div>
      </section>
    </MarketingLayout>
  )
}
