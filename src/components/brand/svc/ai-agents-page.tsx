// /servicios/ai-agents — Ángulo: un agente que atiende, califica y agenda 24/7, y sabe cuándo pasar a un humano.
// Visual propio: conversación con el agente y su «cerebro» (conocimiento, reglas, herramientas). Color: lavanda (IA).
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { SvcCrumbs, SvcJsonLd, SvcFaq, SvcPrices, SvcCta, type Faq } from "./svc-shared"

export const AI_FAQ: Faq[] = [
  { q: "¿Qué diferencia hay entre un agente de IA y un chatbot de botones?", a: "El chatbot de botones solo sigue un menú fijo. El agente de IA entiende lo que la persona escribe con sus palabras, consulta la información de tu negocio, hace preguntas para calificar y actúa: agenda, registra el lead en tu CRM o pasa la conversación a una persona." },
  { q: "¿El agente puede inventar precios o prometer cosas?", a: "Lo diseñamos para que no. Responde solo con la información que le damos, tiene reglas claras de lo que no puede decir y, si no sabe algo, lo pasa a tu equipo en vez de improvisar." },
  { q: "¿En qué canales funciona?", a: "Principalmente WhatsApp, a través de la API oficial, y también Instagram, Messenger y el chat de tu web. Lo conectamos con la plataforma que ya usas, como Callbell, Kommo o SyncLead." },
  { q: "¿Qué modelos de IA usan?", a: "Trabajamos con modelos como Claude, GPT y Gemini, y elegimos según la tarea: precisión, costo y velocidad pesan distinto en atención, ventas o agenda." },
  { q: "¿Mi equipo puede intervenir en las conversaciones?", a: "Sí. Tu equipo ve todas las conversaciones y puede tomar el control cuando quiera. El agente pasa la conversación a una persona cuando el cliente lo pide, cuando hay una queja o cuando está listo para cerrar." },
  { q: "¿Cuánto cuesta mantener el agente?", a: "La configuración es un pago único. Aparte están el uso del modelo de IA y la plataforma de mensajería, que dependen del volumen de conversaciones. Te lo estimamos antes de empezar." },
]

const BRAIN = [
  { k: "CONOCIMIENTO", d: "Tus productos, precios, horarios, políticas y preguntas frecuentes.", bg: "#E4DEFF" },
  { k: "REGLAS", d: "Qué puede decir, qué no, con qué tono y cuándo debe pasar a una persona.", bg: "#fff" },
  { k: "HERRAMIENTAS", d: "Agendar, consultar stock, crear el lead en el CRM o enviar un enlace de pago.", bg: "#D6EBFF" },
  { k: "PASO A HUMANO", d: "Avisa a tu equipo con el resumen de la conversación, sin que el cliente repita nada.", bg: "#FFDCC7" },
]

const USES = [
  { k: "CLÍNICAS", t: "Agenda citas", d: "Responde dudas de tratamientos, propone horarios y confirma la cita." },
  { k: "TIENDAS", t: "Vende por chat", d: "Consulta disponibilidad, recomienda productos y envía el enlace de pago." },
  { k: "INMOBILIARIAS", t: "Califica prospectos", d: "Pregunta presupuesto, zona y plazos, y pasa solo los leads listos." },
  { k: "SERVICIOS", t: "Cotiza y da seguimiento", d: "Toma los datos del proyecto y vuelve a escribir si el cliente no responde." },
]

