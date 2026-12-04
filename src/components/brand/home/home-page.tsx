// Home de ClicKonversion: trabajadores digitales con IA.
// Textos de la home publicada (reposicionamiento, Fase 1) con el lenguaje visual de la home anterior:
// escena 3D en el hero, tarjetas que se inclinan, la máquina y la mano con el sello giratorio,
// escalones del proceso y el teléfono de contacto.
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { ContactForm } from "@/components/marketing/contact-form"
import { MarqueeBands } from "@/components/brand/marquee-bands"
import { TeamGrid } from "@/components/brand/team-grid"
import { FreeAuditSection } from "@/components/brand/home-promos"
import { LogoSymbol } from "@/components/ui/logo-wordmark"
import { waLink } from "@/lib/whatsapp"
import { HomeHeroScene } from "./home-hero-scene"
import "./home.css"

export const HOME_FAQS = [
  { q: "¿Reemplaza a mis empleados?", a: "No. Los trabajadores digitales se hacen cargo de las tareas repetitivas para que tu equipo humano haga lo que solo una persona puede hacer: decidir, relacionarse y crear." },
  { q: "¿Y si la IA se equivoca?", a: "Todo lo importante pasa por una persona antes de ejecutarse. Las aprobaciones las defines tú: sin tu visto bueno, el trabajador no actúa." },
  { q: "¿Cuánto cuesta?", a: "Cobramos una implementación inicial y una suscripción mensual por trabajador activo. El diagnóstico es gratis. Escríbenos y te cotizamos según tu operación." },
  { q: "¿Necesito cambiar mis programas?", a: "No. Conectamos los sistemas que ya usas: tu facturador, WhatsApp Business, Google Sheets y el CRM que tengas. Sin migrar nada." },
]

const HERO_QUESTIONS = ["¿Tareas que no se cumplen?", "¿Los mismos errores cada semana?", "¿Persigues a todos por un reporte?"]

const PAIN_CARDS = [
  { bg: "#E4DEFF", q: "Pides el reporte y llega tarde, incompleto o no llega." },
  { bg: "#FFDCC7", q: "Los mismos errores en facturas, pedidos y precios." },
  { bg: "#D3F2E3", q: "Clientes que escriben y nadie responde a tiempo." },
  { bg: "#D6EBFF", q: "Tienes que estar encima de todos para que las cosas pasen." },
]

const COMPARE_ROWS = [
  { label: "Horario", manual: "Cuando hay alguien", digital: "Todos los días, a toda hora" },
  { label: "Olvidos", manual: "Depende de quién la haga", digital: "La tarea corre sola cada vez" },
  { label: "Errores de copiado", manual: "Frecuentes", digital: "Los datos pasan directo entre sistemas" },
  { label: "Reporte", manual: "Hay que pedirlo", digital: "Llega solo cada mañana" },
  { label: "Control", manual: "No sabes quién hizo qué", digital: "Todo queda registrado; lo importante lo aprueba una persona" },
]

// «Revisión de documentos» todavía no tiene página propia: enlaza al pilar.
const WORKERS = [
  { id: "contabilidad", tag: "[CONTABILIDAD]", i: "CC", name: "Contabilidad y cobranza", bg: "#D3F2E3", href: "/automatizacion-con-ia/contabilidad", tasks: ["Cruza facturas contra cobros.", "Avisa de cuentas vencidas.", "Calcula la ganancia real y prepara el cierre del mes."] },
  { id: "operaciones", tag: "[OPERACIONES]", i: "OP", name: "Operaciones y seguimiento", bg: "#D6EBFF", href: "/automatizacion-con-ia/operaciones", tasks: ["Sigue cada pedido o servicio.", "Avisa al cliente cada cambio de estado.", "Pide lo que falta."] },
  { id: "documentos", tag: "[DOCUMENTOS]", i: "RD", name: "Revisión de documentos", bg: "#E4DEFF", href: "/automatizacion-con-ia", tasks: ["Compara facturas de proveedores, órdenes de compra y contratos contra lo acordado.", "Avisa de diferencias."] },
  { id: "atencion-whatsapp", tag: "[VENTAS]", i: "VA", name: "Ventas y atención (WhatsApp)", bg: "#FFDCC7", href: "/automatizacion-con-ia/atencion-whatsapp", tasks: ["Responde y cotiza con los precios cargados.", "Agenda.", "Pasa a una persona cuando hace falta."] },
  { id: "marketing", tag: "[MARKETING]", i: "MK", name: "Marketing", bg: "#FFF8F0", href: "/automatizacion-con-ia/marketing", line: true, tasks: ["Arma el calendario de publicaciones.", "Redacta piezas.", "Reporta leads y costo por lead."] },
]

