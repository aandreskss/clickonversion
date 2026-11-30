import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "que-son", label: "¿Qué son las conversiones offline?" },
  { id: "cambio", label: "La API offline ya no existe" },
  { id: "caminos", label: "Tres caminos según dónde vendes" },
  { id: "whatsapp", label: "Ventas que cierras por WhatsApp" },
  { id: "tienda-crm", label: "Ventas en tienda física o CRM" },
  { id: "datos", label: "Qué datos enviar" },
  { id: "errores", label: "Errores comunes" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Sigue funcionando la subida manual de ventas offline en Meta?", a: "La antigua API de conversiones offline se dio de baja en mayo de 2025. Hoy las ventas offline se envían con la API de conversiones, usando el mismo conjunto de datos (dataset) que tu píxel." },
  { q: "¿Cuánto tiempo tengo para enviar una venta offline?", a: "Meta pide subir las transacciones de tienda física dentro de los 62 días posteriores a la venta. Lo ideal es enviarlas el mismo día o en lotes diarios." },
  { q: "¿Puedo medir ventas de anuncios que abren WhatsApp?", a: "Sí. Con la API de conversiones para mensajería empresarial, envías el evento con el identificador del clic del anuncio (ctwa_clid) y Meta lo atribuye al anuncio que inició el chat." },
  { q: "¿Necesito la API de WhatsApp Business o me sirve la app?", a: "Para enviar eventos de WhatsApp necesitas la plataforma de WhatsApp Business (Cloud API), porque es la que entrega el ctwa_clid. La app gratuita no lo expone." },
  { q: "¿Se van a duplicar con las conversiones de mi web?", a: "No deberían. Los eventos offline solo se deduplican contra otros eventos offline, por ID de pedido o por usuario. Lo importante es no enviar la misma venta dos veces por canales distintos." },
]

const PATHS = [
  ["Vendes por WhatsApp desde anuncios", "API de conversiones para mensajería", "business_messaging", "Lead y Purchase con el ctwa_clid del chat"],
  ["Vendes en tienda física o por teléfono", "API de conversiones (eventos offline)", "physical_store", "Purchase con correo o teléfono del cliente"],
  ["Recibes leads de formularios y los calificas en un CRM", "Integración de leads de conversión (CRM)", "Según la integración", "Etapas del lead: calificado, cerrado"],
]