export function AiAgentsPage() {
  return (
    <MarketingLayout
      active="crm-whatsapp"
      whatsapp={{ message: "¿Te escriben más clientes de los que tu equipo alcanza a responder? Te cuento cómo trabajaría un agente de IA en tu WhatsApp.", replies: ["Quiero un agente de IA", "¿Cómo pasa a un humano?", "Ver precios"] }}
    >
      <SvcJsonLd slug="ai-agents" name="Agentes de IA para WhatsApp y ventas" description="Diseño y configuración de agentes de inteligencia artificial que atienden, califican leads y agendan por WhatsApp, Instagram y web, conectados a tu CRM y con paso a un humano." serviceType="Agentes de inteligencia artificial para atención y ventas" faq={AI_FAQ} />

      {/* Hero */}
      <section className="ai-hero">
        <div className="ck-wrap">
          <SvcCrumbs name="Agentes IA" />
          <div className="ai-hero-grid">
            <div>
              <span className="ck-tag">[IA] · WHATSAPP · INSTAGRAM · WEB</span>
              <h1>Un agente de IA que responde a las <span className="ai-hl">3{"\u00a0"}a.{"\u00a0"}m.</span> y vende como tu mejor vendedor.</h1>
              <p className="sv-lead">Diseñamos agentes de inteligencia artificial que atienden, califican y agendan en WhatsApp las 24 horas, con la información de tu negocio, reglas claras y el paso a una persona cuando hace falta.</p>
              <div className="sv-ctas">
                <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero un agente de IA para mi WhatsApp")} target="_blank" rel="noopener noreferrer">Quiero mi agente →</a>
                <a className="ck-btn ck-btn-line" href="#como-piensa">Cómo piensa</a>
              </div>
            </div>
            <div className="ai-chat" role="img" aria-label="Ejemplo de conversación: el agente responde, agenda una cita y pasa la conversación a una persona">
              <div className="ai-chat-h"><i aria-hidden="true">IA</i><div><b>Asistente de Clínica Sonrisa</b><small className="ck-mono">en línea · responde al instante</small></div></div>
              <p className="ai-m in">Hola, ¿cuánto cuesta una limpieza dental?<small>03:12</small></p>
              <p className="ai-m out">¡Hola! La limpieza cuesta $35 e incluye revisión. ¿Te gustaría agendar? Tengo mañana a las 10:00 o a las 15:30.<small>03:12</small></p>
              <p className="ai-m in">Mañana a las 10 porfa<small>03:13</small></p>
              <p className="ai-m out">Listo, quedó tu cita para mañana a las 10:00 ✓ Te envío la ubicación.<small>03:13</small></p>
              <div className="ai-tool ck-mono">⚙ CITA CREADA EN LA AGENDA · LEAD EN EL CRM</div>
              <span className="ck-mono ai-label">EJEMPLO ILUSTRATIVO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Agente vs chatbot */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head"><span className="ck-eyebrow">No es un menú de botones</span><h2>Chatbot de botones vs. agente de IA.</h2></div>
          <div className="ai-vs" role="table" aria-label="Comparación entre chatbot de botones y agente de IA">
            <div className="ai-vs-row ai-vs-h" role="row"><span role="columnheader" /><span role="columnheader">Chatbot de botones</span><span role="columnheader">Agente de IA</span></div>
            {[
              ["Entiende lo que escribe el cliente", "Solo opciones fijas", "Con sus propias palabras"],
              ["Responde preguntas nuevas", "No", "Con la información de tu negocio"],
              ["Califica al cliente", "Preguntas rígidas", "Conversación natural"],
              ["Actúa (agenda, CRM, pagos)", "Limitado", "Sí, con herramientas"],
              ["Pasa a una persona", "Cuando se rompe el flujo", "Cuando hace falta, con resumen"],
            ].map(([a, b, c]) => (
              <div className="ai-vs-row" role="row" key={a}><span role="cell">{a}</span><span role="cell" className="ai-no">{b}</span><span role="cell" className="ai-yes">{c}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo piensa */}
      <section id="como-piensa" className="ck-section ai-brain-sec">
        <div className="ck-wrap ai-brain-grid">
          <div>
            <span className="ck-eyebrow" style={{ color: "rgba(255,248,240,.6)" }}>Cómo piensa</span>
            <h2>Cuatro piezas que diseñamos contigo.</h2>
            <p>Un buen agente no es solo un modelo de IA: es la información correcta, los límites correctos y las conexiones correctas con tus herramientas.</p>
            <Link href="/blog/agentes-ia-whatsapp" className="sv-link sv-link-lt">Lee: agentes de IA para WhatsApp →</Link>
          </div>
          <div className="ai-brain">
            {BRAIN.map((b) => <article key={b.k} style={{ background: b.bg }}><span className="ck-mono">{b.k}</span><p>{b.d}</p></article>)}
            <span className="ai-core" aria-hidden="true">IA</span>
          </div>
        </div>
      </section>

      {/* Casos de uso */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Casos de uso</span><h2>¿Qué haría un agente en tu negocio?</h2></div>
            <p>Empezamos por el flujo que más tiempo le quita a tu equipo.</p>
          </div>
          <div className="ai-uses">
            {USES.map((u) => <article key={u.k}><span className="ck-mono">{u.k}</span><h3>{u.t}</h3><p>{u.d}</p></article>)}
          </div>
          <div className="ai-integr">
            <b className="ck-mono">SE CONECTA CON</b>
            <span>WhatsApp Business API</span><span>Instagram</span><span>Messenger</span><span>Chat web</span>
            <Link href="/servicios/callbell">Callbell</Link><Link href="/servicios/kommo">Kommo</Link><Link href="/apps">SyncLead</Link><span>Google Calendar</span><span>Google Sheets</span>
          </div>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Inversión</span><h2>Precios de agentes IA</h2></div>
            <p>Pago único de configuración en USD. El uso del modelo y de la plataforma de mensajería va aparte.</p>
          </div>
          <SvcPrices variant="split" accent="#E4DEFF" items={[
            { name: "Agente IA", price: "Desde $350", unit: "pago único", note: "WhatsApp o web", features: ["Diseño de la conversación", "Base de conocimiento de tu negocio", "Reglas, tono y límites", "Paso a una persona", "Pruebas antes de lanzar"], featured: true, wa: "Hola, quiero un agente de IA" },
            { name: "Plan Escala", price: "$1.190", unit: "/mes", note: "+ $350 de configuración inicial", features: ["Agente IA para WhatsApp", "Meta Ads y Google Ads", "SEO técnico + 2 artículos al mes", "Reunión mensual de estrategia"], wa: "Hola, quiero el plan Escala con agente de IA", cta: "Quiero este plan" },
          ]} />
          <p className="sv-fine">Más opciones en <Link href="/pricing">precios</Link>.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="ck-section sv-faq-sec">
        <div className="ck-wrap sv-faq-grid">
          <div className="sv-faq-side">
            <span className="ck-eyebrow">Preguntas frecuentes</span>
            <h2>Lo que te preguntas antes de poner una IA a atender.</h2>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, tengo una pregunta sobre los agentes de IA")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos</a>
          </div>
          <SvcFaq items={AI_FAQ} />
        </div>
      </section>

      <SvcCta
        tone="lav"
        title="¿Qué conversación le darías primero a tu agente?"
        text="Cuéntanos qué te preguntan más tus clientes. Te mostramos cómo lo respondería un agente de IA."
        wa="Hola, quiero ver cómo respondería un agente de IA en mi negocio"
        button="Muéstrame cómo"
        related={[
          { href: "/automatizacion-con-ia/atencion-whatsapp", kicker: "¿Aún usas la app de WhatsApp?", title: "Mira la API oficial de WhatsApp Business.", bg: "#D3F2E3" },
          { href: "/servicios/callbell", kicker: "¿Atienden varias personas?", title: "Mira Callbell para tu equipo y tu agente.", bg: "#D6EBFF" },
        ]}
      />
    </MarketingLayout>
  )
}
