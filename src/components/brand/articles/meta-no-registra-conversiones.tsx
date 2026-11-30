import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "diagnostico", label: "Primero: ¿no llegan o no se atribuyen?" },
  { id: "causas", label: "8 causas y cómo arreglarlas" },
  { id: "herramientas", label: "Herramientas para revisar" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Por qué Meta muestra menos ventas que mi tienda?", a: "Meta solo cuenta las ventas que puede relacionar con alguien que vio o tocó tus anuncios dentro de la ventana de atribución. Tu tienda cuenta todas. Una diferencia moderada es normal; una enorme suele indicar un problema de medición." },
  { q: "¿Y si Meta muestra más ventas que mi tienda?", a: "Casi siempre son eventos duplicados: el píxel instalado dos veces, o el navegador y el servidor enviando la misma compra con ID de evento distintos." },
  { q: "¿Qué puntuación de calidad de coincidencia es buena?", a: "Meta recomienda apuntar a 6 o más sobre 10. Por debajo, faltan datos del cliente en los eventos del servidor, como correo, teléfono o los identificadores de navegador y de clic." },
  { q: "¿Cuánto tardan en aparecer los eventos?", a: "En la prueba de eventos aparecen en segundos. En los informes de anuncios puede haber un retraso de horas. Si después de un día no ves nada, hay un problema de configuración." },
]

const CAUSES: [string, string, string][] = [
  ["El evento está en la página equivocada", "El Purchase se dispara al hacer clic en «comprar» y no en la página de gracias, o el Lead se dispara al abrir el formulario y no al enviarlo.", "Revisa con el Meta Pixel Helper en qué momento se dispara cada evento y muévelo a la acción real."],
  ["Bloqueadores, Safari e iPhone", "El píxel vive en el navegador y muchos eventos nunca salen de ahí.", "Agrega la API de conversiones para enviar los eventos también desde el servidor."],
  ["La venta ocurre fuera de la web", "Cierras por WhatsApp, por teléfono o en el local, así que no existe ninguna página de gracias que dispare el evento.", "Envía esas ventas como conversiones offline o con la API para mensajería."],
  ["Eventos duplicados", "El píxel está en el tema y en una app, o el navegador y el servidor usan ID de evento distintos.", "Deja una sola fuente por tipo de evento y usa el mismo event_id en navegador y servidor."],
  ["Poca información del cliente", "Los eventos del servidor llegan sin correo, teléfono ni identificadores, y Meta no logra saber quién compró.", "Envía correo y teléfono cifrados, external_id y los parámetros fbp y fbc cuando existan."],
  ["La campaña optimiza para otro evento", "La campaña está configurada para clics o para un evento distinto del que estás mirando.", "Revisa en el conjunto de anuncios qué evento de conversión y qué píxel o conjunto de datos tiene asignado."],
  ["El banner de cookies bloquea el píxel", "Si tu banner de consentimiento retrasa o bloquea el píxel, se pierden eventos de quien no acepta o tarda en aceptar.", "Revisa la configuración de tu plataforma de consentimiento y respeta lo que elija cada usuario."],
  ["Comparar con la ventana de atribución equivocada", "Tu CRM cuenta ventas de cualquier origen y fecha; Meta, solo dentro de su ventana (por ejemplo, 7 días después del clic).", "Compara con la misma ventana y período, y usa UTM para cruzar los datos."],
]

export function MetaNoRegistraConversiones() {
  return (
    <>
      <div id="resumen" style={{ background: "#FFDCC7", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#8A3300" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>Antes de tocar nada, separa dos problemas: los eventos <strong>no llegan</strong> a Meta, o llegan pero <strong>no se atribuyen</strong> a tus anuncios.</li>
          <li>Las causas más comunes son el evento en el lugar equivocado, la falta de <Link href="/blog/api-de-conversiones-meta">API de conversiones</Link> y las ventas que ocurren fuera de la web.</li>
          <li>Si Meta muestra <strong>más</strong> ventas de las reales, casi siempre hay eventos duplicados.</li>
          <li>Todo se revisa en el <strong>Administrador de eventos</strong>: prueba de eventos, diagnóstico y calidad de coincidencia.</li>
        </ul>
      </div>

      <h2 id="diagnostico">Primero: ¿no llegan o no se atribuyen?</h2>
      <p>Entra al Administrador de eventos de Meta y abre tu píxel o conjunto de datos. Mira el evento que te preocupa, por ejemplo Purchase o Lead:</p>
      <ul className="ck-bul">
        <li><strong>Si no aparece o tiene muy pocos registros:</strong> el problema es de instalación. El evento no se está enviando.</li>
        <li><strong>Si aparece con buen volumen pero el Administrador de anuncios muestra pocas conversiones:</strong> el problema es de atribución o de configuración de la campaña.</li>
      </ul>
      <p>Esa separación te ahorra horas: no tiene sentido reinstalar el píxel si los eventos ya llegan bien.</p>

      <h2 id="causas">8 causas comunes y cómo arreglarlas</h2>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {CAUSES.map(([t, d, fix], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div>
              <h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3>
              <p style={{ marginTop: 6, fontSize: 16 }}>{d}</p>
              <p style={{ marginTop: 6, fontSize: 16 }}><strong>Solución:</strong> {fix}</p>
            </div>
          </li>
        ))}
      </ol>
      <p>Para la causa 3, tenemos una guía completa sobre <Link href="/blog/conversiones-offline-meta">cómo enviar las ventas de WhatsApp y del CRM</Link>. Y si tu tienda está en Shopify o WooCommerce, revisa <Link href="/blog/api-conversiones-shopify-woocommerce">cómo activar la API de conversiones sin duplicar eventos</Link>.</p>

      <h2 id="herramientas">Herramientas para revisar</h2>
      <ul className="ck-bul">
        <li><strong>Prueba de eventos:</strong> en el Administrador de eventos. Navega tu web y mira en tiempo real qué eventos llegan, del navegador y del servidor.</li>
        <li><strong>Diagnóstico:</strong> la pestaña de diagnóstico del mismo panel avisa de parámetros faltantes, eventos duplicados o dominios sin verificar.</li>
        <li><strong>Calidad de coincidencia de eventos:</strong> una puntuación de 1 a 10 por evento. Meta recomienda 6 o más.</li>
        <li><strong>Meta Pixel Helper:</strong> extensión gratuita de Chrome que muestra qué eventos dispara cada página.</li>
      </ul>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#FFDCC7" }}>¿sigues sin verlas?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Revisamos tu píxel, tu API y tus campañas y te decimos qué falla.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/servicios/configuracion-api-de-conversiones">Ver el servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, Meta no me está registrando las conversiones")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
