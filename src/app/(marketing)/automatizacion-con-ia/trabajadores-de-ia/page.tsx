import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/trabajadores-de-ia`

export const metadata: Metadata = {
  title: { absolute: "Trabajadores de IA para empresas: qué son y qué hacen | ClicKonversion" },
  description:
    "Un empleado digital con puesto, tareas y límites claros. Contabilidad, operaciones, atención y marketing.",
  alternates: { canonical: url },
  openGraph: {
    title: "Qué es un trabajador de IA y qué puede hacer en tu empresa",
    description:
      "Un empleado digital con puesto, tareas y límites claros. Contabilidad, operaciones, atención y marketing.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="ai">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Automatización con IA", item: "/automatizacion-con-ia" }, { name: "Trabajadores de IA" }]} />
      {/* Breadcrumb */}
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        /{" "}
        <Link href="/automatizacion-con-ia" style={{ color: "#FE5C02", textDecoration: "none" }}>Automatización con IA</Link>{" "}
        / Trabajadores de IA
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
              color: "#E4DEFF",
              marginBottom: 20,
            }}
          >
            Trabajadores de IA
          </p>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 800,
              color: "#FFF8F0",
              lineHeight: 1.15,
              marginBottom: 24,
            }}
          >
            Qué es un trabajador de IA y qué puede hacer en tu empresa
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 580, margin: "0 auto 36px" }}>
            No es un chatbot ni un asistente genérico. Es un empleado digital con puesto definido, acceso solo a lo que
            necesita y reglas claras de qué aprueba solo y qué te consulta.
          </p>
        </div>
      </section>

      {/* Qué es */}
      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>
            La diferencia con un chatbot
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "28px 24px" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#999", marginBottom: 16 }}>Chatbot</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Responde preguntas generales",
                  "No conoce tu operación real",
                  "No está conectado a tus sistemas",
                  "No ejecuta tareas por sí solo",
                ].map((t) => (
                  <li key={t} style={{ fontSize: 14, color: "#555", display: "flex", gap: 8 }}>
                    <span style={{ color: "#ccc" }}>✕</span> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ background: "#E4DEFF", borderRadius: 20, padding: "28px 24px" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#010E25", marginBottom: 16 }}>Trabajador de IA</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Tiene un puesto y tareas específicas",
                  "Conoce tus procesos, precios y datos",
                  "Está conectado a tus herramientas",
                  "Ejecuta, avisa y registra todo",
                ].map((t) => (
                  <li key={t} style={{ fontSize: 14, color: "#010E25", display: "flex", gap: 8 }}>
                    <span style={{ color: "#FE5C02", fontWeight: 700 }}>✓</span> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section style={{ background: "#fff", padding: "72px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>
            Cómo contratamos a un trabajador de IA
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              {
                n: "01",
                title: "Definimos el puesto",
                body: "Qué hace, con qué información trabaja, qué sistemas toca y qué nunca puede hacer solo.",
              },
              {
                n: "02",
                title: "Lo conectamos a tus herramientas",
                body: "Sin cambiar lo que ya usas: tu facturador, WhatsApp, Sheets, CRM o lo que necesites.",
              },
              {
                n: "03",
                title: "Probamos en paralelo",
                body: "Corre en paralelo con el proceso actual hasta que confíes en los resultados.",
              },
              {
                n: "04",
                title: "Lo entregamos y lo cuidamos",
                body: "Tú lo supervisas desde el panel; nosotros lo ajustamos cada mes.",
              },
            ].map((s) => (
              <div key={s.n} style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
                <p
                  style={{
                    fontFamily: "var(--ck-mono, monospace)",
                    fontSize: 28,
                    fontWeight: 800,
                    color: "#FE5C02",
                    flexShrink: 0,
                    minWidth: 48,
                  }}
                >
                  {s.n}
                </p>
                <div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: "#010E25", marginBottom: 6 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reglas de aprobación */}
      <section style={{ background: "#010E25", padding: "72px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 8 }}>
            Qué nunca hace solo
          </h2>
          <p style={{ fontSize: 16, color: "#C8C5BF", marginBottom: 32, lineHeight: 1.6 }}>
            Cada trabajador tiene límites configurados por ti. Estos aplican siempre:
          </p>
          {[
            "Mover, transferir o aprobar pagos.",
            "Firmar o enviar documentos a terceros.",
            "Cambiar precios, condiciones o contratos.",
            "Responder si la situación requiere criterio humano.",
          ].map((rule) => (
            <div
              key={rule}
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                padding: "16px 0",
                color: "#FFF8F0",
                fontSize: 15,
                display: "flex",
                gap: 12,
              }}
            >
              <span style={{ color: "#FE5C02", fontWeight: 700 }}>→</span> {rule}
            </div>
          ))}
        </div>
      </section>

      {/* Puestos */}
      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 12 }}>
            Los 5 puestos base
          </h2>
          <p style={{ fontSize: 16, color: "#555", marginBottom: 40, lineHeight: 1.6 }}>
            Cada empresa empieza con los que más necesita.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {[
              { label: "Contabilidad y cobranza", href: "/automatizacion-con-ia/contabilidad" },
              { label: "Operaciones y seguimiento", href: "/automatizacion-con-ia/operaciones" },
              { label: "Ventas y atención (WhatsApp)", href: "/automatizacion-con-ia/atencion-whatsapp" },
              { label: "Marketing", href: "/automatizacion-con-ia/marketing" },
              { label: "Panel de operaciones", href: "/automatizacion-con-ia/panel-de-operaciones" },
            ].map((p) => (
              <Link
                key={p.href}
                href={p.href}
                style={{
                  background: "#010E25",
                  color: "#FFF8F0",
                  padding: "10px 20px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {p.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#E4DEFF", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 16 }}>
            ¿Qué tarea te gustaría que dejara de hacerse a mano?
          </h2>
          <p style={{ fontSize: 16, color: "#444", marginBottom: 32, lineHeight: 1.6 }}>
            Cuéntanosla y te decimos qué trabajador la haría.
          </p>
          <a
            href={waLink("Hola, quiero saber qué trabajador de IA necesito")}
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
            Hablemos →
          </a>
        </div>
      </section>
    </MarketingLayout>
  )
}
