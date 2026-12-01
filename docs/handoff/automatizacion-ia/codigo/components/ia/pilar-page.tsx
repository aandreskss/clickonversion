// /automatizacion-con-ia — Página pilar. Ángulo: un equipo digital con puestos, tareas y límites claros.
// Visual propio: organigrama (tú arriba, cuatro trabajadores de IA y el panel). Color: marino + los 4 pasteles.
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { IaCrumbs, IaJsonLd, IaFaqSection, IaCta, type Faq } from "./ia-shared"

export const PILAR_FAQ: Faq[] = [
  { q: "¿Qué es un trabajador de IA?", a: "Es un puesto digital con una tarea concreta, por ejemplo cruzar facturas contra cobros o avisar al cliente del estado de su pedido. Usa inteligencia artificial y tus herramientas para hacer ese trabajo todos los días, con reglas claras de lo que puede hacer solo y lo que debe consultarte." },
  { q: "¿Reemplaza a mi equipo?", a: "No. Se encarga del trabajo repetitivo que nadie debería hacer a mano, para que tu equipo se concentre en lo que requiere criterio, trato humano o negociación. Cuando algo necesita una persona, el trabajador te avisa." },
  { q: "¿Tengo que cambiar mis herramientas?", a: "No. Conectamos los trabajadores a lo que ya usas: tu facturador, WhatsApp Business, Google Sheets, tu CRM, el correo o Drive." },
  { q: "¿Qué modelos de IA usan?", a: "Trabajamos con Grok, OpenAI y Claude, y elegimos el más adecuado para cada tarea. Si un proveedor falla o sube de precio, lo cambiamos sin que tu operación se detenga." },
  { q: "¿Qué pasa con mis datos?", a: "Sabes dónde se guardan y qué modelo los procesa. Todo lo que hace cada trabajador queda registrado en el panel: qué hizo, cuándo y con qué dato." },
  { q: "¿Cuánto cuesta?", a: "Tiene dos partes: una implementación (mapeo, diseño de flujos, conexión de herramientas y puesta en marcha) y una suscripción mensual por trabajador (monitoreo, ajustes y soporte). El precio se define después del diagnóstico gratuito, según cuántos puestos necesitas y la complejidad de tus procesos." },
]

const WORKERS = [
  { id: "contabilidad", k: "CONTABILIDAD Y COBRANZA", s: "Contabilidad", i: "CC", tasks: ["Cruza facturas contra cobros", "Avisa de cuentas vencidas", "Calcula la ganancia real por operación"], bg: "#E4DEFF" },
  { id: "operaciones", k: "OPERACIONES Y SEGUIMIENTO", s: "Operaciones", i: "OP", tasks: ["Sigue cada pedido o servicio", "Avisa al cliente cada cambio de estado", "Pide lo que falta"], bg: "#D3F2E3" },
  { id: "atencion-whatsapp", k: "VENTAS Y ATENCIÓN (WHATSAPP)", s: "Atención WhatsApp", i: "VA", tasks: ["Responde y cotiza con tus precios", "Agenda citas y reuniones", "Pasa a una persona cuando hace falta"], bg: "#FFDCC7" },
  { id: "marketing", k: "MARKETING", s: "Marketing", i: "MK", tasks: ["Arma el calendario de publicaciones", "Redacta piezas de contenido", "Reporta leads y costo por lead"], bg: "#D6EBFF" },
]

const PAINS = [
  "Pides el reporte y llega tarde, incompleto o no llega.",
  "Los mismos errores en facturas, pedidos y precios.",
  "Clientes que escriben y nadie responde a tiempo.",
  "Tienes que estar encima de todos para que las cosas pasen.",
]

const STEPS = [
  { n: "01", t: "Diagnóstico", d: "Revisamos cómo trabaja hoy tu empresa y dónde se pierde tiempo y dinero." },
  { n: "02", t: "Diseñamos los flujos", d: "Qué hace cada trabajador, con qué datos y qué aprueba siempre una persona." },
  { n: "03", t: "Configuramos y conectamos", d: "Facturador, WhatsApp, Sheets, CRM. Sin cambiar tus herramientas." },
  { n: "04", t: "Lo cuidamos cada mes", d: "Monitoreo, ajustes y nuevos puestos cuando los necesites." },
]

