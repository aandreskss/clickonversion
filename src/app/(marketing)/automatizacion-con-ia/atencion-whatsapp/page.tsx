import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/atencion-whatsapp`

export const metadata: Metadata = {
  title: { absolute: "Atención y ventas por WhatsApp con IA | ClicKonversion" },
  description:
    "Responde cotizaciones, agenda citas y pasa a una persona cuando hace falta. Atención 24/7 por WhatsApp para tu empresa.",
  alternates: { canonical: url },
  openGraph: {
    title: "Ventas y atención por WhatsApp: tu cliente siempre recibe respuesta",
    description:
      "Responde cotizaciones, agenda citas y pasa a una persona cuando hace falta. Atención 24/7 por WhatsApp para tu empresa.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="ai">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Automatización con IA", item: "/automatizacion-con-ia" }, { name: "Atención y ventas (WhatsApp)" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        /{" "}
        <Link href="/automatizacion-con-ia" style={{ color: "#FE5C02", textDecoration: "none" }}>Automatización con IA</Link>{" "}
        / Atención y ventas (WhatsApp)
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#FFDCC7", borderRadius: 999, padding: "6px 14px", marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#25D366", display: "inline-block" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#010E25" }}>EN LÍNEA · Ventas y atención (WhatsApp)</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Tu cliente siempre recibe respuesta, a cualquier hora
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Un trabajador de IA que responde por WhatsApp con tus precios reales, cotiza, agenda y pasa a una persona
            cuando la situación lo requiere. Nunca deja un mensaje sin atender. Reporta a: ti.
          </p>
          <a
            href={waLink("Hola, quiero el trabajador de atención y ventas por WhatsApp")}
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
              { title: "Responde y cotiza con tus precios", body: "Tiene cargados tus productos, servicios y precios. Da cotizaciones correctas desde el primer mensaje." },
              { title: "Agenda citas y reuniones", body: "Ofrece horarios disponibles y confirma directamente en tu calendario. Sin idas y venidas." },
              { title: "Pasa a una persona cuando hace falta", body: "Cuando la conversación lo requiere — una queja, una negociación, una situación especial — avisa a tu equipo y transfiere el chat." },
              { title: "Registra cada conversación", body: "Cada chat queda en el panel con el historial, el estado y lo que acordó con el cliente." },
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
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#FFF8F0", marginBottom: 8 }}>
            A ti te atiende una persona. A tu cliente, tu equipo digital.
          </h2>
          <p style={{ fontSize: 15, color: "#C8C5BF", lineHeight: 1.6, marginBottom: 24 }}>
            El trabajador de atención maneja el volumen; tu equipo humano se concentra en los casos que requieren
            criterio, empatía o negociación.
          </p>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#FFF8F0", marginBottom: 16 }}>Lo que nunca hace solo</h3>
          {["Ofrecer descuentos o condiciones especiales.", "Responder si la situación requiere criterio humano.", "Comprometer entregas fuera del catálogo definido."].map((r) => (
            <div key={r} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "14px 0", color: "#C8C5BF", fontSize: 14, display: "flex", gap: 10 }}>
              <span style={{ color: "#FE5C02" }}>→</span> {r}
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#FFDCC7", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 16 }}>
            ¿Cuántos mensajes quedan sin respuesta cuando tu equipo está ocupado?
          </h2>
          <a
            href={waLink("Hola, quiero el trabajador de atención y ventas por WhatsApp")}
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
