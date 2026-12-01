import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/seo/tecnico`

export const metadata: Metadata = {
  title: { absolute: "SEO técnico y auditoría web | ClicKonversion" },
  description:
    "Velocidad, rastreo, Core Web Vitals, schema markup y estructura. La base técnica que Google necesita para indexarte y posicionarte.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO técnico: que Google pueda leer, rastrear e indexar tu web",
    description:
      "Velocidad, rastreo, Core Web Vitals, schema markup y estructura. La base técnica que Google necesita para indexarte y posicionarte.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "SEO", item: "/seo" }, { name: "SEO técnico" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        / <Link href="/seo" style={{ color: "#FE5C02", textDecoration: "none" }}>SEO</Link>{" "}
        / SEO técnico
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#D6EBFF", marginBottom: 20 }}>
            SEO técnico
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Que Google pueda leer, rastrear e indexar tu web
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Sin una base técnica correcta, el mejor contenido no posiciona. Auditamos tu sitio y corregimos todo lo
            que bloquea a Google para mostrarte.
          </p>
          <a
            href={waLink("Hola, quiero una auditoría SEO técnica de mi web")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Auditoría gratis →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué revisamos y corregimos</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "Velocidad y Core Web Vitals", body: "LCP, CLS, INP. Los indicadores que Google usa para saber si tu web le da buena experiencia al usuario." },
              { title: "Rastreo e indexación", body: "Robots.txt, sitemap, páginas bloqueadas, canónicas mal configuradas y errores de crawl." },
              { title: "Estructura y arquitectura", body: "URLs limpias, jerarquía de headings, enlaces internos y profundidad de navegación." },
              { title: "Schema markup y datos estructurados", body: "JSON-LD para que Google y ChatGPT entiendan quién eres, qué ofreces y dónde estás." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#D6EBFF", borderRadius: 20, padding: "24px 20px" }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#010E25", marginBottom: 10 }}>{t.title}</h3>
                <p style={{ fontSize: 13, color: "#3A3B40", lineHeight: 1.6 }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#010E25", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            ¿Sabes qué está bloqueando tu indexación?
          </h2>
          <a
            href={waLink("Hola, quiero una auditoría SEO técnica")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Hablemos →
          </a>
          <p style={{ marginTop: 20 }}>
            <Link href="/seo" style={{ color: "#C8C5BF", fontSize: 13, textDecoration: "underline" }}>← Volver a SEO</Link>
          </p>
        </div>
      </section>
    </MarketingLayout>
  )
}
