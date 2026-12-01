// /automatizacion-con-ia/operaciones — Ángulo: el cliente sabe en qué va su pedido sin escribirte.
// Visual propio: rastreador de pedido con avisos por WhatsApp y alertas de atraso. Color: menta.
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { IaCrumbs, IaJsonLd, IaFaqSection, IaCta, IaLimits, WorkerBadge, type Faq } from "./ia-shared"

export const OPS_FAQ: Faq[] = [
  { q: "¿Sirve para servicios o solo para pedidos de productos?", a: "Para los dos. Funciona igual con un pedido que se arma y se envía, con un trabajo de taller, una instalación o un trámite: lo que importa es que tenga etapas y alguien esperando saber en qué va." },
  { q: "¿De dónde sabe en qué estado está cada pedido?", a: "De donde ya lo registras: tu sistema de pedidos, una hoja de cálculo, tu CRM o el tablero de tu equipo. Cuando alguien cambia el estado ahí, el trabajador se entera y actúa." },
  { q: "¿Qué le escribe al cliente?", a: "Mensajes cortos en cada cambio de etapa (recibido, en proceso, listo, enviado, entregado) con plantillas aprobadas de WhatsApp y el tono de tu marca. Tú defines qué etapas se avisan." },
  { q: "¿Cómo sabe que algo se atrasó?", a: "Cada etapa tiene un tiempo esperado. Si un pedido se queda parado más de lo normal, te avisa a ti o al responsable antes de que el cliente tenga que preguntar." },
  { q: "¿Puede cambiar fechas de entrega?", a: "No. Puede avisarte que una fecha está en riesgo, pero cambiar lo que se le prometió al cliente siempre lo decide una persona." },
]

const STAGES = [
  { t: "Pedido recibido", h: "Lun 9:02", s: "done" },
  { t: "En preparación", h: "Lun 11:40", s: "done" },
  { t: "Listo para envío", h: "Mar 10:15", s: "done" },
  { t: "En camino", h: "Mar 14:30", s: "now" },
  { t: "Entregado", h: "—", s: "next" },
]

const TASKS = [
  { t: "Sigue cada pedido o servicio", d: "Monitorea el estado de cada trabajo activo y detecta cuando algo cambia o se queda parado." },
  { t: "Avisa al cliente en cada paso", d: "Envía actualizaciones por WhatsApp cuando el estado cambia, sin que nadie tenga que escribirlas." },
  { t: "Pide lo que falta", d: "Si un pedido necesita un documento, una confirmación o un pago, lo solicita directamente al cliente o al equipo." },
  { t: "Alerta cuando algo se atrasa", d: "Te notifica de pedidos que llevan más tiempo del esperado, antes de que el cliente tenga que preguntar." },
]

