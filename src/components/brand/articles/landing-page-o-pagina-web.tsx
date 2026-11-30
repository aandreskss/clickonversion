import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "diferencia-clave", label: "La diferencia clave" },
  { id: "cuando-web", label: "Cuándo necesitas una web completa" },
  { id: "cuando-landing", label: "Cuándo conviene una landing page" },
  { id: "elementos", label: "Qué debe tener una landing que convierte" },
  { id: "errores", label: "Errores frecuentes" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Puedo usar una landing page en lugar de una web completa?", a: "Sí, si tu objetivo es vender un solo producto o servicio y captar leads con un único mensaje. Muchos negocios empiezan con una landing y construyen la web completa después, cuando ya validaron que hay demanda." },
  { q: "¿Qué herramienta usar para hacer una landing page?", a: "Depende de tu situación. Si no tienes desarrollador, herramientas como Webflow, Framer o Systeme.io son buenas opciones. Si ya tienes web en WordPress, Elementor o Divi funcionan bien. Para máximo rendimiento y control, una landing en Next.js desarrollada a medida es difícil de superar." },
  { q: "¿Cuánto cuesta una landing page?", a: "El rango es muy amplio. Una landing simple con plantilla puede costar $200–$500. Una landing personalizada, con diseño propio, copywriting optimizado y configuración de analytics puede costar entre $500 y $2.000, dependiendo de la complejidad." },
  { q: "¿Una landing page necesita SEO?", a: "Si la usas para campañas de pago, el SEO es secundario — el tráfico llega de los anuncios. Pero si quieres que aparezca en búsquedas orgánicas, sí necesitas optimizarla: título, descripción, velocidad, datos estructurados y contenido relevante." },
]

const WEB_CASOS = [
  "Tienes múltiples servicios o productos que requieren páginas distintas.",
  "Necesitas que el cliente conozca tu empresa, equipo e historia antes de comprar.",
  "Tu proceso de venta es largo y el cliente necesita mucha información para decidir.",
  "Quieres posicionar orgánicamente en Google con distintas páginas y artículos de blog.",
  "Tienes un portal de clientes, área de miembros o sección privada.",
  "Tu negocio tiene más de un público objetivo claramente diferenciado.",
]

const LANDING_CASOS = [
  "Estás lanzando una campaña de pago (Meta Ads, Google Ads) con un único objetivo.",
  "Tienes un evento, oferta o producto específico que quieres vender con un mensaje directo.",
  "Estás validando si hay demanda antes de invertir en una web completa.",
  "Quieres captar emails o leads a cambio de un recurso gratuito (lead magnet).",
  "Vas a presentar una propuesta o un servicio a un cliente específico.",
]

const ELEMENTOS = [
  ["Titular que conecta con el problema", "No empieces con el nombre de tu empresa. Empieza con el dolor o el resultado que quiere el cliente. Tienes 3 segundos para que decida si esto es para él."],
  ["Propuesta de valor en 1–2 líneas", "¿Qué haces, para quién y qué resultado consiguen? Sin tecnicismos, sin jerga interna. Escríbelo como si se lo explicaras a alguien en un ascensor."],
  ["Prueba social visible", "Reseñas reales, logos de clientes conocidos, número de clientes atendidos o resultados concretos. La prueba social reduce la desconfianza mejor que cualquier copy."],
  ["Un solo llamado a la acción", "Una landing con 5 botones de acción distintos convierte menos que una con uno solo. Decide qué quieres que haga el visitante y repite ese botón 2–3 veces en la página."],
  ["Respuestas a las objeciones principales", "Anticipa las dudas: ¿Cuánto cuesta? ¿Cuánto tiempo tarda? ¿Qué pasa si no me funciona? Responderlas dentro de la landing elimina la fricción antes de que el cliente se vaya a buscar la respuesta en otro lado."],
  ["Velocidad de carga bajo 3 segundos", "Cada segundo de carga adicional reduce la tasa de conversión entre un 7% y un 20%. Si la landing carga lento, el dinero que gastas en publicidad se desperdicia antes de que el cliente vea el mensaje."],
]

