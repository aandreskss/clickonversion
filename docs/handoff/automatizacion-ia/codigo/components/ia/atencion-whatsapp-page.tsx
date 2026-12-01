// /automatizacion-con-ia/atencion-whatsapp — Ángulo: tu cliente siempre recibe respuesta, a cualquier hora.
// Visual propio: conversación real de WhatsApp (cotiza, agenda y pasa a una persona) + reloj de 24 h. Color: durazno.
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { IaCrumbs, IaJsonLd, IaFaqSection, IaCta, IaLimits, WorkerBadge, type Faq } from "./ia-shared"

export const WA_FAQ: Faq[] = [
  { q: "¿El cliente sabe que le responde una IA?", a: "Sí, y recomendamos decirlo. El trabajador se presenta como el asistente de tu empresa y, en cuanto la conversación necesita a una persona, avisa que te la pasa. La transparencia genera más confianza que fingir." },
  { q: "¿De dónde saca los precios y la información?", a: "De tu catálogo, lista de precios y preguntas frecuentes, que cargamos y mantenemos actualizados contigo. No inventa precios ni condiciones: si algo no está en lo que le diste, pasa la conversación a tu equipo." },
  { q: "¿Cuándo pasa la conversación a una persona?", a: "Cuando el cliente pide algo fuera del catálogo, quiere negociar, está molesto o la situación requiere criterio. Tú defines esas reglas y quién recibe cada caso." },
  { q: "¿Funciona con mi número actual de WhatsApp?", a: "Funciona con WhatsApp Business (la API oficial de Meta). Revisamos tu caso: según cómo uses hoy el número, puede migrarse o conviene usar uno nuevo." },
  { q: "¿Puede agendar en mi calendario?", a: "Sí. Consulta tu disponibilidad real, ofrece horarios y deja la cita registrada en tu calendario, con recordatorio para el cliente." },
]

const CHAT = [
  { who: "in", t: "Buenas noches, ¿cuánto cuesta la limpieza dental?", h: "23:14" },
  { who: "out", t: "¡Hola! La limpieza dental cuesta $45 e incluye revisión. ¿Quieres agendar una cita?", h: "23:14" },
  { who: "in", t: "Sí, el jueves en la tarde", h: "23:15" },
  { who: "out", t: "El jueves tengo 3:00 p. m. o 5:30 p. m. ¿Cuál prefieres?", h: "23:15" },
  { who: "in", t: "5:30", h: "23:16" },
  { who: "out", t: "Listo, quedaste agendado el jueves a las 5:30 p. m. Te recuerdo el mismo día en la mañana.", h: "23:16" },
]

const TASKS = [
  { t: "Responde y cotiza", d: "Con tus precios, tu catálogo y tus condiciones. A cualquier hora, en segundos." },
  { t: "Agenda citas y reuniones", d: "Consulta tu calendario real, ofrece horarios y deja la cita confirmada." },
  { t: "Pasa a una persona", d: "Si el caso requiere criterio, negociación o trato humano, te transfiere la conversación con el contexto." },
  { t: "Registra cada conversación", d: "Quién escribió, qué pidió y cómo terminó, en el panel de operaciones." },
]

const HOURS = [
  { h: "7:00", t: "Cotiza a quien escribe antes de abrir" },
  { h: "13:00", t: "Responde mientras tu equipo almuerza" },
  { h: "19:30", t: "Agenda citas después del cierre" },
  { h: "23:14", t: "Atiende al que pregunta de noche" },
]

