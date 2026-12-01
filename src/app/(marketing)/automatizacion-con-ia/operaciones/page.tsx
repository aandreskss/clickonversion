import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/operaciones`

export const metadata: Metadata = {
  title: { absolute: "Seguimiento automático de pedidos con IA | ClicKonversion" },
  description:
    "Un trabajador de IA avisa a cada cliente el estado de su pedido o servicio y te alerta cuando algo se atrasa.",
  alternates: { canonical: url },
  openGraph: {
    title: "Tu cliente sabe en qué va su pedido sin escribirte",
    description:
      "Un trabajador de IA avisa a cada cliente el estado de su pedido o servicio y te alerta cuando algo se atrasa.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="ai">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Automatización con IA", item: "/automatizacion-con-ia" }, { name: "Operaciones y seguimiento" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        /{" "}
        <Link href="/automatizacion-con-ia" style={{ color: "#FE5C02", textDecoration: "none" }}>Automatización con IA</Link>{" "}
        / Operaciones y seguimiento
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#D3F2E3", borderRadius: 999, padding: "6px 14px", marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#25D366", display: "inline-block" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#010E25" }}>EN LÍNEA · Operaciones y seguimiento</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Tu cliente sabe en qué va su pedido sin escribirte
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Un trabajador de IA que sigue cada pedido o servicio, avisa al cliente en cada cambio de estado y te alerta
            cuando algo se atrasa o falta. Reporta a: ti.
          </p>
          <a
            href={waLink("Hola, quiero automatizar el seguimiento de mis pedidos")}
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
              { title: "Sigue cada pedido o servicio", body: "Monitorea el estado de cada trabajo activo y detecta cuando algo cambia o se queda parado." },
              { title: "Avisa al cliente en cada paso", body: "Envía actualizaciones automáticas por WhatsApp cuando el estado cambia. Sin que nadie tenga que escribirlas." },
              { title: "Pide lo que falta", body: "Si un pedido necesita un documento, una confirmación o un pago, lo solicita directamente al cliente o al equipo." },
              { title: "Alerta cuando algo se atrasa", body: "Te notifica de pedidos que llevan más tiempo del esperado, antes de que el cliente tenga que preguntar." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#D3F2E3", borderRadius: 20, padding: "24px 20px" }}>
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
          {["Cambiar fechas de entrega comprometidas con el cliente.", "Autorizar devoluciones o descuentos.", "Reasignar un trabajo a otro equipo sin confirmación."].map((r) => (
            <div key={r} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "14px 0", color: "#C8C5BF", fontSize: 14, display: "flex", gap: 10 }}>
              <span style={{ color: "#FE5C02" }}>→</span> {r}
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#D3F2E3", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 16 }}>
            ¿Cuántos clientes preguntan "¿cómo va mi pedido?" cada día?
          </h2>
          <a
            href={waLink("Hola, quiero el trabajador de operaciones y seguimiento")}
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
