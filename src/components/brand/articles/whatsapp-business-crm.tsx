import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "etiquetas", label: "Etiquetas: tu sistema de colores" },
  { id: "respuestas-rapidas", label: "Respuestas rápidas que ahorran tiempo" },
  { id: "estados-venta", label: "Estados de venta con etiquetas" },
  { id: "cuando-crm", label: "Cuándo integrar un CRM" },
  { id: "opciones", label: "Opciones de CRM para WhatsApp" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿WhatsApp Business es suficiente sin un CRM?", a: "Para negocios pequeños que reciben menos de 30 mensajes al día, WhatsApp Business puede ser suficiente si se usa con etiquetas, respuestas rápidas y disciplina. Cuando el volumen crece o hay varios agentes, se vuelve imposible de gestionar sin un CRM." },
  { q: "¿Cuántos agentes pueden usar el mismo número de WhatsApp Business?", a: "La app de WhatsApp Business estándar solo permite usarla en un dispositivo a la vez, aunque puedes vincular hasta 4 dispositivos adicionales. Para varios agentes trabajando en paralelo necesitas la API de WhatsApp Business con una plataforma multiagente como Callbell, WATI o B2Chat." },
  { q: "¿WhatsApp Business API es cara?", a: "El costo de la API lo cobra Meta por conversación (no por mensaje). Hay conversaciones gratuitas al mes según el volumen. Además, necesitas una plataforma para gestionar la API, con costos desde $30/mes. Para negocios con volumen medio-alto, sigue siendo mucho más económico que un call center." },
  { q: "¿Qué CRM se integra mejor con WhatsApp?", a: "Depende del tipo de negocio. Kommo (antes amoCRM) es muy completo para ventas B2B con ciclos largos. Callbell está pensado específicamente para WhatsApp y es fácil de usar. HubSpot tiene integración nativa con WhatsApp Business en sus planes de pago. SyncLead, nuestro propio CRM, está optimizado para leads de Meta Ads que llegan por WhatsApp." },
]

const ETIQUETAS_SISTEMA = [
  { color: "#22C55E", nombre: "Nuevo cliente", uso: "Primer contacto — aún no sabemos si califica" },
  { color: "#3B82F6", nombre: "En proceso", uso: "Hemos hablado y el prospecto está evaluando" },
  { color: "#F59E0B", nombre: "Esperando respuesta", uso: "Enviamos propuesta o presupuesto, pendiente de respuesta" },
  { color: "#FE5C02", nombre: "Prioridad alta", uso: "Listo para cerrar o con urgencia declarada" },
  { color: "#8B5CF6", nombre: "Cliente activo", uso: "Ya compró y tiene servicio en curso" },
  { color: "#6B7280", nombre: "Sin interés", uso: "No avanzó — mantener en lista, no borrar" },
]

const QUICK_REPLIES = [
  ["Saludo inicial", "Hola [nombre], gracias por escribirnos. ¿En qué te podemos ayudar hoy?"],
  ["Solicitar información", "Para enviarte una propuesta personalizada, ¿me podrías decir brevemente qué necesitas y en qué zona estás?"],
  ["Envío de propuesta", "Te comparto la propuesta que preparamos para ti. Cualquier duda, aquí estoy. 👇"],
  ["Seguimiento sin respuesta", "Hola [nombre], hace unos días te enviamos la propuesta. ¿Pudiste revisarla? Estamos disponibles si tienes preguntas."],
  ["Cierre con link de pago", "Perfecto, te envío el link para concretar. Una vez realizado el pago comenzamos de inmediato. ✅"],
]

