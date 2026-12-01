import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/seo/on-page`

export const metadata: Metadata = {
  title: { absolute: "SEO on-page y contenido que posiciona | ClicKonversion" },
  description:
    "Páginas y artículos optimizados para Google y ChatGPT. Contenido que responde lo que tu cliente busca y lleva a una acción.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO on-page: que tus páginas posicionen y conviertan",
    description:
      "Páginas y artículos optimizados para Google y ChatGPT. Contenido que responde lo que tu cliente busca y lleva a una acción.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "SEO", item: "/seo" }, { name: "On-page y contenido" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        / <Link href="/seo" style={{ color: "#FE5C02", textDecoration: "none" }}>SEO</Link>{" "}
        / On-page y contenido
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFDCC7", marginBottom: 20 }}>
            SEO on-page y contenido
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Que tus páginas posicionen y conviertan
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Optimizamos cada página para las búsquedas que hacen tus clientes. Y creamos artículos y guías que posicionan
            en Google y aparecen en las respuestas de ChatGPT — con CTAs que llevan a WhatsApp.
          </p>
          <a
            href={waLink("Hola, quiero mejorar el SEO on-page de mi web")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Ver cómo lo hacemos →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué incluye</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "Investigación de palabras clave", body: "Encontramos qué buscan exactamente tus clientes en LATAM y España, con volumen real y dificultad." },
              { title: "Optimización de páginas existentes", body: "Titles, H1, meta descriptions, contenido y enlazado interno ajustados para cada búsqueda objetivo." },
              { title: "Artículos y guías para el blog", body: "Contenido que responde las preguntas de tu cliente, posiciona en Google y aparece en AI Overviews." },
              { title: "Enlazado interno estratégico", body: "Conectamos tus páginas para que la autoridad fluya hacia las más importantes y el usuario navegue mejor." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#FFDCC7", borderRadius: 20, padding: "24px 20px" }}>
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
            ¿Tus páginas de servicio posicionan para lo que cobras?
          </h2>
          <a
            href={waLink("Hola, quiero revisar el SEO on-page de mis páginas")}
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