export function ConversionesOfflineMeta() {
  return (
    <>
      <div id="resumen" style={{ background: "#D3F2E3", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#1F6B42" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>Una <strong>conversión offline</strong> es una venta que ocurre fuera de tu web: en WhatsApp, por teléfono, en tu local o cuando tu equipo la marca en el CRM.</li>
          <li>La antigua API de conversiones offline <strong>dejó de funcionar en mayo de 2025</strong>. Hoy todo se envía con la <Link href="/blog/api-de-conversiones-meta">API de conversiones</Link>.</li>
          <li>Si vendes por WhatsApp desde anuncios, el dato clave es el <strong>ctwa_clid</strong>: el identificador del clic que abrió el chat.</li>
          <li>Enviar estas ventas le enseña a Meta <strong>quién compra de verdad</strong>, no solo quién escribe.</li>
        </ul>
      </div>

      <h2 id="que-son">¿Qué son las conversiones offline?</h2>
      <p>En Latinoamérica, muchísimas ventas no pasan por un carrito de compras. La persona ve el anuncio, escribe por WhatsApp, pregunta el precio, negocia y paga por transferencia o en el local. Para Meta, esa historia termina en «inició una conversación». No sabe que hubo una venta.</p>
      <p>Las conversiones offline cierran ese hueco: le avisas a Meta que esa persona compró, cuánto pagó y cuándo. Con eso, las campañas dejan de optimizar para conseguir chats baratos y empiezan a buscar gente parecida a la que sí compra.</p>

      <h2 id="cambio">La API de conversiones offline ya no existe</h2>
      <p>Si encuentras tutoriales que hablan de subir un CSV de «eventos offline» o de la <em>Offline Conversions API</em>, están desactualizados. Meta anunció en 2023 que la API de conversiones ya soportaba eventos offline y dio de baja la API antigua en mayo de 2025.</p>
      <p>En la práctica, esto simplifica las cosas: <strong>un solo conjunto de datos</strong> recibe los eventos de tu web, de tu app, de tu tienda física y de tus chats. Cambia solo un campo: el <code className="ck-mono" style={{ fontSize: 15 }}>action_source</code>, que le dice a Meta dónde ocurrió la conversión.</p>

      <h2 id="caminos">Tres caminos según dónde cierras la venta</h2>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: 15 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 16px", fontWeight: 600 }}>Si…</th>
            <th scope="col" style={{ padding: "14px 16px", fontWeight: 600 }}>Usa</th>
            <th scope="col" style={{ padding: "14px 16px", fontWeight: 600 }}>action_source</th>
            <th scope="col" style={{ padding: "14px 16px", fontWeight: 600 }}>Qué envías</th>
          </tr></thead>
          <tbody>
            {PATHS.map(([a, b, c, d]) => (
              <tr key={a}>
                <th scope="row" style={{ padding: "14px 16px", textAlign: "left", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)" }}>{a}</th>
                <td style={{ padding: "14px 16px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{b}</td>
                <td style={{ padding: "14px 16px", borderTop: "1px solid rgba(1,14,37,.1)" }}><code className="ck-mono" style={{ fontSize: 13 }}>{c}</code></td>
                <td style={{ padding: "14px 16px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="whatsapp">Ventas que cierras por WhatsApp</h2>
      <p>Cuando alguien toca un anuncio de clic a WhatsApp, Meta adjunta al primer mensaje del chat un identificador único llamado <strong>ctwa_clid</strong>. Si lo guardas, después puedes decirle a Meta «este chat terminó en una venta» y la venta se atribuye al anuncio exacto.</p>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["Usa la plataforma de WhatsApp Business", "El ctwa_clid llega en el webhook de mensajes de la Cloud API. La app gratuita de WhatsApp Business no lo muestra."],
          ["Guarda el ctwa_clid en la conversación", "Tu CRM o herramienta de atención debe guardarlo junto al contacto. Herramientas como Callbell o Kommo, o un desarrollo propio, pueden hacerlo."],
          ["Marca la venta cuando ocurra", "Cuando tu equipo cierra la venta, se dispara el evento Purchase con el valor y la moneda. Para leads calificados se usa el evento de lead."],
          ["Envía el evento a Meta", "Con action_source business_messaging, messaging_channel whatsapp y el ctwa_clid sin cifrar. Por ahora esta API solo admite eventos de lead y de compra."],
        ].map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>
      <div style={{ marginTop: 22, background: "#010E25", color: "#fff", borderRadius: 22, padding: "22px 24px", overflowX: "auto" }}>
        <span className="ck-mono" style={{ display: "block", fontSize: 12, letterSpacing: ".08em", color: "rgba(255,255,255,.6)", marginBottom: 12 }}>EJEMPLO · VENTA CERRADA POR WHATSAPP</span>
        <pre className="ck-mono" style={{ margin: 0, fontSize: 14, lineHeight: 1.7, whiteSpace: "pre" }}>{`"event_name": "Purchase",
"action_source": "business_messaging",
"messaging_channel": "whatsapp",
"user_data": { "ctwa_clid": "<id del clic>", ... },
"custom_data": { "currency": "USD", "value": 85 }`}</pre>
      </div>

      <h2 id="tienda-crm">Ventas en tienda física, por teléfono o en el CRM</h2>
      <p>Si la venta no viene de un chat de anuncio, la envías como evento offline con <code className="ck-mono" style={{ fontSize: 15 }}>action_source: physical_store</code>. Meta busca a la persona por los datos que envías (correo, teléfono, nombre) y revisa si vio o tocó tus anuncios antes de comprar.</p>
      <ul className="ck-bul">
        <li><strong>Plazo:</strong> sube las ventas dentro de los 62 días posteriores. Mientras antes, mejor optimizan las campañas.</li>
        <li><strong>Duplicados:</strong> los eventos offline solo se deduplican contra otros eventos offline, por ID de pedido o por usuario. Usa siempre un ID de pedido único.</li>
        <li><strong>Leads de formularios de Meta:</strong> si calificas esos leads en un CRM, Meta tiene una integración específica (leads de conversión) para enviar cada etapa del embudo.</li>
      </ul>

      <h2 id="datos">Qué datos enviar para que Meta encuentre a la persona</h2>
      <p>Cuantos más datos útiles envíes, más ventas podrá relacionar Meta con tus anuncios. Los datos personales siempre van cifrados con SHA-256, excepto los identificadores de clic como el ctwa_clid.</p>
      <ul className="ck-bul">
        <li><strong>Correo y teléfono</strong> en formato normalizado: minúsculas, sin espacios y con código de país.</li>
        <li><strong>Nombre, ciudad y país</strong> cuando los tengas.</li>
        <li><strong>Valor y moneda</strong> reales de la venta, para que puedas medir retorno y no solo cantidad.</li>
        <li><strong>Hora real del evento</strong> (<code className="ck-mono" style={{ fontSize: 15 }}>event_time</code>), no la hora en que subiste el archivo.</li>
      </ul>

      <h2 id="errores">Errores comunes</h2>
      <div style={{ marginTop: 22, display: "flex", gap: 14, background: "#FFDCC7", borderRadius: 20, padding: "18px 20px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#FE5C02", border: "1.5px solid #010E25", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontWeight: 700 }}>!</span>
        <div>
          <p style={{ margin: 0 }}><strong>No guardar el ctwa_clid desde el primer mensaje.</strong> Si se pierde, ya no hay cómo atribuir esa venta al anuncio.</p>
          <p style={{ margin: "10px 0 0" }}><strong>Enviar la misma venta por web y por WhatsApp.</strong> Decide un solo canal por venta o tus números saldrán inflados.</p>
          <p style={{ margin: "10px 0 0" }}><strong>Usar el action_source equivocado.</strong> Meta pide que sea fiel a dónde ocurrió la conversión.</p>
        </div>
      </div>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#D3F2E3" }}>¿vendes por WhatsApp?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Conectamos tu CRM o tu WhatsApp con Meta para medir ventas reales.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/servicios/configuracion-api-de-conversiones">Ver el servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero medir las ventas que cierro por WhatsApp")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
