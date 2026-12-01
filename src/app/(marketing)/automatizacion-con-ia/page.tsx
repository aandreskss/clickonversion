import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import { waLink } from "@/lib/whatsapp"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia`

export const metadata: Metadata = {
  title: { absolute: "Automatización de empresas con IA: tu equipo de IA | ClicKonversion" },
  description:
    "Trabajadores de IA por área, con reglas de aprobación y un panel que muestra todo lo que hacen. Diagnóstico gratis.",
  alternates: { canonical: url },
  openGraph: {
    title: "Automatiza tu empresa con un equipo de trabajadores de IA",
    description:
      "Trabajadores de IA por área, con reglas de aprobación y un panel que muestra todo lo que hacen. Diagnóstico gratis.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const WORKERS = [
  {
    id: "contabilidad",
    title: "Contabilidad y cobranza",
    tasks: ["Cruza facturas contra cobros", "Avisa de cuentas vencidas", "Calcula la ganancia real por operación"],
    color: "#E4DEFF",
  },
  {
    id: "operaciones",
    title: "Operaciones y seguimiento",
    tasks: ["Sigue cada pedido o servicio", "Avisa al cliente cada cambio de estado", "Pide lo que falta"],
    color: "#D3F2E3",
  },
  {
    id: "atencion-whatsapp",
    title: "Ventas y atención (WhatsApp)",
    tasks: ["Responde y cotiza con tus precios", "Agenda citas y reuniones", "Pasa a una persona cuando hace falta"],
    color: "#FFDCC7",
  },
  {
    id: "marketing",
    title: "Marketing",
    tasks: ["Arma el calendario de publicaciones", "Redacta piezas de contenido", "Reporta leads y costo por lead"],
    color: "#D6EBFF",
  },
]

const STEPS = [
  { n: "01", title: "Diagnóstico", body: "Revisamos cómo trabaja hoy tu empresa y dónde se pierde tiempo y dinero." },
  {
    n: "02",
    title: "Diseñamos los flujos",
    body: "Qué hace cada trabajador, con qué datos y qué aprueba siempre una persona.",
  },
  {
    n: "03",
    title: "Configuramos y conectamos",
    body: "Facturador, WhatsApp, Sheets, CRM. Sin cambiar tus herramientas.",
  },
  {
    n: "04",
    title: "Lo cuidamos cada mes",
    body: "Monitoreo, ajustes y nuevos puestos cuando los necesites.",
  },
]

const svc = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Equipo de IA para empresas",
  serviceType: "Automatización empresarial con IA",
  description: "Trabajadores digitales con IA para contabilidad, operaciones, atención por WhatsApp y marketing, con un panel de operaciones y el Informe CEO diario.",
  provider: { "@type": "Organization", name: "ClicKonversion", url: svc },
  areaServed: [
    { "@type": "Country", name: "Venezuela" },
    { "@type": "Country", name: "Colombia" },
    { "@type": "Country", name: "Mexico" },
    { "@type": "Country", name: "Spain" },
  ],
  url: `${svc}/automatizacion-con-ia`,
}

export default function Page() {
  return (
    <MarketingLayout active="ai">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Automatización con IA" }]} />
      {/* Breadcrumb */}
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>
          Inicio
        </Link>{" "}
        / Automatización con IA
      </nav>

      {/* Hero */}
      <section
        style={{
          background: "#010E25",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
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
            Equipo de IA para tu empresa
          </p>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 54px)",
              fontWeight: 800,
              color: "#FFF8F0",
              lineHeight: 1.1,
              marginBottom: 24,
            }}
          >
            Automatiza tu empresa con un equipo de trabajadores de IA
          </h1>
          <p style={{ fontSize: 18, color: "#C8C5BF", lineHeight: 1.7, marginBottom: 40, maxWidth: 600, margin: "0 auto 40px" }}>
            Un equipo digital que ejecuta tus procesos repetitivos — cobranza, seguimiento de pedidos, atención,
            contenido — todos los días, sin olvidos. Tú decides qué aprueban solos y qué te consultan.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")}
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
              Quiero mi diagnóstico gratis
            </a>
            <Link
              href="#equipo"
              style={{
                background: "transparent",
                color: "#FFF8F0",
                border: "1.5px solid #FFF8F0",
                padding: "14px 28px",
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Ver el equipo ↓
            </Link>
          </div>
        </div>
      </section>

      {/* Dolores */}
      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--ck-mono, monospace)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#FE5C02",
              marginBottom: 16,
            }}
          >
            ¿Te suena?
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {[
              "Pides el reporte y llega tarde, incompleto o no llega.",
              "Los mismos errores en facturas, pedidos y precios.",
              "Clientes que escriben y nadie responde a tiempo.",
              "Tienes que estar encima de todos para que las cosas pasen.",
            ].map((pain) => (
              <div
                key={pain}
                style={{
                  background: "#E4DEFF",
                  borderRadius: 16,
                  padding: "24px 20px",
                  fontSize: 15,
                  color: "#010E25",
                  fontWeight: 500,
                  lineHeight: 1.5,
                }}
              >
                {pain}
              </div>
            ))}
          </div>
          <div
            style={{
              background: "#010E25",
              borderRadius: 20,
              padding: "32px 28px",
              marginTop: 32,
              color: "#FFF8F0",
              fontSize: 17,
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            No es tu gente. Es trabajo repetitivo que nadie debería hacer a mano. Déjaselo a tu equipo digital y que
            tu equipo humano haga lo que solo una persona puede hacer.
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section id="equipo" style={{ background: "#fff", padding: "72px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--ck-mono, monospace)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#FE5C02",
              marginBottom: 12,
            }}
          >
            Tu equipo digital
          </p>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: "#010E25", marginBottom: 40 }}>
            Cada puesto tiene tareas, datos y límites claros
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
            {WORKERS.map((w) => (
              <Link
                key={w.id}
                href={`/automatizacion-con-ia/${w.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    background: w.color,
                    borderRadius: 20,
                    padding: "28px 24px",
                    height: "100%",
                    transition: "transform 0.2s",
                  }}
                >
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#010E25", marginBottom: 16 }}>{w.title}</h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "flex", flexDirection: "column", gap: 8 }}>
                    {w.tasks.map((t) => (
                      <li key={t} style={{ fontSize: 13, color: "#3A3B40", display: "flex", gap: 8 }}>
                        <span style={{ color: "#010E25", fontWeight: 700 }}>→</span> {t}
                      </li>
                    ))}
                  </ul>
                  <p style={{ fontSize: 12, fontWeight: 700, color: "#010E25", marginTop: "auto" }}>
                    Ver puesto →
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 24, textAlign: "center" }}>
            <Link
              href="/automatizacion-con-ia/panel-de-operaciones"
              style={{
                display: "inline-block",
                background: "#010E25",
                color: "#FFF8F0",
                padding: "14px 28px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Ver el Panel de operaciones →
            </Link>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section style={{ background: "#010E25", padding: "72px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--ck-mono, monospace)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#E4DEFF",
              marginBottom: 12,
            }}
          >
            Cómo lo armamos
          </p>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: "#FFF8F0", marginBottom: 48 }}>
            Tú no configuras nada. Nosotros sí.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
            {STEPS.map((s) => (
              <div key={s.n}>
                <p
                  style={{
                    fontFamily: "var(--ck-mono, monospace)",
                    fontSize: 32,
                    fontWeight: 800,
                    color: "#FE5C02",
                    marginBottom: 12,
                  }}
                >
                  {s.n}
                </p>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#FFF8F0", marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "#C8C5BF", lineHeight: 1.6 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reglas */}
      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 8 }}>
            Reglas de aprobación y datos
          </h2>
          <p style={{ fontSize: 16, color: "#666", marginBottom: 32, lineHeight: 1.6 }}>
            Un trabajador digital hace lo que le asignas — y nada más.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              "Ningún trabajador mueve dinero, firma ni envía documentos a terceros sin aprobación de una persona.",
              "Todo queda registrado en el panel: qué hizo, cuándo y con qué dato.",
              "El cliente sabe dónde se guardan sus datos y qué modelo los procesa.",
            ].map((rule, i) => (
              <div
                key={i}
                style={{
                  background: "#010E25",
                  borderRadius: 16,
                  padding: "20px 24px",
                  color: "#FFF8F0",
                  fontSize: 15,
                  lineHeight: 1.6,
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: "#FE5C02", fontWeight: 800, fontSize: 18, flexShrink: 0 }}>✓</span>
                {rule}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modelos */}
      <section style={{ background: "#fff", padding: "56px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#010E25", marginBottom: 12 }}>
            Usamos Grok, OpenAI y Claude
          </h2>
          <p style={{ fontSize: 15, color: "#555", lineHeight: 1.7 }}>
            No dependes de un solo proveedor. Elegimos el modelo más adecuado para cada tarea y te cambiamos si uno
            falla o sube de precio. Tu operación no para por decisiones de terceros.
          </p>
        </div>
      </section>

      {/* Precio */}
      <section style={{ background: "#E4DEFF", padding: "72px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 8 }}>
            Inversión
          </h2>
          <p style={{ fontSize: 16, color: "#555", marginBottom: 24, lineHeight: 1.6 }}>
            El servicio tiene dos partes:
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "28px 24px" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#666", marginBottom: 8 }}>Implementación</p>
              <p
                style={{
                  fontFamily: "var(--ck-mono, monospace)",
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#010E25",
                  marginBottom: 8,
                }}
              >
                [••• $]
              </p>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.5 }}>
                Mapeo, diseño de flujos, conexión de herramientas y puesta en marcha.
              </p>
            </div>
            <div style={{ background: "#fff", borderRadius: 20, padding: "28px 24px" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#666", marginBottom: 8 }}>
                Suscripción mensual / por trabajador
              </p>
              <p
                style={{
                  fontFamily: "var(--ck-mono, monospace)",
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#010E25",
                  marginBottom: 8,
                }}
              >
                [••• $]
              </p>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.5 }}>
                Monitoreo, ajustes y soporte continuo.
              </p>
            </div>
          </div>
          <p style={{ fontSize: 13, color: "#888", marginTop: 16 }}>
            Los precios se definen después del diagnóstico, según el número de trabajadores y la complejidad de tus procesos.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "#010E25",
          padding: "72px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            Cuéntanos qué tarea te quita más tiempo
          </h2>
          <p style={{ fontSize: 16, color: "#C8C5BF", marginBottom: 32, lineHeight: 1.6 }}>
            Te decimos qué trabajador la haría y cuánto te costaría.
          </p>
          <a
            href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#FE5C02",
              color: "#fff",
              padding: "16px 32px",
              borderRadius: 999,
              fontSize: 16,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Pedir diagnóstico gratis →
          </a>
        </div>
      </section>
    </MarketingLayout>
  )
}
