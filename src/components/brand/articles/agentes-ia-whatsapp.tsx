import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "que-puede-hacer", label: "¿Qué puede hacer un agente?" },
  { id: "cuando-humano", label: "Cuándo escalar a una persona" },
  { id: "casos-de-uso", label: "Casos reales por sector" },
  { id: "como-empezar", label: "Cómo empezar" },
  { id: "plataformas", label: "Plataformas disponibles" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Puede el agente cerrar ventas por sí solo?", a: "Puede calificar leads, responder objeciones frecuentes y enviar links de pago, pero los negocios con ciclos de venta complejos obtienen mejores resultados cuando el agente prepara al cliente y un humano cierra. Para productos o servicios de ticket bajo con proceso simple, sí puede cerrar de forma autónoma." },
  { q: "¿Qué pasa si el cliente escribe algo que el agente no entiende?", a: "Un agente bien configurado reconoce cuando no puede responder y transfiere la conversación a un agente humano con un mensaje claro. Es fundamental definir esos bordes en la configuración inicial." },
  { q: "¿Necesito número de WhatsApp Business API para esto?", a: "Sí. Las automatizaciones avanzadas y la integración con plataformas de agentes requieren la API oficial de WhatsApp Business, no la app estándar. Plataformas como Callbell, WATI o B2Chat te dan acceso a la API con su propia infraestructura." },
  { q: "¿Cuánto cuesta implementar un agente de IA en WhatsApp?", a: "El costo tiene dos partes: la plataforma (desde $30/mes hasta $200+/mes según volumen) y la configuración del agente. Dependiendo de la complejidad, la configuración puede tomar desde unas pocas horas hasta varios días de trabajo." },
]

const SECTORS = [
  ["Clínicas y consultorios", "El agente responde preguntas sobre servicios, confirma disponibilidad, envía recordatorios de citas y recoge información previa a la consulta. Libera recepcionistas para atención presencial."],
  ["E-commerce y tiendas", "Responde preguntas sobre stock, envío y devoluciones. Puede enviar el catálogo en PDF o un enlace directo al producto. Si hay un carrito abandonado, el agente puede hacer seguimiento."],
  ["Servicios B2B", "Califica leads entrantes con preguntas clave (sector, tamaño de empresa, presupuesto) y los pasa al comercial con toda la información lista. Reduce el tiempo de pre-venta a minutos."],
  ["Educación y formación", "Responde preguntas sobre cursos, envía temarios y materiales, gestiona inscripciones y envía recordatorios de clases o webinars."],
  ["Inmobiliarias y proptech", "Filtra interesados, responde preguntas sobre propiedades, agenda visitas y envía fichas en PDF. El agente puede manejar decenas de consultas simultáneas."],
]

const STEPS = [
  ["Define el caso de uso exacto", "No empieces con 'quiero automatizar todo'. Empieza con un flujo concreto: 'quiero que el agente responda las preguntas frecuentes sobre precios y agende visitas'. Eso se puede construir y medir."],
  ["Elige una plataforma con API de WhatsApp", "Necesitas una plataforma con acceso oficial a la API de WhatsApp Business. Callbell, WATI, B2Chat y Kommo son opciones probadas en LATAM."],
  ["Entrena al agente con tu base de conocimiento", "El agente aprende de lo que tú le das: preguntas frecuentes, catálogo, políticas, respuestas modelo. Mientras más específico y real sea el material, mejor responderá."],
  ["Define los bordes de escalación", "Decide qué preguntas el agente no debe responder solo y programa la transferencia al humano. Nunca dejes al agente improvisando sobre temas legales, médicos o de quejas graves."],
  ["Lanza con un grupo de control", "Actívalo primero con tráfico bajo para medir cómo responde ante preguntas reales. Ajusta antes de escalar."],
]