export function WhatsappBusinessCrm() {
  return (
    <>
      <div id="resumen" style={{ background: "#D3F2E3", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#1F6B42" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>WhatsApp Business tiene herramientas básicas de organización (<strong>etiquetas, respuestas rápidas, mensajes de ausencia</strong>) que bien usadas multiplican la eficiencia de un equipo pequeño.</li>
          <li>La clave es crear un <strong>sistema de etiquetas que represente tu proceso de venta</strong>, no usarlas de forma aleatoria.</li>
          <li>Cuando el volumen de conversaciones supera lo que un equipo puede gestionar manualmente, es hora de <strong>integrar un CRM</strong> con la API de WhatsApp.</li>
          <li>Las plataformas CRM con integración nativa de WhatsApp resuelven el problema del multi-agente, el historial de conversaciones y la automatización de seguimientos.</li>
        </ul>
      </div>

      <h2 id="etiquetas">Etiquetas: tu sistema de colores</h2>
      <p>Las etiquetas de WhatsApp Business son la herramienta más subestimada de la app. Muchos negocios las ignoran o las usan sin coherencia. Usadas bien, te permiten ver de un vistazo en qué etapa está cada prospecto y cliente.</p>
      <p>El principio es simple: cada etiqueta debe representar <strong>una etapa o un estado concreto en tu proceso</strong>, no una categoría vaga. Aquí un sistema funcional:</p>
      <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 10 }}>
        {ETIQUETAS_SISTEMA.map(({ color, nombre, uso }) => (
          <div key={nombre} style={{ display: "flex", alignItems: "center", gap: 16, background: "#fff", border: "1.5px solid rgba(1,14,37,.1)", borderRadius: 18, padding: "14px 20px" }}>
            <span style={{ width: 18, height: 18, borderRadius: "50%", background: color, flex: "none", border: "1.5px solid rgba(1,14,37,.15)" }} />
            <div>
              <strong style={{ fontSize: 17 }}>{nombre}</strong>
              <p style={{ margin: "2px 0 0", fontSize: 15, color: "#5A6178" }}>{uso}</p>
            </div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 20 }}>Con este sistema, cada mañana puedes filtrar por etiqueta y ver exactamente a quién hay que hacer seguimiento ese día.</p>

      <h2 id="respuestas-rapidas">Respuestas rápidas que ahorran tiempo</h2>
      <p>Las respuestas rápidas son mensajes pregrabados que activas escribiendo "/" en la app. Para mensajes que envías todos los días, pueden ahorrarte horas a la semana y mantener un tono consistente en todo el equipo.</p>
      <p>Estas son las 5 respuestas rápidas que todo negocio debería tener configuradas:</p>
      <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 10 }}>
        {QUICK_REPLIES.map(([nombre, msg]) => (
          <div key={nombre} className="ck-lift" style={{ background: "#fff", border: "1.5px solid rgba(1,14,37,.1)", borderRadius: 18, padding: "16px 20px" }}>
            <span className="ck-mono" style={{ fontSize: 13, color: "#FE5C02", display: "block", marginBottom: 6 }}>/{nombre.toLowerCase().replace(/ /g, "-")}</span>
            <strong style={{ fontSize: 17, display: "block", marginBottom: 4 }}>{nombre}</strong>
            <p style={{ margin: 0, fontSize: 15, color: "#5A6178", fontStyle: "italic" }}>&ldquo;{msg}&rdquo;</p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 16 }}>Para crear una respuesta rápida en la app: Ajustes &gt; Herramientas para empresas &gt; Respuestas rápidas.</p>

      <h2 id="estados-venta">Estados de venta con etiquetas</h2>
      <p>El flujo de ventas por WhatsApp tiene etapas predecibles. Mapear esas etapas a las etiquetas te da visibilidad sobre dónde se atasca la gente y cuántas conversaciones tienes en cada fase.</p>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["Contacto entra → Etiqueta 'Nuevo cliente'", "Apenas llega el mensaje, asigna la etiqueta. No dejes conversaciones sin clasificar."],
          ["Primer contacto → Etiqueta 'En proceso'", "Cuando ya respondiste y hay una conversación real, mueve a esta etiqueta."],
          ["Propuesta enviada → Etiqueta 'Esperando respuesta'", "Cuando ya enviaste precio o propuesta. Este es el limbo más peligroso — necesita seguimiento activo."],
          ["Señal de cierre → Etiqueta 'Prioridad alta'", "Cuando el cliente da señales claras de querer comprar. Prioriza esta conversación por encima de todas."],
          ["Venta cerrada → Etiqueta 'Cliente activo'", "Una vez que pagó y el servicio comenzó. Mantén la conversación activa para retención."],
        ].map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 18 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 15 }}>{d}</p></div>
          </li>
        ))}
      </ol>

      <h2 id="cuando-crm">Cuándo integrar un CRM</h2>
      <p>WhatsApp Business tiene limitaciones claras. Cuando el negocio crece, esas limitaciones se convierten en problemas reales:</p>
      <ul className="ck-bul">
        <li><strong>Hay más de un agente:</strong> la app estándar no permite trabajo real en equipo. Los mensajes se pisan, no hay asignación y no hay historial compartido.</li>
        <li><strong>El volumen supera las 30–50 conversaciones diarias:</strong> gestionar ese volumen manualmente con etiquetas es humanamente imposible.</li>
        <li><strong>Necesitas métricas:</strong> tiempo de respuesta, tasa de conversión, mensajes por agente. La app no te da esos datos.</li>
        <li><strong>Quieres automatizaciones:</strong> mensajes de bienvenida automáticos, recordatorios, secuencias de seguimiento. Requieren la API.</li>
        <li><strong>Tienes ventas repetidas:</strong> necesitas el historial completo de cada cliente, no solo la conversación actual.</li>
      </ul>

      <h2 id="opciones">Opciones de CRM para WhatsApp</h2>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 500, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Plataforma</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Mejor para</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Precio referencial</th>
          </tr></thead>
          <tbody>
            {[
              ["Callbell", "Equipos de 2–20 personas orientados a ventas y soporte por WhatsApp", "Desde $15/agente/mes"],
              ["WATI", "E-commerce y negocios con alto volumen de mensajes salientes", "Desde $49/mes"],
              ["B2Chat", "Empresas que atienden WhatsApp + Instagram + Facebook en un solo lugar", "Desde $39/mes"],
              ["Kommo", "B2B con ciclo de venta largo, pipeline visual tipo kanban", "Desde $15/usuario/mes"],
              ["SyncLead (ClicKonversion)", "Negocios que captan leads con Meta Ads y quieren pipeline + WhatsApp integrado", "Desde $29/mes"],
            ].map(([p, m, pr]) => (
              <tr key={p}>
                <th scope="row" style={{ padding: "14px 18px", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)", textAlign: "left" }}>{p}</th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{m}</td>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)", whiteSpace: "nowrap" }}>{pr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#D3F2E3" }}>¿quieres integrar WhatsApp con tu CRM?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Te ayudamos a elegir la plataforma y a configurar todo el flujo de ventas.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/automatizacion-con-ia/atencion-whatsapp">Ver servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero integrar WhatsApp Business con un CRM para mi equipo")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