const RULES = [
  "Ningún trabajador mueve dinero, firma ni envía documentos a terceros sin aprobación de una persona.",
  "Todo queda registrado en el panel: qué hizo, cuándo y con qué dato.",
  "Sabes dónde se guardan tus datos y qué modelo los procesa.",
]

export function PilarPage() {
  return (
    <MarketingLayout
      active="ai"
      whatsapp={{ message: "¿Qué tarea te quita más tiempo cada semana? Te digo qué trabajador de IA la haría.", replies: ["Quiero mi diagnóstico", "¿Cómo funciona?", "Ver el equipo"] }}
    >
      <IaJsonLd path="/automatizacion-con-ia" name="Equipo de IA para empresas" description="Trabajadores digitales con IA para contabilidad, operaciones, atención por WhatsApp y marketing, con reglas de aprobación, un panel de operaciones y el Informe CEO diario." serviceType="Automatización empresarial con IA" faq={PILAR_FAQ} />

      {/* Hero */}
      <section className="pil-hero">
        <div className="pil-dots" aria-hidden="true" />
        <div className="ck-wrap">
          <IaCrumbs dark />
          <div className="pil-hero-grid">
            <div>
              <span className="ck-tag pil-tag">[IA] · EQUIPO DIGITAL PARA TU EMPRESA</span>
              <h1>Automatiza tu empresa con un <span className="pil-hl">equipo de trabajadores de IA</span>.</h1>
              <p className="pil-lead">Un equipo digital que ejecuta tus procesos repetitivos (cobranza, seguimiento de pedidos, atención y contenido) todos los días, sin olvidos. Tú decides qué aprueban solos y qué te consultan.</p>
              <div className="ia-ctas">
                <a className="ck-btn ck-btn-primary on-dark" href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")} target="_blank" rel="noopener noreferrer">Quiero mi diagnóstico gratis →</a>
                <a className="ck-btn pil-ghost" href="#equipo">Ver el equipo ↓</a>
              </div>
            </div>
            <div className="pil-org" role="img" aria-label="Organigrama: tú a la cabeza, cuatro trabajadores de IA por área y un panel que muestra todo lo que hacen">
              <div className="pil-boss"><span className="ck-mono">DIRECCIÓN</span><b>Tú</b><small>apruebas lo importante</small></div>
              <i className="pil-line" aria-hidden="true" />
              <div className="pil-team">
                {WORKERS.map((w) => (
                  <div key={w.id} className="pil-node" style={{ background: w.bg }}>
                    <span className="pil-av">{w.i}</span>
                    <b>{w.s}</b>
                    <small className="ck-mono"><i className="ia-live" />en línea</small>
                  </div>
                ))}
              </div>
              <div className="pil-panel"><span className="ck-mono">PANEL DE OPERACIONES</span><b>Todo lo que hacen, en un solo lugar</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* Dolores */}
      <section className="ck-section">
        <div className="ck-wrap pil-pain-grid">
          <div>
            <span className="ck-eyebrow">¿Te suena?</span>
            <h2>El problema no es tu gente.</h2>
            <p className="ia-sub">Es trabajo repetitivo que nadie debería hacer a mano. Déjaselo a tu equipo digital y que tu equipo humano haga lo que solo una persona puede hacer.</p>
          </div>
          <ul className="pil-pains">
            {PAINS.map((p, i) => <li key={p}><span className="ck-mono">0{i + 1}</span>{p}</li>)}
          </ul>
        </div>
      </section>

      {/* Equipo */}
      <section id="equipo" className="ck-section pil-team-sec">
        <div className="ck-wrap">
          <div className="ia-head ia-head-split">
            <div><span className="ck-eyebrow">Tu equipo digital</span><h2>Cada puesto tiene tareas, datos y límites claros.</h2></div>
            <p>Empieza con un trabajador y suma más cuando los necesites.</p>
          </div>
          <div className="pil-workers">
            {WORKERS.map((w) => (
              <Link key={w.id} href={`/automatizacion-con-ia/${w.id}`} className="pil-worker" style={{ ["--ia-c" as string]: w.bg }}>
                <div className="pil-worker-h"><span className="pil-av">{w.i}</span><span className="ck-mono">{w.k}</span></div>
                <ul>{w.tasks.map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="pil-worker-go">Ver puesto →</span>
              </Link>
            ))}
          </div>
          <Link href="/automatizacion-con-ia/panel-de-operaciones" className="pil-panel-link">
            <span className="ck-mono">+ PANEL DE OPERACIONES</span>
            <strong>Pedidos, facturas, cobros y ganancia real en un solo lugar, y el Informe CEO cada mañana en tu WhatsApp.</strong>
            <i aria-hidden="true">→</i>
          </Link>
        </div>
      </section>

      {/* Cómo lo armamos */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="ia-head"><span className="ck-eyebrow">Cómo lo armamos</span><h2>Tú no configuras nada. Nosotros sí.</h2></div>
          <ol className="pil-steps">
            {STEPS.map((s) => <li key={s.n}><span className="ck-mono">{s.n}</span><strong>{s.t}</strong><p>{s.d}</p></li>)}
          </ol>
        </div>
      </section>

      {/* Reglas + modelos */}
      <section className="ck-section pil-rules-sec">
        <div className="ck-wrap pil-rules-grid">
          <div className="pil-rules">
            <span className="ck-eyebrow" style={{ color: "rgba(255,248,240,.6)" }}>Reglas de aprobación y datos</span>
            <h2>Un trabajador digital hace lo que le asignas. Y nada más.</h2>
            <ul>{RULES.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div className="pil-models">
            <span className="ck-mono">MODELOS DE IA</span>
            <div className="pil-model-chips"><span>Grok</span><span>OpenAI</span><span>Claude</span></div>
            <p>No dependes de un solo proveedor. Elegimos el modelo más adecuado para cada tarea y lo cambiamos si uno falla o sube de precio. Tu operación no para por decisiones de terceros.</p>
          </div>
        </div>
      </section>

      {/* Inversión */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="ia-head ia-head-split">
            <div><span className="ck-eyebrow">Inversión</span><h2>Dos partes, sin sorpresas.</h2></div>
            <p>Los precios se definen después del diagnóstico, según el número de trabajadores y la complejidad de tus procesos.</p>
          </div>
          <div className="pil-invest">
            <article>
              <span className="ck-mono">01 · UNA VEZ</span>
              <h3>Implementación</h3>
              <p>Mapeo de procesos, diseño de flujos, conexión de tus herramientas y puesta en marcha.</p>
            </article>
            <span className="pil-plus" aria-hidden="true">+</span>
            <article className="is-dark">
              <span className="ck-mono">02 · CADA MES</span>
              <h3>Suscripción por trabajador</h3>
              <p>Monitoreo, ajustes y soporte continuo. Sumas o quitas puestos cuando quieras.</p>
            </article>
          </div>
          <div className="pil-diag">
            <div><b>Diagnóstico gratis</b><span>Revisamos tus procesos y te decimos qué trabajadores necesitas y cuánto costaría.</span></div>
            <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")} target="_blank" rel="noopener noreferrer">Pedir diagnóstico →</a>
          </div>
        </div>
      </section>

      <IaFaqSection title="Lo que preguntan antes de armar su equipo de IA." items={PILAR_FAQ} wa="Hola, tengo una pregunta sobre los trabajadores de IA" />

      <IaCta
        current="/automatizacion-con-ia"
        tone="navy"
        title="Cuéntanos qué tarea te quita más tiempo."
        text="Te decimos qué trabajador la haría y cuánto te costaría."
        wa="Hola, quiero mi diagnóstico de operaciones gratis"
        button="Pedir diagnóstico gratis"
      />
    </MarketingLayout>
  )
}
