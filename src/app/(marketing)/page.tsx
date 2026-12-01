import type { Metadata } from "next"
import Script from "next/script"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { ContactForm } from "@/components/marketing/contact-form"
import { MarqueeBands } from "@/components/brand/marquee-bands"
import { TeamGrid } from "@/components/brand/team-grid"
import { LogoSymbol } from "@/components/ui/logo-wordmark"
import { FreeAuditSection } from "@/components/brand/home-promos"
import { waLink } from "@/lib/whatsapp"

export const metadata: Metadata = {
  title: { absolute: "Automatización con IA para empresas | ClicKonversion" },
  description:
    "Trabajadores digitales con IA para contabilidad, operaciones, atención y marketing. Panel con tu ganancia real e Informe CEO diario en WhatsApp.",
  alternates: { canonical: "https://www.clickonversion.com" },
  openGraph: {
    title: "Automatización con IA para empresas | ClicKonversion",
    description: "Trabajadores digitales con IA para contabilidad, operaciones, atención y marketing. Panel con tu ganancia real e Informe CEO diario en WhatsApp.",
    url: "https://www.clickonversion.com",
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const PAIN_CARDS = [
  { bg: "#E4DEFF", q: "Pides el reporte y llega tarde, incompleto o no llega." },
  { bg: "#FFDCC7", q: "Los mismos errores en facturas, pedidos y precios." },
  { bg: "#D3F2E3", q: "Clientes que escriben y nadie responde a tiempo." },
  { bg: "#D6EBFF", q: "Tienes que estar encima de todos para que las cosas pasen." },
]

const COMPARE_ROWS = [
  { label: "Horario",           manual: "Cuando hay alguien",             digital: "Todos los días, a toda hora" },
  { label: "Olvidos",           manual: "Depende de quién la haga",       digital: "La tarea corre sola cada vez" },
  { label: "Errores de copiado", manual: "Frecuentes",                    digital: "Los datos pasan directo entre sistemas" },
  { label: "Reporte",           manual: "Hay que pedirlo",                digital: "Llega solo cada mañana" },
  { label: "Control",           manual: "No sabes quién hizo qué",        digital: "Todo queda registrado; lo importante lo aprueba una persona" },
]

const WORKERS = [
  { id: "contabilidad", name: "Contabilidad y cobranza",     bg: "#D3F2E3", tasks: ["Cruza facturas contra cobros.", "Avisa de cuentas vencidas.", "Calcula la ganancia real y prepara el cierre del mes."] },
  { id: "operaciones",  name: "Operaciones y seguimiento",   bg: "#D6EBFF", tasks: ["Sigue cada pedido o servicio.", "Avisa al cliente cada cambio de estado.", "Pide lo que falta."] },
  { id: "documentos",   name: "Revisión de documentos",      bg: "#E4DEFF", tasks: ["Compara facturas de proveedores, órdenes de compra y contratos contra lo acordado.", "Avisa de diferencias."] },
  { id: "atencion-whatsapp", name: "Ventas y atención (WhatsApp)", bg: "#FFDCC7", tasks: ["Responde y cotiza con los precios cargados.", "Agenda.", "Pasa a una persona cuando hace falta."] },
  { id: "marketing",    name: "Marketing",                   bg: "#FFF8F0", tasks: ["Arma el calendario de publicaciones.", "Redacta piezas.", "Reporta leads y costo por lead."], border: true },
]

const PROCESS_STEPS = [
  { n: "01", tag: "[DIAGNÓSTICO]",    bg: "#D3F2E3", t: "Diagnóstico",              d: "Revisamos cómo trabaja hoy tu empresa y dónde se pierde tiempo y dinero." },
  { n: "02", tag: "[DISEÑO]",         bg: "#D6EBFF", t: "Diseñamos los flujos",     d: "Qué hace cada trabajador, con qué datos y qué aprueba una persona." },
  { n: "03", tag: "[CONFIGURACIÓN]",  bg: "#E4DEFF", t: "Configuramos y conectamos", d: "Facturador, WhatsApp, Sheets, CRM. Sin cambiar tus herramientas." },
  { n: "04", tag: "[MANTENIMIENTO]",  bg: "#FFDCC7", t: "Lo cuidamos cada mes",     d: "Monitoreo, ajustes y nuevos puestos cuando los necesites." },
]

const TRUST_RULES = [
  { icon: "🔒", t: "Sin movimientos no autorizados", d: "Ningún trabajador digital mueve dinero, firma ni envía documentos a terceros sin aprobación de una persona." },
  { icon: "📋", t: "Todo queda registrado",          d: "Cada acción queda en el panel. Siempre sabes quién hizo qué y cuándo." },
  { icon: "🧠", t: "Transparencia de datos",          d: "El cliente sabe dónde se guardan sus datos y qué modelo los procesa: Grok (xAI), OpenAI o Claude." },
]

const FAQS = [
  { q: "¿Reemplaza a mis empleados?", a: "No. Los trabajadores digitales se hacen cargo de las tareas repetitivas para que tu equipo humano haga lo que solo una persona puede hacer: decidir, relacionarse y crear." },
  { q: "¿Y si la IA se equivoca?", a: "Todo lo importante pasa por una persona antes de ejecutarse. Las aprobaciones las defines tú: sin tu visto bueno, el trabajador no actúa." },
  { q: "¿Cuánto cuesta?", a: "Cobramos una implementación inicial y una suscripción mensual por trabajador activo. El diagnóstico es gratis. Escríbenos y te cotizamos según tu operación." },
  { q: "¿Necesito cambiar mis programas?", a: "No. Conectamos los sistemas que ya usas: tu facturador, WhatsApp Business, Google Sheets y el CRM que tengas. Sin migrar nada." },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map(({ q, a }) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": { "@type": "Answer", "text": a },
  })),
}