export function OperacionesPage() {
  return (
    <MarketingLayout
      active="ai"
      whatsapp={{ message: "¿Cuántos clientes te preguntan cada día «¿cómo va mi pedido?»? Te muestro cómo dejarían de hacerlo.", replies: ["Quiero este trabajador", "Vendo servicios, ¿sirve?", "¿Qué cuesta?"] }}
    >
      <IaJsonLd path="/automatizacion-con-ia/operaciones" name="Trabajador de IA para operaciones y seguimiento de pedidos" description="Un trabajador de IA que sigue cada pedido o servicio, avisa al cliente por WhatsApp en cada cambio de estado, pide lo que falta y alerta cuando algo se atrasa." serviceType="Automatización de seguimiento de pedidos con IA" faq={OPS_FAQ} />

      {/* Hero */}
      <section className="op-hero">
        <div className="ck-wrap">
          <IaCrumbs here="Operaciones y seguimiento" />
          <div className="op-hero-grid">
            <div className="op-vis">
              <div className="op-track" role="img" aria-label="Ejemplo de seguimiento de un pedido: tres etapas completas y en camino, con aviso al cliente por WhatsApp">
                <div className="op-track-h"><b>Pedido #2087</b><span className="ck-mono">EJEMPLO</span></div>
                <ol>
                  {STAGES.map((s) => (
                    <li key={s.t} className={`is-${s.s}`}><i aria-hidden="true" /><b>{s.t}</b><span className="ck-mono">{s.h}</span></li>
                  ))}
                </ol>
              </div>
              <div className="op-wa" aria-hidden="true">
                <span className="ck-mono">WHATSAPP · AVISO AL CLIENTE</span>
                <p>¡Hola Ana! Tu pedido #2087 ya va en camino. Llega hoy entre 4 y 6 p. m.</p>
              </div>
              <div className="op-alert" aria-hidden="true"><span className="ck-mono">ALERTA PARA TI</span><p>El pedido #2079 lleva 2 días en «En preparación».</p></div>
            </div>
            <div>
              <span className="ck-tag">[IA] · OPERACIONES Y SEGUIMIENTO</span>
              <h1>Tu cliente sabe en qué va su pedido <span className="op-hl">sin escribirte</span>.</h1>
              <p className="ia-lead">Un trabajador de IA que sigue cada pedido o servicio, avisa al cliente en cada cambio de estado, pide lo que falta y te alerta cuando algo se atrasa.</p>
              <div className="ia-ctas">
                <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero automatizar el seguimiento de pedidos")} target="_blank" rel="noopener noreferrer">Quiero este trabajador →</a>
                <a className="ck-btn ck-btn-line" href="#que-hace">Qué hace</a>
              </div>
              <div className="op-badge-wrap"><WorkerBadge area="Operaciones y seguimiento" role="Pedidos · avisos · alertas" initials="OP" color="#D3F2E3" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Antes / después */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="ia-head"><span className="ck-eyebrow">Antes y después</span><h2>La pregunta que más se repite en tu WhatsApp, respondida antes de que llegue.</h2></div>
          <div className="op-ba">
            <div className="op-before">
              <span className="ck-mono">HOY</span>
              <p className="op-q">«Hola, ¿cómo va mi pedido?»</p>
              <p className="op-q">«¿Ya salió?»</p>
              <p className="op-q">«¿Me pueden confirmar si llega hoy?»</p>
              <small>Alguien deja lo que está haciendo, busca el pedido y responde. Una y otra vez.</small>
            </div>
            <div className="op-after">
              <span className="ck-mono">CON EL TRABAJADOR</span>
              <p className="op-a">Recibimos tu pedido ✓</p>
              <p className="op-a">Ya está listo y sale mañana ✓</p>
              <p className="op-a">Va en camino, llega hoy ✓</p>
              <small>El cliente se entera solo en cada paso. Tu equipo atiende lo que de verdad necesita a una persona.</small>
            </div>
          </div>
        </div>
      </section>

      {/* Qué hace */}
      <section id="que-hace" className="ck-section op-tasks-sec">
        <div className="ck-wrap op-tasks-grid">
          <div>
            <span className="ck-eyebrow" style={{ color: "rgba(255,248,240,.6)" }}>Qué hace este trabajador</span>
            <h2>Sigue, avisa, pide y alerta.</h2>
            <p>Se conecta a donde ya registras tus pedidos: sistema, hoja de cálculo, CRM o el tablero de tu equipo.</p>
          </div>
          <ol className="op-tasks">
            {TASKS.map((t, i) => <li key={t.t}><span className="ck-mono">0{i + 1}</span><div><b>{t.t}</b><p>{t.d}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="ck-section ia-limits-sec">
        <div className="ck-wrap">
          <IaLimits tone="light" items={["Cambiar fechas de entrega comprometidas con el cliente.", "Autorizar devoluciones o descuentos.", "Reasignar un trabajo a otro equipo sin confirmación."]} />
        </div>
      </section>

      <IaFaqSection title="Sobre el seguimiento automático de pedidos." items={OPS_FAQ} wa="Hola, tengo una pregunta sobre el trabajador de operaciones" />

      <IaCta
        current="/automatizacion-con-ia/operaciones"
        tone="mint"
        title="¿Cuántos clientes preguntan «¿cómo va mi pedido?» cada día?"
        text="Cuéntanos cuáles son las etapas de tus pedidos. Te mostramos qué avisaría el trabajador en cada una."
        wa="Hola, quiero el trabajador de operaciones y seguimiento"
        button="Hablemos"
      />
    </MarketingLayout>
  )
}