export function LandingPageOPaginaWeb() {
  return (
    <>
      <div id="resumen" style={{ background: "#FFF8F0", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#5A6178" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>Una <strong>página web completa</strong> sirve para construir presencia, posicionamiento y confianza a largo plazo con múltiples públicos y mensajes.</li>
          <li>Una <strong>landing page</strong> sirve para convertir un tráfico específico (anuncios, email, QR) en una sola acción concreta.</li>
          <li>La diferencia no es el tamaño: es el <strong>número de objetivos</strong>. Una web tiene muchos. Una landing tiene uno.</li>
          <li>Una landing bien hecha convierte más que una web completa cuando el tráfico viene de campañas de pago.</li>
        </ul>
      </div>

      <h2 id="diferencia-clave">La diferencia clave</h2>
      <p>Mucha gente confunde una con la otra porque visualmente pueden parecerse. Pero la diferencia no es estética ni de tamaño: es de propósito.</p>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 18px" }} />
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Página web completa</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Landing page</th>
          </tr></thead>
          <tbody>
            {[
              ["Objetivo", "Múltiples (informar, posicionar, vender, retener)", "Uno solo (captar, vender, registrar)"],
              ["Navegación", "Menú completo con todas las secciones", "Sin menú o con navegación mínima"],
              ["Tráfico ideal", "Orgánico, directo, referidos", "Pagado, email, campañas específicas"],
              ["Métricas clave", "Visitas, tiempo en página, páginas por sesión", "Tasa de conversión, costo por lead/venta"],
              ["Tiempo de construcción", "Semanas o meses", "Días o semanas"],
            ].map(([h, a, b]) => (
              <tr key={h}>
                <th scope="row" style={{ padding: "14px 18px", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)", textAlign: "left" }}>{h}</th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{a}</td>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="cuando-web">Cuándo necesitas una web completa</h2>
      <ul className="ck-bul">
        {WEB_CASOS.map((c) => <li key={c}>{c}</li>)}
      </ul>

      <h2 id="cuando-landing">Cuándo conviene una landing page</h2>
      <ul className="ck-bul">
        {LANDING_CASOS.map((c) => <li key={c}>{c}</li>)}
      </ul>
      <p>Muchos negocios exitosos usan las dos. Tienen una web completa para posicionamiento orgánico e imagen de marca, y tienen landings específicas para cada campaña pagada. Mandan el tráfico de los anuncios a la landing, no a la homepage.</p>

      <h2 id="elementos">Qué debe tener una landing que convierte</h2>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {ELEMENTOS.map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>

      <h2 id="errores">Errores frecuentes en landings</h2>
      <ul className="ck-bul">
        <li><strong>Demasiados elementos de navegación:</strong> darle al usuario opciones de escape antes de que convierta. Las landings de alta conversión tienen uno o ningún link saliente.</li>
        <li><strong>El titular habla de la empresa, no del cliente:</strong> "Somos líderes en X" no dice nada. "Consigue X en Y días sin Z" sí dice algo.</li>
        <li><strong>El formulario pide demasiados datos:</strong> cada campo adicional reduce la conversión. Pide solo lo que realmente necesitas para el siguiente paso.</li>
        <li><strong>No hay versión mobile optimizada:</strong> más del 60% del tráfico de anuncios viene de móvil. Si la landing no se ve bien en un iPhone, el dinero de los anuncios se va a la basura.</li>
        <li><strong>Ausencia total de prueba social:</strong> una landing sin ningún testimonio, resultado o cliente conocido genera desconfianza por defecto.</li>
      </ul>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#FFF8F0" }}>¿necesitas una landing que convierta?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>La diseñamos y construimos orientada a resultados, no a solo verse bien.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/servicios#dev">Ver el servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, necesito una landing page que convierta para mi campaña")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