export function AgentesIaWhatsapp() {
  return (
    <>
      <div id="resumen" style={{ background: "#E4DEFF", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#2D1A8A" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>Un <strong>agente de IA en WhatsApp</strong> responde preguntas, califica leads, agenda citas y hace seguimiento de forma automática, las 24 horas.</li>
          <li>No reemplaza al equipo humano: <strong>los prepara para cerrar mejor</strong> al entregar prospectos ya calificados y con contexto.</li>
          <li>Requiere la <strong>API oficial de WhatsApp Business</strong> (no la app estándar) y una plataforma que la gestione.</li>
          <li>La clave del éxito es definir con precisión <strong>qué puede hacer el agente y cuándo debe pasar la conversación a una persona</strong>.</li>
        </ul>
      </div>

      <h2 id="que-puede-hacer">¿Qué puede hacer un agente de IA en WhatsApp?</h2>
      <p>Un agente de IA en WhatsApp es un sistema que procesa los mensajes entrantes, entiende la intención del cliente y responde de forma relevante, todo de forma automática. Las capacidades más habituales:</p>
      <ul className="ck-bul">
        <li><strong>Responder preguntas frecuentes</strong> sobre precios, horarios, ubicación, servicios y políticas.</li>
        <li><strong>Calificar leads</strong> con preguntas clave: presupuesto, zona, urgencia, tipo de necesidad.</li>
        <li><strong>Agendar citas o reuniones</strong> conectando con tu calendario (Google Calendar, Cal.com).</li>
        <li><strong>Enviar materiales</strong>: catálogos, fichas de producto, presentaciones, links de pago.</li>
        <li><strong>Hacer seguimiento</strong> a prospectos que no respondieron o a clientes que no completaron una compra.</li>
        <li><strong>Procesar pedidos simples</strong> o redirigir a un enlace de checkout.</li>
        <li><strong>Registrar información en el CRM</strong> automáticamente: nombre, necesidad, etapa.</li>
      </ul>
      <p>Lo que el agente no puede (ni debe) hacer: dar asesoría personalizada compleja, gestionar quejas delicadas, negociar condiciones especiales o tomar decisiones que requieran criterio humano.</p>

      <h2 id="cuando-humano">Cuándo escalar a una persona</h2>
      <p>El mayor error al implementar un agente es dejarlo responder todo sin límites. Hay situaciones en que la intervención humana no es opcional:</p>
      <ul className="ck-bul">
        <li>El cliente expresa frustración, molestia o urgencia alta.</li>
        <li>La pregunta requiere información confidencial, médica o legal.</li>
        <li>El cliente pide hablar con una persona explícitamente.</li>
        <li>El agente lleva 2–3 mensajes sin poder resolver la duda.</li>
        <li>El cliente está listo para cerrar una venta de ticket alto.</li>
      </ul>
      <p>La transferencia debe ser fluida: el agente le avisa al cliente que va a conectarlo con un asesor, y al asesor le pasa el contexto de la conversación para que no tenga que repetir lo que ya se dijo.</p>

      <h2 id="casos-de-uso">Casos reales por sector</h2>
      <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
        {SECTORS.map(([sector, desc]) => (
          <div key={sector} className="ck-lift" style={{ background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 24px" }}>
            <h3 style={{ margin: "0 0 6px", fontSize: 20 }}>{sector}</h3>
            <p style={{ margin: 0, fontSize: 16, color: "#3A4158" }}>{desc}</p>
          </div>
        ))}
      </div>

      <h2 id="como-empezar">Cómo empezar</h2>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {STEPS.map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>

      <h2 id="plataformas">Plataformas disponibles</h2>
      <p>Estas son las plataformas más usadas en LATAM para implementar agentes de IA en WhatsApp con API oficial:</p>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Plataforma</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Punto fuerte</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Mejor para</th>
          </tr></thead>
          <tbody>
            {[
              ["Callbell", "Bandeja compartida + analytics por agente", "Equipos de ventas y soporte 2–20 personas"],
              ["WATI", "Automatizaciones y templates avanzados", "E-commerce y flujos de notificación masiva"],
              ["B2Chat", "Multicanal (WhatsApp + IG + FB)", "Empresas con varios canales de chat"],
              ["Kommo (ex amoCRM)", "CRM integrado con WhatsApp", "Empresas B2B con ciclo de venta largo"],
            ].map(([p, f, m]) => (
              <tr key={p}>
                <th scope="row" style={{ padding: "14px 18px", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)", textAlign: "left" }}>{p}</th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{f}</td>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{m}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#E4DEFF" }}>¿quieres un agente para tu negocio?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Lo diseñamos, lo configuramos y lo entregamos listo para funcionar.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/automatizacion-con-ia">Ver servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero implementar un agente de IA en WhatsApp para mi negocio")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
        </div>
      </div>

      <h2 id="faq">Preguntas frecuentes</h2>
      <div style={{ marginTop: 12 }}>
        {FAQS.map((f, i) => (
          <details key={f.q} className="ck-faq" open={i === 0}>
            <summary>{f.q}<span className="ck-plus" aria-hidden="true"><svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></summary>
            <p style={{ margin: 0 }}>{f.a}</p>
          </details>
        ))}
      </div>
    </>
  )
}