const PROCESS_STEPS = [
  { n: "01", tag: "[DIAGNÓSTICO]", bg: "#D3F2E3", t: "Diagnóstico", d: "Revisamos cómo trabaja hoy tu empresa y dónde se pierde tiempo y dinero." },
  { n: "02", tag: "[DISEÑO]", bg: "#D6EBFF", t: "Diseñamos los flujos", d: "Qué hace cada trabajador, con qué datos y qué aprueba una persona." },
  { n: "03", tag: "[CONFIGURACIÓN]", bg: "#E4DEFF", t: "Configuramos y conectamos", d: "Facturador, WhatsApp, Sheets, CRM. Sin cambiar tus herramientas." },
  { n: "04", tag: "[MANTENIMIENTO]", bg: "#FFDCC7", t: "Lo cuidamos cada mes", d: "Monitoreo, ajustes y nuevos puestos cuando los necesites." },
]

const REPORT_LINES = [
  "Contabilidad: 14 facturas cruzadas",
  "Operaciones: 6 actualizaciones de estado",
  "Atención WA: 11 mensajes respondidos",
  "Marketing: 1 publicación agendada",
]

const TRUST_RULES = [
  { icon: "lock", t: "Sin movimientos no autorizados", d: "Ningún trabajador digital mueve dinero, firma ni envía documentos a terceros sin aprobación de una persona." },
  { icon: "log", t: "Todo queda registrado", d: "Cada acción queda en el panel. Siempre sabes quién hizo qué y cuándo." },
  { icon: "data", t: "Transparencia de datos", d: "El cliente sabe dónde se guardan sus datos y qué modelo los procesa: Grok (xAI), OpenAI o Claude." },
] as const

function RuleIcon({ name }: { name: "lock" | "log" | "data" }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      {name === "lock" && (<><rect x="5" y="11" width="14" height="10" rx="2.5" {...p} /><path d="M8 11V8a4 4 0 0 1 8 0v3" {...p} /><path d="M12 15v2.5" {...p} /></>)}
      {name === "log" && (<><rect x="5" y="3.5" width="14" height="17" rx="2.5" {...p} /><path d="M9 8.5h6M9 12h6M9 15.5h3.5" {...p} /></>)}
      {name === "data" && (<><ellipse cx="12" cy="6" rx="7" ry="2.8" {...p} /><path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" {...p} /><path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" {...p} /></>)}
    </svg>
  )
}