export function AtencionWhatsappPage() {
  return (
    <MarketingLayout
      active="ai"
      whatsapp={{ message: "¿Cuántos mensajes se quedan sin respuesta cuando tu equipo está ocupado? Te muestro cómo lo resolvería un trabajador de IA.", replies: ["Quiero este trabajador", "¿Usa mi número?", "¿Qué cuesta?"] }}
    >
      <IaJsonLd path="/automatizacion-con-ia/atencion-whatsapp" name="Trabajador de IA para atención y ventas por WhatsApp" description="Un trabajador de IA que responde y cotiza con tus precios, agenda citas y pasa la conversación a una persona cuando hace falta. Atención 24/7 por WhatsApp Business." serviceType="Atención al cliente por WhatsApp con IA" faq={WA_FAQ} />

      {/* Hero */}
      <section className="aw-hero">
        <div className="ck-wrap">
          <IaCrumbs here="Atención por WhatsApp" />
          <div className="aw-hero-grid">
            <div>
              <span className="ck-tag">[IA] · VENTAS Y ATENCIÓN POR WHATSAPP</span>
              <h1>Tu cliente siempre recibe respuesta, <span className="aw-hl">a cualquier hora</span>.</h1>
              <p className="ia-lead">Un trabajador de IA que responde y cotiza con tus precios, agenda citas en tu calendario y pasa la conversación a una persona cuando hace falta.</p>
              <div className="ia-ctas">
                <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero un trabajador de IA para atender por WhatsApp")} target="_blank" rel="noopener noreferrer">Quiero este trabajador →</a>
                <a className="ck-btn ck-btn-line" href="#que-hace">Qué hace</a>
              </div>
            </div>
            <div className="aw-phone" role="img" aria-label="Ejemplo de conversación por WhatsApp a las 11 de la noche: el trabajador de IA cotiza una limpieza dental y agenda la cita">
              <div className="aw-phone-h"><span className="aw-phone-av">TE</span><div><b>Tu Empresa</b><small>en línea · asistente</small></div><span className="ck-mono">EJEMPLO</span></div>
              <div className="aw-chat">
                {CHAT.map((m, i) => (
                  <p key={i} className={`aw-b aw-${m.who}`}>{m.t}<small>{m.h}</small></p>
                ))}
                <span className="aw-sys ck-mono">CITA REGISTRADA EN TU CALENDARIO</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 24 h */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="ia-head ia-head-split">
            <div><span className="ck-eyebrow">Cuando nadie puede contestar</span><h2>Las ventas no esperan a que alguien tenga tiempo.</h2></div>
            <p>El que escribe y no recibe respuesta, le escribe a otro. El trabajador contesta en los huecos que hoy se pierden.</p>
          </div>
          <ol className="aw-hours">
            {HOURS.map((x) => <li key={x.h}><span className="ck-mono">{x.h}</span><p>{x.t}</p></li>)}
          </ol>
        </div>
      </section>

      {/* Persona vs equipo digital */}
      <section className="ck-section aw-split-sec">
        <div className="ck-wrap aw-split">
          <div className="aw-split-a">
            <span className="ck-mono">PARA TI</span>
            <h2>A ti te atiende una persona.</h2>
            <p>Nuestro equipo diseña, conecta y cuida tu trabajador. Hablas con gente real cuando quieras un cambio.</p>
          </div>
          <div className="aw-split-b">
            <span className="ck-mono">PARA TU CLIENTE</span>
            <h2>A tu cliente, tu equipo digital.</h2>
            <p>Responde al instante con tu información y, cuando hace falta, le pasa la conversación a alguien de tu equipo.</p>
          </div>
        </div>
      </section>

      {/* Qué hace + traspaso */}
      <section id="que-hace" className="ck-section">
        <div className="ck-wrap aw-tasks-grid">
          <div>
            <span className="ck-eyebrow">Qué hace este trabajador</span>
            <h2>Responde, agenda, pasa y registra.</h2>
            <div className="aw-tasks">
              {TASKS.map((t, i) => <article key={t.t}><span className="ck-mono">0{i + 1}</span><h3>{t.t}</h3><p>{t.d}</p></article>)}
            </div>
          </div>
          <div className="aw-handoff">
            <WorkerBadge area="Ventas y atención" role="WhatsApp · citas · traspaso" initials="VA" color="#FFDCC7" />
            <div className="aw-ticket" role="img" aria-label="Ejemplo de traspaso a una persona con el contexto de la conversación">
              <span className="ck-mono">TRASPASO A UNA PERSONA · EJEMPLO</span>
              <b>María pide precio por 40 unidades</b>
              <ul>
                <li><span>Motivo</span>Volumen fuera del catálogo</li>
                <li><span>Ya le dije</span>Precio unitario y tiempo de entrega</li>
                <li><span>Para</span>Ventas · Carlos</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ck-section ia-limits-sec">
        <div className="ck-wrap">
          <IaLimits items={["Ofrecer descuentos o condiciones especiales.", "Responder si la situación requiere criterio humano.", "Comprometer entregas fuera del catálogo definido."]} />
        </div>
      </section>

      <IaFaqSection title="Sobre atender por WhatsApp con IA." items={WA_FAQ} wa="Hola, tengo una pregunta sobre el trabajador de atención por WhatsApp" />

      <IaCta
        current="/automatizacion-con-ia/atencion-whatsapp"
        tone="peach"
        title="¿Cuántos mensajes quedan sin respuesta cuando tu equipo está ocupado?"
        text="Cuéntanos qué te preguntan más tus clientes. Te mostramos cómo respondería el trabajador."
        wa="Hola, quiero el trabajador de atención por WhatsApp"
        button="Hablemos"
      />
    </MarketingLayout>
  )
}
