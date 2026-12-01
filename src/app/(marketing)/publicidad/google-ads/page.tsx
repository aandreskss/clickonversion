import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/publicidad/google-ads`

export const metadata: Metadata = {
  title: { absolute: "Google Ads para pymes en LATAM | ClicKonversion" },
  description:
    "Campañas de búsqueda y Performance Max que traen clientes listos para comprar. Con medición de conversiones correctamente configurada.",
  alternates: { canonical: url },
  openGraph: {
    title: "Google Ads: que te encuentren cuando ya están buscando",
    description:
      "Campañas de búsqueda y Performance Max que traen clientes listos para comprar. Con medición de conversiones correctamente configurada.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Google Ads" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link> / Google Ads
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#D6EBFF", marginBottom: 20 }}>
            Google Ads
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Que te encuentren cuando ya están buscando lo que ofreces
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Campañas de búsqueda en Google con estructura correcta, palabras clave reales y medición de conversiones
            configurada. Sin gastar en clics que no llegan a comprarte.
          </p>
          <a
            href={waLink("Hola, quiero revisar mi cuenta de Google Ads")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Revisar mi cuenta gratis →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué incluye</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "Estructura de cuenta y campañas", body: "Grupos de anuncios bien organizados por intención. No todo mezclado en una campaña que gasta sin control." },
              { title: "Investigación de palabras clave", body: "Términos que usa tu cliente real, con el volumen y la intención correcta. Excluimos lo que no convierte." },
              { title: "Anuncios de búsqueda responsivos", body: "Textos que responden exactamente lo que el usuario escribió y llevan a una página que sí convierte." },
              { title: "Seguimiento de conversiones", body: "Configuramos llamadas, mensajes de WhatsApp, formularios y ventas como conversiones reales, no solo clics." },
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
            ¿Cuánto pagas por clic y cuántos de esos clics compran?
          </h2>
          <a
            href={waLink("Hola, quiero revisar mi cuenta de Google Ads")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Hablemos →
          </a>
          <p style={{ marginTop: 20 }}>
            <Link href="/publicidad/meta-ads" style={{ color: "#C8C5BF", fontSize: 13, textDecoration: "underline" }}>
              También gestionamos Meta Ads →
            </Link>
          </p>
        </div>
      </section>
    </MarketingLayout>
  )
}