export function HomePage() {
  return (
    <MarketingLayout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="ck-dots hm-hero">
        <div className="ck-wrap hm-hero-grid">
          <div className="hm-hero-txt">
            <div className="hm-asks">
              {HERO_QUESTIONS.map((q) => <span key={q}>{q}</span>)}
            </div>
            <h1>
              Delégale la operación a <span className="hm-or">trabajadores digitales</span> con IA.
            </h1>
            <p className="hm-lead">
              Cumplen cada tarea, todos los días, sin olvidos. Nosotros mapeamos tus procesos, armamos los flujos y conectamos todo a tus herramientas. Tú solo recibes el Informe CEO cada mañana en WhatsApp.
            </p>
            <div className="hm-ctas">
              <a className="ck-btn ck-btn-primary hm-btn-lg" href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")} target="_blank" rel="noopener noreferrer">Quiero mi diagnóstico gratis ↗</a>
              <a className="ck-btn ck-btn-line hm-btn-lg" href="#equipo">Ver cómo trabajan ↓</a>
            </div>
            <p className="ck-hand hm-hand">↳ A ti te atiende una persona; tu operación, tu equipo digital.</p>
          </div>
          <HomeHeroScene />
        </div>
      </section>

      <MarqueeBands />

      {/* ── 01 · ¿TE SUENA? ──────────────────────────────────── */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="hm-head ck-reveal">
            <span className="ck-eyebrow">01 · ¿Te suena alguno de estos?</span>
            <h2>El problema no es tu empresa. <span className="hm-or">Es el trabajo repetitivo.</span></h2>
          </div>
          <div className="hm-pains">
            {PAIN_CARDS.map((c, i) => (
              <div key={c.q} className="hm-pain" style={{ background: c.bg }}>
                <span className="ck-mono">0{i + 1}</span>
                <p className="hm-pain-q">«{c.q}»</p>
              </div>
            ))}
          </div>
          <div className="hm-verdict ck-reveal">
            <span className="hm-verdict-mark" aria-hidden="true"><LogoSymbol size={40} /></span>
            <p><strong>No es tu gente.</strong> Es trabajo repetitivo que nadie debería hacer a mano. Déjaselo a tu equipo digital y que tu equipo humano haga lo que solo una persona puede hacer.</p>
          </div>
        </div>
      </section>

      {/* ── 02 · COMPARACIÓN ─────────────────────────────────── */}
      <section className="ck-section hm-white hm-top-round">
        <div className="ck-wrap">
          <div className="hm-head ck-reveal">
            <span className="ck-eyebrow">02 · La diferencia es clara</span>
            <h2>A mano vs. <span className="hm-or">con tu equipo digital.</span></h2>
          </div>
          <div className="hm-vs">
            <div className="ck-tilt ck-tilt-l hm-vs-card hm-vs-manual">
              <span className="ck-mono hm-vs-k">A MANO</span>
              <ul>
                {COMPARE_ROWS.map((r) => (
                  <li key={r.label}><span className="ck-mono">{r.label}</span><b><i className="hm-x" aria-hidden="true" />{r.manual}</b></li>
                ))}
              </ul>
            </div>
            <div className="ck-tilt ck-tilt-r hm-vs-card hm-vs-digital">
              <span className="ck-mono hm-vs-k">CON UN TRABAJADOR DIGITAL</span>
              <ul>
                {COMPARE_ROWS.map((r) => (
                  <li key={r.label}><span className="ck-mono">{r.label}</span><b><i className="hm-ok" aria-hidden="true" />{r.digital}</b></li>
                ))}
              </ul>
            </div>
            <div className="hm-seal" aria-hidden="true">
              <svg className="ck-ring" viewBox="0 0 200 200">
                <defs><path id="hmring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
                <text className="ck-ring-text"><textPath href="#hmring">¡CONVERTIMOS CLICS EN VENTAS! · </textPath></text>
              </svg>
              <span><LogoSymbol size={54} /></span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 · TU EQUIPO DIGITAL ───────────────────────────── */}
      <section id="equipo" className="ck-section hm-white hm-team-sec">
        <div className="ck-wrap">
          <div className="hm-head hm-head-split ck-reveal">
            <div>
              <span className="ck-eyebrow">03 · Tu equipo digital</span>
              <h2>Cinco puestos. <span className="hm-or">Un solo jefe: tú.</span></h2>
            </div>
            <a className="ck-btn ck-btn-dark" href={waLink("Hola, quiero saber qué trabajadores necesita mi empresa")} target="_blank" rel="noopener noreferrer">¿Cuáles necesito? →</a>
          </div>
          <div className="hm-workers">
            {WORKERS.map((w) => (
              <Link key={w.id} href={w.href} className={`ck-svc hm-worker${w.line ? " is-line" : ""}`} style={{ background: w.bg }}>
                <div className="hm-worker-top">
                  <span className="ck-tag" style={{ background: "#fff" }}>{w.tag}</span>
                  <span className="ck-mono hm-online"><i />EN LÍNEA</span>
                </div>
                <div className="ck-q hm-worker-id">
                  <span className="hm-av-lg" style={{ background: w.bg }}>{w.i}</span>
                  <div><strong>{w.name}</strong><span className="ck-mono">Reporta a: ti</span></div>
                </div>
                <div className="ck-ttl hm-worker-body">
                  <ul>{w.tasks.map((t) => <li key={t}>{t}</li>)}</ul>
                  <span className="hm-more">Ver qué hace <span className="ck-arrow">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 · PROCESO ─────────────────────────────────────── */}
      <section className="ck-section hm-navy">
        <div className="ck-wrap hm-process">
          <div className="hm-head ck-reveal">
            <span className="ck-eyebrow hm-eb-dark">04 · El proceso</span>
            <h2>Tú no configuras nada. <span className="hm-or">Nosotros sí.</span></h2>
            <p className="hm-sub-dark">Más de 8 años en marketing, ventas y soporte, y sistemas en marcha en empresas reales.</p>
          </div>
          <div className="ck-steps hm-steps">
            <svg className="ck-trail" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path className="ck-trail-line" d="M0 100 C 30 92, 55 60, 100 0" vectorEffect="non-scaling-stroke" />
            </svg>
            {PROCESS_STEPS.map((s, i) => (
              <div key={s.n} className={`ck-step ck-s${i + 1} hm-step`}>
                <div className="hm-step-top">
                  <span className="hm-step-n">{s.n}</span>
                  <span className="ck-tag" style={{ background: s.bg }}>{s.tag}</span>
                </div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 · INFORME CEO ─────────────────────────────────── */}
      <section className="ck-section">
        <div className="ck-wrap hm-report-grid">
          <div className="hm-report-txt ck-reveal">
            <span className="ck-eyebrow">05 · Informe CEO</span>
            <h2>Así llega tu <span className="hm-or">resumen de hoy</span>.</h2>
            <p>Cada mañana a las 7:00 a.m. recibes en WhatsApp las ventas de ayer, los cobros pendientes, los pedidos atrasados y lo que hizo cada trabajador mientras tú dormías.</p>
            <a className="ck-btn ck-btn-primary hm-btn-lg" href={waLink("Hola, quiero recibir el Informe CEO todos los días")} target="_blank" rel="noopener noreferrer">Quiero este informe ↗</a>
          </div>
          <div className="hm-report-stage" aria-hidden="true">
            <div className="hm-report-back" />
            <div className="hm-report">
              <div className="hm-report-h">
                <span className="hm-report-av"><LogoSymbol size={26} inverted /></span>
                <div><strong>Panel de operaciones</strong><small>hoy · 7:00 a.m.</small></div>
                <span className="ck-mono hm-ex">EJEMPLO</span>
              </div>
              <div className="hm-report-msg">
                <span className="ck-mono hm-report-k">INFORME CEO — HOY</span>
                <div className="hm-report-big">
                  <span className="ck-mono">VENTAS DE AYER</span>
                  <b>$3.420</b>
                  <small>8 pedidos · +12% vs semana anterior</small>
                </div>
                <div className="hm-report-tiles">
                  <div><span className="ck-mono">COBROS PEND.</span><b>$890</b><small>2 facturas</small></div>
                  <div className="is-alert"><span className="ck-mono">ATRASADOS</span><b>1</b><small>Pedido #047</small></div>
                </div>
                <span className="ck-mono hm-report-k2">LO QUE HICIERON TUS TRABAJADORES</span>
                <ul>{REPORT_LINES.map((l) => <li key={l}>{l}</li>)}</ul>
                <small className="hm-report-time">7:00 ✓✓</small>
              </div>
            </div>
            <p className="ck-hand hm-report-hand">mientras tú dormías ↗</p>
          </div>
        </div>
      </section>

      {/* ── 06 · CASO BOX TO GO ──────────────────────────────── */}
      <section className="ck-section hm-white hm-round">
        <div className="ck-wrap">
          <div className="hm-head ck-reveal">
            <span className="ck-eyebrow">06 · Caso real</span>
            <h2>Box To Go: logística con <span className="hm-or">equipo digital.</span></h2>
          </div>
          <div className="hm-case">
            <div className="hm-case-txt">
              <span className="ck-tag" style={{ background: "#fff" }}>[LOGÍSTICA · REPÚBLICA DOMINICANA]</span>
              <p>Agente de carga con operaciones en múltiples países. Automatizamos el seguimiento de embarques, la cobranza y la atención a importadores por WhatsApp.</p>
              <Link className="ck-btn ck-btn-dark" href="/projects">Ver el caso completo →</Link>
            </div>
            <div className="hm-case-metrics">
              {[
                { label: "Tiempo de respuesta", before: "Horas", after: "Minutos" },
                { label: "Errores de facturación", before: "Frecuentes", after: "Cero" },
              ].map((m, i) => (
                <div key={m.label} className={`hm-metric${i ? " is-2" : ""}`}>
                  <span className="ck-mono">{m.label}</span>
                  <s>{m.before}</s>
                  <b>{m.after}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 07 · REGLAS DE CONFIANZA ─────────────────────────── */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="hm-head ck-reveal">
            <span className="ck-eyebrow">07 · Cómo protegemos tu operación</span>
            <h2>Nuestros <span className="hm-or">límites no negociables</span>.</h2>
          </div>
          <div className="hm-rules">
            {TRUST_RULES.map((r, i) => (
              <div key={r.t} className="hm-rule">
                <div className="hm-rule-top">
                  <span className="hm-rule-ic"><RuleIcon name={r.icon} /></span>
                  <span className="ck-mono">REGLA 0{i + 1}</span>
                </div>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 08 · SEO Y ADS ───────────────────────────────────── */}
      <section className="ck-section hm-sky">
        <div className="ck-wrap">
          <div className="hm-head hm-head-split ck-reveal">
            <div>
              <span className="ck-eyebrow">08 · Servicio 2</span>
              <h2>¿Necesitas más clientes primero? <span className="hm-or-deep">SEO y anuncios que llevan a WhatsApp.</span></h2>
              <p style={{ margin: 0, maxWidth: 640, fontSize: 17, color: "#010E25" }}>
                Si el píxel no registra todas las ventas de tus anuncios, lee{" "}
                <Link href="/blog/api-de-conversiones-meta" style={{ color: "#C94400", fontWeight: 700 }}>qué es la API de conversiones de Meta (CAPI) y cómo configurarla</Link>.
              </p>
            </div>
            <div className="hm-sky-btns">
              <Link className="ck-btn ck-btn-dark" href="/seo">SEO →</Link>
              <Link className="ck-btn ck-btn-primary" href="/publicidad/meta-ads">Meta Ads →</Link>
            </div>
          </div>
        </div>
        <FreeAuditSection />
      </section>

      {/* ── 09 · QUIÉNES SOMOS ───────────────────────────────── */}
      <section className="ck-section hm-white hm-round">
        <div className="ck-wrap hm-people">
          <div className="hm-head hm-head-split ck-reveal">
            <div>
              <span className="ck-eyebrow">09 · Quiénes somos</span>
              <h2>Hablas con quien <span className="hm-or">hace el trabajo</span>.</h2>
            </div>
            <p className="hm-split-p">Somos Arnaldo, Abisai y Yoli — con sede en Valencia, Venezuela, y clientes en LATAM, España y EE. UU.</p>
          </div>
          <TeamGrid />
          <p className="ck-hand hm-people-hand">A ti te atiende una persona; tu operación, tu equipo digital.</p>
        </div>
      </section>

      {/* ── 10 · FAQ ─────────────────────────────────────────── */}
      <section className="ck-section">
        <div className="ck-wrap hm-faq-grid">
          <div className="hm-faq-side">
            <span className="ck-eyebrow">10 · Preguntas frecuentes</span>
            <h2>Lo que todos <span className="hm-or">preguntan primero</span>.</h2>
            <span className="ck-hand hm-faq-hand">¿otra duda? escríbenos ↘</span>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, tengo una pregunta sobre los trabajadores digitales")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos por WhatsApp</a>
          </div>
          <div className="hm-faq">
            {HOME_FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <span className="ck-mono hm-faq-n">0{i + 1}</span>
                  <span className="hm-faq-q">{f.q}</span>
                  <span className="hm-faq-plus" aria-hidden="true">+</span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────── */}
      <section className="ck-section hm-navy hm-final">
        <div className="hm-final-dots" aria-hidden="true" />
        <div className="ck-wrap hm-final-in">
          <h2>Cuéntanos qué tarea te quita más tiempo y te decimos qué <span className="hm-or">trabajador la haría</span>.</h2>
          <a className="ck-btn ck-btn-primary on-dark hm-btn-xl" href={waLink("Hola, quiero saber qué trabajador de IA puede hacer esta tarea en mi empresa")} target="_blank" rel="noopener noreferrer">Hablemos gratis ↗</a>
          <p className="ck-hand hm-final-hand">sin compromiso · diagnóstico en la misma llamada</p>
        </div>
      </section>

      {/* ── CONTACTO ─────────────────────────────────────────── */}
      <section id="contacto" className="ck-section">
        <div className="ck-wrap hm-contact">
          <div className="ck-reveal hm-contact-card">
            <div className="hm-contact-h">
              <span className="ck-eyebrow">Hablemos</span>
              <h2>Cuéntanos de tu negocio</h2>
              <p className="ck-hand">A ti te atiende una persona ↓</p>
            </div>
            <ContactForm />
          </div>
          <div className="ck-phone-stage hm-phone-stage">
            <div aria-hidden="true" className="hm-phone-blob" />
            <div className="ck-phone hm-phone" aria-hidden="true">
              <div className="hm-phone-h">
                <span className="hm-phone-av"><LogoSymbol size={28} inverted /></span>
                <div><strong>Arnaldo · ClicKonversion</strong><small>te respondo yo</small></div>
              </div>
              <div className="hm-phone-chat">
                <div className="ck-msg hm-in">¡Hola! Cuéntame de tu empresa y te digo qué trabajador te hace falta primero.</div>
                <div className="ck-msg ck-m2 hm-out">Tengo una empresa de logística y pierdo mucho tiempo en cobros.</div>
                <div className="ck-msg ck-m3 hm-in">Perfecto, el trabajador de contabilidad te resuelve eso. Te explico cómo.</div>
                <div className="ck-msg ck-m4 ck-typing hm-in hm-typing"><span /><span /><span /></div>
              </div>
            </div>
            <p className="ck-hand hm-phone-hand" aria-hidden="true">así de rápido ↗</p>
          </div>
        </div>
      </section>
    </MarketingLayout>
  )
}
