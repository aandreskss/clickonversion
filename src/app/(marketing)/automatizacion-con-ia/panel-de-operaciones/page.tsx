import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/panel-de-operaciones`

export const metadata: Metadata = {
  title: { absolute: "Panel de operaciones y ganancia real | ClicKonversion" },
  description:
    "Pedidos, facturas, cobros y costos en un solo panel, conectado a tu facturador. Informe CEO cada mañana.",
  alternates: { canonical: url },
  openGraph: {
    title: "Mira cuánto ganas de verdad en cada operación",
    description:
      "Pedidos, facturas, cobros y costos en un solo panel, conectado a tu facturador. Informe CEO cada mañana.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="ai">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Automatización con IA", item: "/automatizacion-con-ia" }, { name: "Panel de operaciones" }]} />
      {/* Breadcrumb */}
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        /{" "}
        <Link href="/automatizacion-con-ia" style={{ color: "#FE5C02", textDecoration: "none" }}>Automatización con IA</Link>{" "}
        / Panel de operaciones
      </nav>

      {/* Hero */}
      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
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
            Panel de operaciones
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
            Mira cuánto ganas de verdad en cada operación
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 580, marginBottom: 40 }}>
            Un solo lugar con tus pedidos o servicios, facturas emitidas, cobros recibidos y la ganancia real de cada
            operación. Conectado a tu facturador y a tus herramientas actuales, sin que cambies nada.
          </p>
          <a
            href={waLink("Hola, quiero conocer el Panel de operaciones")}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#FE5C02",
              color: "#fff",
              padding: "14px 28px",
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Pedir demostración →
          </a>
        </div>
      </section>

      {/* Qué tiene */}
      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 40 }}>
            Lo que ves de un vistazo
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
            {[
              {
                icon: "📦",
                title: "Pedidos y servicios",
                body: "Estado actual de cada trabajo: qué falta, quién lo tiene y cuándo se entrega.",
              },
              {
                icon: "🧾",
                title: "Facturas emitidas",
                body: "Cruzadas automáticamente contra los cobros recibidos. Sin perseguir a nadie.",
              },
              {
                icon: "💰",
                title: "Cobros y cuentas vencidas",
                body: "Qué cobros entraron, cuáles están pendientes y cuáles llevan más días de lo acordado.",
              },
              {
                icon: "📊",
                title: "Ganancia real por operación",
                body: "Ingresos menos costos de cada trabajo. Sabes qué deja y qué no.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{ background: "#fff", borderRadius: 20, padding: "28px 24px" }}
              >
                <p style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</p>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#010E25", marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Informe CEO */}
      <section style={{ background: "#010E25", padding: "72px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            El Informe CEO llega cada mañana a WhatsApp
          </h2>
          <p style={{ fontSize: 16, color: "#C8C5BF", lineHeight: 1.7, marginBottom: 32 }}>
            A las 7:00 a.m. recibes un resumen con lo que pasó el día anterior: ventas, cobros, pedidos atrasados,
            alertas y un resumen de lo que hizo cada trabajador. Sin abrir el panel, ya sabes cómo va tu negocio.
          </p>
          {/* WhatsApp mockup */}
          <div
            style={{
              background: "#0D1B2A",
              borderRadius: 20,
              padding: "24px",
              maxWidth: 420,
              fontFamily: "var(--ck-mono, monospace)",
              fontSize: 13,
            }}
          >
            <p style={{ color: "#25D366", fontWeight: 700, marginBottom: 12 }}>ClicKonversion · Informe CEO · 7:00 AM</p>
            <div
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: 12,
                padding: "16px",
                color: "#FFF8F0",
                lineHeight: 1.8,
                fontSize: 12,
              }}
            >
              <p>📦 Pedidos activos: [•••]</p>
              <p>✅ Entregados ayer: [•••]</p>
              <p>🧾 Facturado ayer: $[•••]</p>
              <p>💰 Cobrado ayer: $[•••]</p>
              <p>⚠️ Cobros vencidos: [•••]</p>
              <p style={{ marginTop: 12, color: "#C8C5BF" }}>— Contabilidad: [resumen de tareas]</p>
              <p style={{ color: "#C8C5BF" }}>— Operaciones: [resumen de tareas]</p>
            </div>
            <p style={{ color: "#555", fontSize: 11, marginTop: 8 }}>Ejemplo con datos ficticios</p>
          </div>
        </div>
      </section>

      {/* Conexiones */}
      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 12 }}>
            Se conecta a lo que ya usas
          </h2>
          <p style={{ fontSize: 16, color: "#555", lineHeight: 1.6, marginBottom: 32 }}>
            No cambias tus herramientas. El panel se conecta a ellas y consolida todo en un solo lugar.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["Facturador", "Google Sheets", "WhatsApp Business", "CRM", "Correo", "Drive"].map((tool) => (
              <span
                key={tool}
                style={{
                  background: "#010E25",
                  color: "#FFF8F0",
                  padding: "8px 16px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#E4DEFF", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 16 }}>
            ¿Quieres ver el panel funcionando con tus datos?
          </h2>
          <a
            href={waLink("Hola, quiero una demo del Panel de operaciones")}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#010E25",
              color: "#FFF8F0",
              padding: "14px 28px",
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Pedir demo →
          </a>
        </div>
      </section>
    </MarketingLayout>
  )
}
