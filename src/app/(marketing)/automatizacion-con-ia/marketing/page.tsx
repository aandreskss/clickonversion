import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/marketing`

export const metadata: Metadata = {
  title: { absolute: "Trabajador de IA para marketing: calendario, piezas y reportes | ClicKonversion" },
  description:
    "Arma el calendario de publicaciones, redacta piezas y reporta leads y costo por lead. Marketing sin depender de que alguien tenga tiempo.",
  alternates: { canonical: url },
  openGraph: {
    title: "Marketing que no para cuando tu equipo está ocupado",
    description:
      "Arma el calendario de publicaciones, redacta piezas y reporta leads y costo por lead. Marketing sin depender de que alguien tenga tiempo.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="ai">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Automatización con IA", item: "/automatizacion-con-ia" }, { name: "Marketing" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        /{" "}
        <Link href="/automatizacion-con-ia" style={{ color: "#FE5C02", textDecoration: "none" }}>Automatización con IA</Link>{" "}
        / Marketing
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#D6EBFF", borderRadius: 999, padding: "6px 14px", marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#25D366", display: "inline-block" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#010E25" }}>EN LÍNEA · Marketing</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Marketing que no para cuando tu equipo está ocupado
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Un trabajador de IA que arma el calendario de publicaciones, redacta piezas de contenido y te reporta cuántos
            leads entraron y a qué costo. Reporta a: ti.
          </p>
          <a
            href={waLink("Hola, quiero el trabajador de IA para marketing")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Quiero este trabajador →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué hace este trabajador</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "Arma el calendario de publicaciones", body: "Organiza qué publicar, cuándo y en qué canal, basado en tus objetivos y en lo que ha funcionado." },
              { title: "Redacta piezas de contenido", body: "Genera textos para redes sociales, correos y anuncios en el tono de tu marca. Tú los revisas antes de publicar." },
              { title: "Reporta leads y costo por lead", body: "Consolida cuántos contactos llegaron, desde qué canal y cuánto costó cada uno. Sin armar el reporte a mano." },
              { title: "Propone ajustes de campaña", body: "Cuando un canal baja su rendimiento, te lo avisa con datos y propone qué cambiar." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#D6EBFF", borderRadius: 20, padding: "24px 20px" }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#010E25", marginBottom: 10 }}>{t.title}</h3>
                <p style={{ fontSize: 13, color: "#3A3B40", lineHeight: 1.6 }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#010E25", padding: "56px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#FFF8F0", marginBottom: 24 }}>Lo que nunca hace solo</h2>
          {["Publicar sin que tú revises el contenido primero.", "Comprometer presupuesto publicitario.", "Cambiar el tono o la estrategia de marca sin tu aprobación."].map((r) => (
            <div key={r} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "14px 0", color: "#C8C5BF", fontSize: 14, display: "flex", gap: 10 }}>
              <span style={{ color: "#FE5C02" }}>→</span> {r}
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#D6EBFF", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 16 }}>
            ¿Cuántas semanas lleva sin publicarse nada porque nadie tuvo tiempo?
          </h2>
          <a
            href={waLink("Hola, quiero el trabajador de marketing con IA")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#010E25", color: "#FFF8F0", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Hablemos →
          </a>
          <p style={{ marginTop: 20 }}>
            <Link href="/automatizacion-con-ia" style={{ color: "#010E25", fontSize: 13, textDecoration: "underline" }}>
              ← Ver todos los trabajadores
            </Link>
          </p>
        </div>
      </section>
    </MarketingLayout>
  )
}
