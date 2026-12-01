import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/publicidad/api-de-conversiones`

export const metadata: Metadata = {
  title: { absolute: "API de conversiones Meta y Google: configuración y medición | ClicKonversion" },
  description:
    "Configuramos la API de conversiones de Meta y Google Ads para que tus datos de ventas y leads lleguen completos. Medición real, decisiones correctas.",
  alternates: { canonical: url },
  openGraph: {
    title: "API de conversiones: que tus datos lleguen completos",
    description:
      "Configuramos la API de conversiones de Meta y Google Ads para que tus datos de ventas y leads lleguen completos. Medición real, decisiones correctas.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "API de conversiones" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link> / API de conversiones
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#D6EBFF", marginBottom: 20 }}>
            Medición y API de conversiones
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Que tus datos de ventas lleguen completos a Meta y Google
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            El píxel solo ya no es suficiente. Configuramos la API de conversiones del lado del servidor para que los
            datos lleguen aunque el usuario bloquee cookies, use iOS 14+ o navegue en modo privado.
          </p>
          <a
            href={waLink("Hola, quiero configurar la API de conversiones correctamente")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Revisar mi medición →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Por qué el píxel solo no es suficiente</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "28px 24px", border: "1.5px solid #EFE3D6" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#999", marginBottom: 12 }}>Solo con el píxel</p>
              {["Bloqueado por adblockers", "Pérdida de datos con iOS 14+", "No registra conversiones offline", "El algoritmo aprende con datos incompletos"].map((t) => (
                <div key={t} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, color: "#555" }}>
                  <span style={{ color: "#ccc" }}>✕</span> {t}
                </div>
              ))}
            </div>
            <div style={{ background: "#D6EBFF", borderRadius: 20, padding: "28px 24px" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#010E25", marginBottom: 12 }}>Con la API de conversiones</p>
              {["Datos directos desde el servidor", "Funciona con iOS 14+ y adblockers", "Registra ventas de WhatsApp y CRM", "El algoritmo optimiza con datos reales"].map((t) => (
                <div key={t} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, color: "#010E25" }}>
                  <span style={{ color: "#FE5C02", fontWeight: 700 }}>✓</span> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "#fff", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué configuramos</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "API de conversiones de Meta", body: "Configuración server-side para que leads, mensajes y ventas lleguen a tu cuenta de Ads sin pérdida de datos." },
              { title: "GA4 y Google Ads", body: "Seguimiento de conversiones configurado en Google Tag Manager, con eventos correctos para cada acción." },
              { title: "Píxel + API en paralelo", body: "Configuramos deduplicación para que Meta no cuente dos veces la misma conversión." },
              { title: "Conversiones offline", body: "Si vendes por WhatsApp o en persona, conectamos esas ventas de vuelta a la campaña que las generó." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#FFF8F0", borderRadius: 20, padding: "24px 20px", border: "1.5px solid #EFE3D6" }}>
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
            ¿Estás optimizando campañas con datos incompletos?
          </h2>
          <a
            href={waLink("Hola, quiero revisar si la API de conversiones está bien configurada")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Revisar mi medición →
          </a>
        </div>
      </section>
    </MarketingLayout>
  )
}
