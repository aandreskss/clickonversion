import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/automatizacion-con-ia/contabilidad`

export const metadata: Metadata = {
  title: { absolute: "Trabajador de IA para contabilidad y cobranza | ClicKonversion" },
  description:
    "Cruza facturas contra cobros, avisa de cuentas vencidas y calcula la ganancia real. Automatización de contabilidad para pymes.",
  alternates: { canonical: url },
  openGraph: {
    title: "IA para contabilidad y cobranza: sin perseguir números",
    description:
      "Cruza facturas contra cobros, avisa de cuentas vencidas y calcula la ganancia real. Automatización de contabilidad para pymes.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="ai">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "Automatización con IA", item: "/automatizacion-con-ia" }, { name: "Contabilidad y cobranza" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        /{" "}
        <Link href="/automatizacion-con-ia" style={{ color: "#FE5C02", textDecoration: "none" }}>Automatización con IA</Link>{" "}
        / Contabilidad y cobranza
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#E4DEFF", borderRadius: 999, padding: "6px 14px", marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#25D366", display: "inline-block" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#010E25" }}>EN LÍNEA · Contabilidad y cobranza</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Tu contabilidad al día, sin perseguir números
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Un trabajador de IA que cruza lo que facturaste contra lo que cobraste, te avisa cuando hay diferencias y
            calcula la ganancia real de cada operación. Reporta a: ti.
          </p>
          <a
            href={waLink("Hola, quiero automatizar mi contabilidad y cobranza")}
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
              { title: "Cruza facturas contra cobros", body: "Compara cada factura emitida contra lo que realmente entró. Te avisa de diferencias el mismo día." },
              { title: "Avisa de cuentas vencidas", body: "Detecta cobros que llevan más días de lo acordado y lanza recordatorios al cliente por WhatsApp o correo." },
              { title: "Calcula la ganancia real", body: "Resta costos de cada operación y te muestra cuánto dejó de verdad, no solo cuánto facturaste." },
              { title: "Prepara el cierre del mes", body: "Consolida ingresos, egresos y saldo en un resumen listo para revisar o enviar a tu contador." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#E4DEFF", borderRadius: 20, padding: "24px 20px" }}>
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
          {["Aprobar pagos o transferencias.", "Cambiar precios o condiciones.", "Enviar documentos a terceros sin tu confirmación."].map((r) => (
            <div key={r} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "14px 0", color: "#C8C5BF", fontSize: 14, display: "flex", gap: 10 }}>
              <span style={{ color: "#FE5C02" }}>→</span> {r}
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#E4DEFF", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 16 }}>
            ¿Cuánto tiempo pierdes cruzando facturas a mano?
          </h2>
          <a
            href={waLink("Hola, quiero el trabajador de contabilidad y cobranza")}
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