export default function HomePage() {
  return (
    <MarketingLayout>
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="ck-dots" style={{ position: "relative", padding: "clamp(48px, 7vw, 100px) 0 clamp(56px, 8vw, 120px)" }}>
        <div className="ck-wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 56 }}>

          {/* Texto */}
          <div style={{ flex: "1 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
            <p className="ck-mono" style={{ fontSize: 14, color: "#5A6178", maxWidth: 540 }}>
              ¿Tareas que no se cumplen? ¿Los mismos errores cada semana? ¿Persigues a todos por un reporte?
            </p>
            <h1 style={{ fontSize: "clamp(32px, 4.8vw, 76px)", lineHeight: 1.02, letterSpacing: "-0.03em" }}>
              Delégale la operación a{" "}
              <span style={{ color: "#FE5C02" }}>trabajadores digitales</span>{" "}
              con IA.
            </h1>
            <p style={{ fontSize: "clamp(17px, 1.5vw, 20px)", color: "#3A4158", maxWidth: 520, lineHeight: 1.6 }}>
              Cumplen cada tarea, todos los días, sin olvidos. Nosotros mapeamos tus procesos, armamos los flujos y conectamos todo a tus herramientas. Tú solo recibes el Informe CEO cada mañana en WhatsApp.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
              <a
                className="ck-btn ck-btn-primary"
                href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")}
                target="_blank"
                rel="noopener noreferrer"
                style={{ minHeight: 54, fontSize: 17 }}
              >
                Quiero mi diagnóstico gratis ↗
              </a>
              <a className="ck-btn ck-btn-line" href="#equipo" style={{ minHeight: 54, fontSize: 17 }}>
                Ver cómo trabajan ↓
              </a>
            </div>
            <p className="ck-hand" style={{ fontSize: 24, color: "#C94400", transform: "rotate(-2deg)", transformOrigin: "left center", marginLeft: 4 }}>
              ↳ A ti te atiende una persona; tu operación, tu equipo digital.
            </p>
          </div>

          {/* Organigrama */}
          <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", justifyContent: "center" }} aria-hidden="true">
            <div style={{ width: "100%", maxWidth: 480, display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>

              {/* CEO */}
              <div style={{ background: "#FFF8F0", border: "1.5px solid #010E25", borderRadius: 20, padding: "14px 24px", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 8px 24px -12px rgba(1,14,37,.25)", zIndex: 2 }}>
                <span style={{ fontSize: 28 }}>👤</span>
                <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
                  <strong style={{ fontSize: 16, fontWeight: 700 }}>CEO / dueño</strong>
                  <span style={{ fontSize: 13, color: "#5A6178" }}>Recibe el Informe CEO</span>
                </div>
              </div>

              {/* Línea CEO → Panel */}
              <div style={{ width: 2, height: 24, background: "rgba(1,14,37,.2)" }} />

              {/* Panel de operaciones */}
              <div style={{ background: "#010E25", color: "#fff", borderRadius: 20, padding: "16px 24px", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, boxShadow: "0 12px 32px -16px rgba(1,14,37,.5)", zIndex: 2 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 24 }}>📊</span>
                  <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
                    <strong style={{ fontSize: 16, fontWeight: 700 }}>Panel de operaciones</strong>
                    <span style={{ fontSize: 13, color: "rgba(255,255,255,.65)" }}>Informe CEO · todos los días · 7 a.m.</span>
                  </div>
                </div>
                <div style={{ background: "#D3F2E3", color: "#010E25", borderRadius: 10, padding: "6px 10px", fontSize: 12, fontWeight: 700, fontFamily: "var(--ck-mono)", whiteSpace: "nowrap" }}>
                  ✓ 7:00 a.m.
                </div>
              </div>

              {/* Ramificación */}
              <div style={{ width: "90%", height: 24, position: "relative" }}>
                <svg viewBox="0 0 400 24" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }} aria-hidden="true">
                  <line x1="200" y1="0" x2="200" y2="24" stroke="rgba(1,14,37,.2)" strokeWidth="1.5" />
                  <line x1="200" y1="24" x2="40"  y2="24" stroke="rgba(1,14,37,.2)" strokeWidth="1.5" />
                  <line x1="200" y1="24" x2="360" y2="24" stroke="rgba(1,14,37,.2)" strokeWidth="1.5" />
                </svg>
              </div>

              {/* 5 trabajadores */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, width: "100%" }}>
                {WORKERS.map((w) => (
                  <div key={w.id} style={{ background: w.bg, border: w.border ? "1.5px solid #010E25" : undefined, borderRadius: 14, padding: "10px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, textAlign: "center" }}>
                    <span className="ck-dot" style={{ background: "#22C55E", width: 8, height: 8 }} />
                    <span style={{ fontSize: 11.5, fontWeight: 700, lineHeight: 1.2, color: "#010E25" }}>{w.name}</span>
                    <span style={{ fontSize: 10.5, color: "#5A6178", fontFamily: "var(--ck-mono)" }}>Reporta a: ti</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>

      <MarqueeBands />

      {/* ── ¿TE SUENA? ───────────────────────────────────────── */}
      <section className="ck-section">
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 720 }}>
            <span className="ck-eyebrow">01 · ¿Te suena alguno de estos?</span>
            <h2 style={{ fontSize: "clamp(34px, 4.6vw, 62px)" }}>El problema no es tu empresa. <span style={{ color: "#FE5C02" }}>Es el trabajo repetitivo.</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 16 }}>
            {PAIN_CARDS.map((c, i) => (
              <div key={i} style={{ background: c.bg, borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", gap: 16, minHeight: 160 }}>
                <span className="ck-mono" style={{ fontSize: 11, letterSpacing: ".08em", color: "#5A6178" }}>0{i + 1}</span>
                <p style={{ fontSize: 19, fontWeight: 600, color: "#010E25", lineHeight: 1.4, margin: 0 }}>{c.q}</p>
              </div>
            ))}
          </div>
          <div style={{ background: "#010E25", color: "#fff", borderRadius: 24, padding: "clamp(24px, 3vw, 36px)", maxWidth: 860 }}>
            <p style={{ fontSize: "clamp(18px, 1.8vw, 22px)", lineHeight: 1.6, margin: 0 }}>
              <span style={{ color: "#FE5C02", fontWeight: 700 }}>No es tu gente.</span> Es trabajo repetitivo que nadie debería hacer a mano. Déjaselo a tu equipo digital y que tu equipo humano haga lo que solo una persona puede hacer.
            </p>
          </div>
        </div>
      </section>

      {/* ── COMPARACIÓN ──────────────────────────────────────── */}
      <section className="ck-section" style={{ background: "#fff", borderRadius: "48px 48px 0 0" }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 720 }}>
            <span className="ck-eyebrow">02 · La diferencia es clara</span>
            <h2 style={{ fontSize: "clamp(34px, 4.6vw, 62px)" }}>A mano vs. <span style={{ color: "#FE5C02" }}>con tu equipo digital.</span></h2>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 16, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "12px 16px", fontSize: 13, fontFamily: "var(--ck-mono)", letterSpacing: ".06em", color: "#5A6178", fontWeight: 600, borderBottom: "1.5px solid #010E25" }}></th>
                  <th style={{ textAlign: "left", padding: "12px 16px", fontSize: 13, fontFamily: "var(--ck-mono)", letterSpacing: ".06em", color: "#5A6178", fontWeight: 600, borderBottom: "1.5px solid #010E25", background: "#FFF3EE", borderRadius: "12px 12px 0 0" }}>A MANO</th>
                  <th style={{ textAlign: "left", padding: "12px 16px", fontSize: 13, fontFamily: "var(--ck-mono)", letterSpacing: ".06em", color: "#1F7A47", fontWeight: 700, borderBottom: "1.5px solid #010E25", background: "#D3F2E3", borderRadius: "12px 12px 0 0" }}>CON UN TRABAJADOR DIGITAL</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((r, i) => (
                  <tr key={r.label} style={{ background: i % 2 === 0 ? "#FAFAFA" : "#fff" }}>
                    <td style={{ padding: "14px 16px", fontWeight: 700, fontSize: 15, borderBottom: "1px solid rgba(1,14,37,.08)" }}>{r.label}</td>
                    <td style={{ padding: "14px 16px", color: "#C94400", borderBottom: "1px solid rgba(1,14,37,.08)", background: i % 2 === 0 ? "#FFF6F3" : "#FFF9F7" }}>{r.manual}</td>
                    <td style={{ padding: "14px 16px", color: "#1F7A47", fontWeight: 500, borderBottom: "1px solid rgba(1,14,37,.08)", background: i % 2 === 0 ? "#EEF9F4" : "#F4FBF7" }}>{r.digital}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── TU EQUIPO DIGITAL ────────────────────────────────── */}
      <section id="equipo" className="ck-section" style={{ background: "#fff", scrollMarginTop: 100 }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 720 }}>
              <span className="ck-eyebrow">03 · Tu equipo digital</span>
              <h2 style={{ fontSize: "clamp(34px, 4.6vw, 62px)" }}>Cinco puestos. <span style={{ color: "#FE5C02" }}>Un solo jefe: tú.</span></h2>
            </div>
            <a className="ck-btn ck-btn-dark" href={waLink("Hola, quiero saber qué trabajadores necesita mi empresa")} target="_blank" rel="noopener noreferrer">
              ¿Cuáles necesito? →
            </a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: 20 }}>
            {WORKERS.map((w) => (
              <Link key={w.id} href={`/automatizacion-con-ia/${w.id}`} style={{ background: w.bg, border: w.border ? "1.5px solid #010E25" : undefined, borderRadius: 28, padding: 28, display: "flex", flexDirection: "column", gap: 20, textDecoration: "none", color: "inherit", transition: "transform .15s", minHeight: 280 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="ck-tag" style={{ background: "rgba(1,14,37,.07)" }}>{w.name.split(" ")[0].toUpperCase()}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span className="ck-dot" style={{ background: "#22C55E", width: 8, height: 8 }} />
                    <span className="ck-mono" style={{ fontSize: 11, color: "#1F9D55" }}>EN LÍNEA</span>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <h3 style={{ fontSize: 24, margin: 0 }}>{w.name}</h3>
                  <p className="ck-mono" style={{ fontSize: 12, color: "#5A6178", margin: 0 }}>Reporta a: ti</p>
                </div>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                  {w.tasks.map((t) => (
                    <li key={t} style={{ display: "flex", gap: 8, fontSize: 15, color: "#2A3147", lineHeight: 1.4 }}>
                      <span style={{ color: "#FE5C02", fontWeight: 700, flexShrink: 0 }}>✓</span>
                      {t}
                    </li>
                  ))}
                </ul>
                <span style={{ fontWeight: 600, fontSize: 15, textDecoration: "underline", textUnderlineOffset: 4 }}>Ver qué hace <span className="ck-arrow">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CÓMO LO ARMAMOS ──────────────────────────────────── */}
      <section className="ck-section" style={{ background: "#010E25", color: "#fff", borderRadius: 48 }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 820 }}>
            <span className="ck-eyebrow" style={{ color: "rgba(255,255,255,.7)" }}>04 · El proceso</span>
            <h2 style={{ fontSize: "clamp(34px, 4.6vw, 62px)", color: "#fff" }}>Tú no configuras nada. <span style={{ color: "#FE5C02" }}>Nosotros sí.</span></h2>
            <p style={{ fontSize: "clamp(16px, 1.4vw, 19px)", color: "rgba(255,255,255,.75)", maxWidth: 560 }}>
              Más de 8 años en marketing, ventas y soporte, y sistemas en marcha en empresas reales.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 20 }}>
            {PROCESS_STEPS.map((s) => (
              <div key={s.n} style={{ background: "#FFF8F0", color: "#010E25", borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", gap: 16, minHeight: 260 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 52, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1, color: "#FE5C02" }}>{s.n}</span>
                  <span className="ck-tag" style={{ background: s.bg }}>{s.tag}</span>
                </div>
                <h3 style={{ fontSize: 22, margin: 0 }}>{s.t}</h3>
                <p style={{ fontSize: 15.5, color: "#3A4158", margin: 0, lineHeight: 1.55 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFORME CEO ──────────────────────────────────────── */}
      <section className="ck-section">
        <div className="ck-wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 56 }}>
          <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
            <span className="ck-eyebrow">05 · Informe CEO</span>
            <h2 style={{ fontSize: "clamp(34px, 4.6vw, 62px)" }}>Así llega tu <span style={{ color: "#FE5C02" }}>resumen de hoy</span>.</h2>
            <p style={{ fontSize: "clamp(16px, 1.4vw, 19px)", color: "#3A4158", lineHeight: 1.6 }}>
              Cada mañana a las 7:00 a.m. recibes en WhatsApp las ventas de ayer, los cobros pendientes, los pedidos atrasados y lo que hizo cada trabajador mientras tú dormías.
            </p>
            <a
              className="ck-btn ck-btn-primary"
              href={waLink("Hola, quiero recibir el Informe CEO todos los días")}
              target="_blank"
              rel="noopener noreferrer"
              style={{ alignSelf: "flex-start", minHeight: 52 }}
            >
              Quiero este informe ↗
            </a>
          </div>

          {/* Mockup WhatsApp */}
          <div style={{ flex: "1 1 360px", minWidth: 0, display: "flex", justifyContent: "center" }} aria-hidden="true">
            <div style={{ width: "100%", maxWidth: 400, background: "#010E25", borderRadius: 32, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#FE5C02", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <LogoSymbol size={28} inverted />
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
                  <strong style={{ fontSize: 15, color: "#fff" }}>Panel de operaciones</strong>
                  <span style={{ fontSize: 12.5, color: "rgba(255,255,255,.55)" }}>hoy · 7:00 a.m.</span>
                </div>
                <span className="ck-mono" style={{ fontSize: 10, background: "#D3F2E3", color: "#010E25", borderRadius: 6, padding: "2px 7px" }}>EJEMPLO</span>
              </div>

              {/* Burbuja */}
              <div style={{ background: "#1B2A47", borderRadius: "4px 18px 18px 18px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 14 }}>
                <p style={{ color: "#FE5C02", fontFamily: "var(--ck-mono)", fontSize: 12, margin: 0, letterSpacing: ".06em" }}>📊 INFORME CEO — HOY</p>

                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ color: "rgba(255,255,255,.55)", fontSize: 12, fontFamily: "var(--ck-mono)" }}>VENTAS DE AYER</span>
                  <span style={{ color: "#fff", fontSize: 32, fontWeight: 700, letterSpacing: "-.04em", lineHeight: 1 }}>$3.420</span>
                  <span style={{ color: "rgba(255,255,255,.55)", fontSize: 13 }}>8 pedidos · +12% vs semana anterior</span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div style={{ background: "rgba(255,255,255,.07)", borderRadius: 12, padding: "10px 12px" }}>
                    <p style={{ color: "rgba(255,255,255,.5)", fontSize: 11, fontFamily: "var(--ck-mono)", margin: "0 0 4px" }}>COBROS PEND.</p>
                    <p style={{ color: "#FFDCC7", fontSize: 20, fontWeight: 700, margin: 0 }}>$890</p>
                    <p style={{ color: "rgba(255,255,255,.45)", fontSize: 12, margin: 0 }}>2 facturas</p>
                  </div>
                  <div style={{ background: "rgba(255,80,80,.12)", borderRadius: 12, padding: "10px 12px", border: "1px solid rgba(255,80,80,.2)" }}>
                    <p style={{ color: "rgba(255,255,255,.5)", fontSize: 11, fontFamily: "var(--ck-mono)", margin: "0 0 4px" }}>⚠️ ATRASADOS</p>
                    <p style={{ color: "#FF7070", fontSize: 20, fontWeight: 700, margin: 0 }}>1</p>
                    <p style={{ color: "rgba(255,255,255,.45)", fontSize: 12, margin: 0 }}>Pedido #047</p>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13.5, color: "rgba(255,255,255,.75)" }}>
                  <p style={{ color: "rgba(255,255,255,.5)", fontSize: 11, fontFamily: "var(--ck-mono)", margin: "0 0 2px" }}>LO QUE HICIERON TUS TRABAJADORES</p>
                  {[
                    "✅ Contabilidad: 14 facturas cruzadas",
                    "✅ Operaciones: 6 actualizaciones de estado",
                    "✅ Atención WA: 11 mensajes respondidos",
                    "✅ Marketing: 1 publicación agendada",
                  ].map((l) => <span key={l}>{l}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CASO BOX TO GO (placeholder) ─────────────────────── */}
      <section className="ck-section" style={{ background: "#fff", borderRadius: 48 }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 720 }}>
            <span className="ck-eyebrow">06 · Caso real</span>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>Box To Go: logística con <span style={{ color: "#FE5C02" }}>equipo digital.</span></h2>
          </div>
          <div style={{ background: "#E4DEFF", borderRadius: 28, padding: "clamp(24px, 4vw, 48px)", display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
            <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="ck-tag" style={{ background: "#fff", alignSelf: "flex-start" }}>[LOGÍSTICA · REPÚBLICA DOMINICANA]</span>
              <p style={{ fontSize: "clamp(16px, 1.4vw, 19px)", color: "#2A3147", lineHeight: 1.6, margin: 0 }}>
                Agente de carga con operaciones en múltiples países. Automatizamos el seguimiento de embarques, la cobranza y la atención a importadores por WhatsApp.
              </p>
              <Link className="ck-btn ck-btn-dark" href="/casos" style={{ alignSelf: "flex-start" }}>
                Ver el caso completo →
              </Link>
            </div>
            <div style={{ flex: "1 1 240px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { label: "Tiempo de respuesta", before: "Horas", after: "Minutos" },
                { label: "Errores de facturación", before: "Frecuentes", after: "Cero" },
              ].map((m) => (
                <div key={m.label} style={{ background: "#fff", borderRadius: 20, padding: 20, gridColumn: "span 1" }}>
                  <p className="ck-mono" style={{ fontSize: 11, color: "#5A6178", margin: "0 0 10px" }}>{m.label.toUpperCase()}</p>
                  <p style={{ fontSize: 13, color: "#C94400", margin: "0 0 4px", textDecoration: "line-through" }}>{m.before}</p>
                  <p style={{ fontSize: 22, fontWeight: 700, color: "#1F9D55", margin: 0 }}>{m.after}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REGLAS DE CONFIANZA ───────────────────────────────── */}
      <section className="ck-section">
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 680 }}>
            <span className="ck-eyebrow">07 · Cómo protegemos tu operación</span>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>Nuestros <span style={{ color: "#FE5C02" }}>límites no negociables</span>.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 20 }}>
            {TRUST_RULES.map((r) => (
              <div key={r.t} style={{ background: "#010E25", borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", gap: 14 }}>
                <span style={{ fontSize: 32 }}>{r.icon}</span>
                <h3 style={{ fontSize: 20, color: "#fff", margin: 0 }}>{r.t}</h3>
                <p style={{ fontSize: 15.5, color: "rgba(255,255,255,.72)", lineHeight: 1.55, margin: 0 }}>{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEO Y ADS ────────────────────────────────────────── */}
      <section className="ck-section" style={{ background: "#D6EBFF", borderRadius: 48 }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 680 }}>
              <span className="ck-eyebrow">08 · Servicio 2</span>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>¿Necesitas más clientes primero? <span style={{ color: "#FE5C02" }}>SEO y anuncios que llevan a WhatsApp.</span></h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link className="ck-btn ck-btn-dark" href="/seo">SEO →</Link>
              <Link className="ck-btn ck-btn-primary" href="/publicidad/meta-ads">Meta Ads →</Link>
            </div>
          </div>
          <FreeAuditSection />
        </div>
      </section>

      {/* ── EQUIPO ───────────────────────────────────────────── */}
      <section className="ck-section" style={{ background: "#fff", borderRadius: 48 }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 720 }}>
              <span className="ck-eyebrow">09 · Quiénes somos</span>
              <h2 style={{ fontSize: "clamp(34px, 4.6vw, 62px)" }}>Hablas con quien <span style={{ color: "#FE5C02" }}>hace el trabajo</span>.</h2>
            </div>
            <p style={{ maxWidth: 440, fontSize: 19, color: "#3A4158" }}>Somos Arnaldo, Abisai y Yoli — con sede en Valencia, Venezuela, y clientes en LATAM, España y EE. UU.</p>
          </div>
          <TeamGrid />
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <span className="ck-hand" style={{ fontSize: 28, color: "#C94400", transform: "rotate(-3deg)" }}>
              A ti te atiende una persona; tu operación, tu equipo digital.
            </span>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="ck-section">
        <div className="ck-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 56, alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="ck-eyebrow">10 · Preguntas frecuentes</span>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>Lo que todos <span style={{ color: "#FE5C02" }}>preguntan primero</span>.</h2>
          </div>
          <div style={{ flex: "1 1 460px", display: "flex", flexDirection: "column", gap: 0 }}>
            {FAQS.map((faq, i) => (
              <details key={faq.q} style={{ borderTop: "1.5px solid rgba(1,14,37,.12)", paddingTop: i === 0 ? 0 : undefined }}>
                <summary style={{ padding: "20px 0", fontSize: "clamp(16px, 1.4vw, 19px)", fontWeight: 700, cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  {faq.q}
                  <span style={{ fontSize: 22, color: "#FE5C02", flexShrink: 0 }}>+</span>
                </summary>
                <p style={{ fontSize: 16.5, color: "#3A4158", lineHeight: 1.65, margin: "0 0 20px", maxWidth: 560 }}>{faq.a}</p>
              </details>
            ))}
            <div style={{ borderTop: "1.5px solid rgba(1,14,37,.12)" }} />
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────── */}
      <section className="ck-section" style={{ background: "#010E25", borderRadius: 48, margin: "0 0 clamp(24px, 4vw, 48px)" }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(32px, 4.4vw, 64px)", color: "#fff", maxWidth: 760 }}>
            Cuéntanos qué tarea te quita más tiempo y te decimos qué <span style={{ color: "#FE5C02" }}>trabajador la haría</span>.
          </h2>
          <a
            className="ck-btn ck-btn-primary"
            href={waLink("Hola, quiero saber qué trabajador de IA puede hacer esta tarea en mi empresa")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ minHeight: 58, fontSize: 18, padding: "0 32px" }}
          >
            Hablemos gratis ↗
          </a>
          <p className="ck-hand" style={{ fontSize: 24, color: "#FFDCC7", transform: "rotate(-2deg)" }}>sin compromiso · diagnóstico en la misma llamada</p>
        </div>
      </section>

      {/* ── CONTACTO ─────────────────────────────────────────── */}
      <section id="contacto" className="ck-section">
        <div className="ck-wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 64 }}>
          <div className="ck-reveal" style={{ flex: "1 1 480px", minWidth: 0, background: "#fff", borderRadius: 32, padding: "clamp(24px, 4vw, 44px)", display: "flex", flexDirection: "column", gap: 20, boxShadow: "0 40px 80px -60px rgba(1,14,37,.5)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span className="ck-eyebrow">Hablemos</span>
              <h2 style={{ fontSize: "clamp(30px, 3.6vw, 48px)" }}>Cuéntanos de tu negocio</h2>
              <p className="ck-hand" style={{ fontSize: 24, color: "#C94400" }}>A ti te atiende una persona ↓</p>
            </div>
            <ContactForm />
          </div>
          <div className="ck-phone-stage" style={{ flex: "1 1 340px", minWidth: 0, display: "flex", justifyContent: "center", perspective: 1300, padding: "32px 0", position: "relative" }}>
            <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: "min(380px, 90%)", aspectRatio: "1 / 1", borderRadius: "50%", background: "#E4DEFF", transform: "translate(-50%, -50%)" }} />
            <div className="ck-phone" aria-hidden="true" style={{ position: "relative", width: 310, maxWidth: "100%", height: 600, borderRadius: 44, border: "10px solid #010E25", background: "#EFE7DD", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "30px 50px 80px -40px rgba(1,14,37,.65)" }}>
              <div style={{ background: "#010E25", color: "#fff", padding: "22px 18px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 42, height: 42, borderRadius: "50%", background: "#FE5C02", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                  <LogoSymbol size={28} inverted />
                </span>
                <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                  <strong style={{ fontWeight: 600, fontSize: 15 }}>Arnaldo · ClicKonversion</strong>
                  <span style={{ fontSize: 12.5, color: "rgba(255,255,255,.7)" }}>te respondo yo</span>
                </div>
              </div>
              <div style={{ flex: 1, padding: "18px 14px", display: "flex", flexDirection: "column", gap: 10, justifyContent: "flex-end", fontSize: 14, lineHeight: 1.4 }}>
                <div className="ck-msg" style={{ alignSelf: "flex-start", maxWidth: "86%", background: "#fff", borderRadius: "16px 16px 16px 4px", padding: "10px 14px" }}>¡Hola! Cuéntame de tu empresa y te digo qué trabajador te hace falta primero.</div>
                <div className="ck-msg ck-m2" style={{ alignSelf: "flex-end", maxWidth: "86%", background: "#D3F2E3", borderRadius: "16px 16px 4px 16px", padding: "10px 14px" }}>Tengo una empresa de logística y pierdo mucho tiempo en cobros.</div>
                <div className="ck-msg ck-m3" style={{ alignSelf: "flex-start", maxWidth: "86%", background: "#fff", borderRadius: "16px 16px 16px 4px", padding: "10px 14px" }}>Perfecto, el trabajador de contabilidad te resuelve eso. Te explico cómo.</div>
                <div className="ck-msg ck-m4 ck-typing" style={{ alignSelf: "flex-start", background: "#fff", borderRadius: "16px 16px 16px 4px", padding: "12px 14px" }}><span /><span /><span /></div>
              </div>
            </div>
            <p className="ck-hand" aria-hidden="true" style={{ position: "absolute", right: 0, bottom: 6, fontSize: 24, color: "#C94400", transform: "rotate(-6deg)" }}>así de rápido ↗</p>
          </div>
        </div>
      </section>

    </MarketingLayout>
  )
}
