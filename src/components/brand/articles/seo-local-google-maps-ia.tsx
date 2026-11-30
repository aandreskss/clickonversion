import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "que-es-seo-local", label: "¿Qué es el SEO local?" },
  { id: "google-business", label: "Optimiza tu ficha de Google" },
  { id: "resenas", label: "Estrategia de reseñas" },
  { id: "citas-locales", label: "Citas y directorios locales" },
  { id: "contenido-ia", label: "Contenido que la IA puede citar" },
  { id: "schema", label: "Datos estructurados locales" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Cuánto tarda en funcionar el SEO local?", a: "Los primeros cambios en el perfil de Google Business pueden tardar de 2 a 4 semanas en reflejarse. Para las posiciones orgánicas en la búsqueda local, lo normal es ver resultados en 3 a 6 meses de trabajo constante." },
  { q: "¿Puedo hacer SEO local sin dirección física?", a: "Sí. Si atiendes a domicilio o prestas servicios en zonas concretas, puedes configurar tu ficha como área de servicio y ocultar la dirección. Google lo permite y sigue mostrándote en los resultados locales." },
  { q: "¿Las reseñas de Google afectan el posicionamiento?", a: "Sí, directamente. Google valora la cantidad de reseñas, la puntuación media, la frecuencia con que llegan nuevas y si el negocio responde. Un negocio con 50 reseñas recientes supera casi siempre a uno con 5 viejas." },
  { q: "¿Cómo aparezco en las respuestas de ChatGPT o Gemini?", a: "Estos modelos extraen información de tu web, tu ficha de Google, directorios de autoridad y artículos que te mencionan. La clave es tener información consistente y detallada en todas esas fuentes, además de responder preguntas concretas en tu contenido." },
]

const GBP_ITEMS = [
  ["Nombre del negocio", "Exactamente como aparece en tu web. No añadas keywords ni ciudad artificialmente."],
  ["Categorías", "Elige la categoría principal más específica posible. Luego añade categorías secundarias reales."],
  ["Descripción", "150–300 palabras. Menciona tu servicio principal, la zona, y los problemas que resuelves."],
  ["Horario", "Mantenerlo actualizado reduce cancelaciones y mejora la señal de fiabilidad ante Google."],
  ["Fotos y vídeos", "Al menos 10 fotos reales: local, equipo, trabajos realizados. Se actualizan con regularidad."],
  ["Publicaciones", "Una publicación por semana. Oferta, evento, consejo o novedad. Mantiene la ficha activa."],
  ["Atributos", "Activa todos los atributos relevantes: pago con tarjeta, accesible en silla, Wi-Fi, etc."],
  ["Preguntas y respuestas", "Añade tú mismo las preguntas más frecuentes y respóndelas antes de que las pongan clientes."],
]

export function SeoLocalGoogleMapsIa() {
  return (
    <>
      <div id="resumen" style={{ background: "#D6EBFF", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#1A4B8A" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>El <strong>SEO local</strong> posiciona tu negocio en Google Maps y en el bloque de resultados locales (el "Local Pack") cuando alguien busca algo cerca de ti.</li>
          <li>La base es una <strong>ficha de Google Business Profile completa y activa</strong>: nombre, categoría, fotos, horario, publicaciones y respuestas a reseñas.</li>
          <li>Las <strong>reseñas recientes</strong> son el factor más fácil de influenciar y uno de los más pesados en el ranking local.</li>
          <li>Los <strong>asistentes de IA</strong> (ChatGPT, Gemini, Perplexity) leen tu web para responder preguntas. Si tu contenido responde preguntas concretas, tienes más posibilidades de que te citen.</li>
        </ul>
      </div>

      <h2 id="que-es-seo-local">¿Qué es el SEO local?</h2>
      <p>El SEO local es el proceso de optimizar tu presencia en internet para que aparezcas cuando alguien busca un servicio o producto <strong>en una zona geográfica concreta</strong>. No buscas competir con todo el mundo; buscas ser visible para las personas de tu ciudad o región.</p>
      <p>Los resultados locales aparecen de dos formas en Google:</p>
      <ul className="ck-bul">
        <li><strong>El Local Pack o Map Pack:</strong> el bloque con mapa y 3 fichas de Google Business que sale en la parte superior de la búsqueda. Altísima visibilidad, cero costo por clic.</li>
        <li><strong>Los resultados orgánicos locales:</strong> páginas web de empresas de la zona que posicionan por debajo del Local Pack.</li>
      </ul>
      <p>Ambos se trabajan de forma diferente, aunque hay factores que benefician a los dos: la consistencia de tu información, la calidad de tu web y la autoridad de tu ficha de Google.</p>

      <h2 id="google-business">Optimiza tu ficha de Google Business Profile</h2>
      <p>Tu ficha de Google Business Profile (antes Google My Business) es el pilar del SEO local. Una ficha incompleta o desactualizada no sólo posiciona peor: también genera desconfianza en el usuario.</p>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}><th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Campo</th><th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Qué hacer</th></tr></thead>
          <tbody>
            {GBP_ITEMS.map(([campo, que]) => (
              <tr key={campo}>
                <th scope="row" style={{ padding: "14px 18px", textAlign: "left", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)", whiteSpace: "nowrap" }}>{campo}</th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{que}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 22, display: "flex", gap: 14, background: "#FFDCC7", borderRadius: 20, padding: "18px 20px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#FE5C02", border: "1.5px solid #010E25", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontWeight: 700 }}>!</span>
        <p style={{ margin: 0 }}><strong>Punto crítico:</strong> el nombre de tu negocio en Google debe ser idéntico al de tu web y al de tus redes. Las inconsistencias hacen que Google confíe menos en tu ficha.</p>
      </div>

      <h2 id="resenas">Estrategia de reseñas</h2>
      <p>Las reseñas son el factor local más impactante que puedes trabajar de forma activa. Google observa tres cosas: <strong>cuántas tienes, qué puntuación tienen y cuándo fue la última</strong>. Un negocio con 20 reseñas de este mes supera con frecuencia a uno con 200 reseñas de hace dos años.</p>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["Pide siempre después de una buena experiencia", "El momento ideal es justo después de entregar el servicio o el producto. Un mensaje por WhatsApp con el enlace directo a la reseña multiplica la tasa de conversión."],
          ["Facilita el enlace directo", "Ve a tu ficha de Google → Compartir perfil → Copiar enlace de reseña. Ese enlace lleva al cliente directo al formulario, sin que tenga que buscar."],
          ["Responde todas las reseñas", "Las positivas con gratitud y brevedad. Las negativas con calma, reconociendo el problema y ofreciendo solución fuera de Google. Nunca te defiendas en público."],
          ["Nunca compres reseñas falsas", "Google las detecta y puede suspender tu ficha. No vale el riesgo."],
        ].map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>

      <h2 id="citas-locales">Citas y directorios locales</h2>
      <p>Una "cita local" es cualquier mención de tu negocio en internet que incluya nombre, dirección y teléfono (NAP: Name, Address, Phone). Google las usa para verificar que eres un negocio real y bien establecido.</p>
      <ul className="ck-bul">
        <li><strong>Directorios genéricos:</strong> Yelp, Foursquare, Apple Maps, Bing Places.</li>
        <li><strong>Directorios de tu sector:</strong> Tripadvisor para restaurantes y hoteles, Healthgrades para clínicas, Houzz para decoración, etc.</li>
        <li><strong>Cámaras de comercio locales y asociaciones</strong> del sector.</li>
        <li><strong>Menciones en medios locales</strong> y blogs de tu ciudad.</li>
      </ul>
      <p>Lo más importante: que el NAP sea <strong>exactamente igual</strong> en todos los sitios. "Calle 5 #12" y "C. 5 N° 12" son para Google dos cosas distintas.</p>

      <h2 id="contenido-ia">Contenido que los asistentes de IA pueden citar</h2>
      <p>ChatGPT, Gemini, Perplexity y el buscador de Google con IA generativa responden preguntas de los usuarios extrayendo información de páginas web. Si tu web responde de forma clara preguntas que tu cliente hace, tienes más probabilidades de aparecer en esas respuestas.</p>
      <p>Qué debes tener en tu web para ser citado por la IA:</p>
      <ul className="ck-bul">
        <li><strong>Página de servicios detallada</strong> con qué incluye cada servicio, para quién es, qué resultados esperar y cuánto cuesta.</li>
        <li><strong>Sección de preguntas frecuentes</strong> con respuestas directas, en lenguaje natural, que respondan exactamente lo que tu cliente escribiría en Google o en ChatGPT.</li>
        <li><strong>Página "Sobre nosotros" con credenciales reales:</strong> años de experiencia, zona de servicio, equipo. Los modelos de IA priorizan fuentes con señales de autoridad.</li>
        <li><strong>Blog con artículos educativos</strong> que respondan preguntas de tu sector. Cada artículo es una oportunidad de aparecer en una respuesta de IA.</li>
        <li><strong>Schema LocalBusiness</strong> en tu web (lo vemos en la siguiente sección).</li>
      </ul>

      <h2 id="schema">Datos estructurados locales</h2>
      <p>Los datos estructurados son un código especial que le dice a Google y a los modelos de IA exactamente qué es tu negocio, dónde está, qué hace y cómo contactarlo. No son visibles para el usuario, pero son muy leídos por los algoritmos.</p>
      <p>El tipo más importante para SEO local es <code className="ck-mono" style={{ fontSize: 15 }}>LocalBusiness</code> (o su subtipo específico: <code className="ck-mono" style={{ fontSize: 15 }}>MedicalBusiness</code>, <code className="ck-mono" style={{ fontSize: 15 }}>Restaurant</code>, etc.). Lo que siempre debe incluir:</p>
      <div style={{ marginTop: 22, background: "#010E25", color: "#fff", borderRadius: 22, padding: "22px 24px", overflowX: "auto" }}>
        <span className="ck-mono" style={{ display: "block", fontSize: 12, letterSpacing: ".08em", color: "rgba(255,255,255,.6)", marginBottom: 12 }}>EJEMPLO · JSON-LD LOCALBUSINESS</span>
        <pre className="ck-mono" style={{ margin: 0, fontSize: 13, lineHeight: 1.7, whiteSpace: "pre" }}>{`{
  "@type": "LocalBusiness",
  "name": "Tu Negocio",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Calle Principal 1",
    "addressLocality": "Valencia",
    "addressCountry": "VE"
  },
  "telephone": "+58-123-456-7890",
  "openingHoursSpecification": [...],
  "geo": { "latitude": 10.162, "longitude": -67.994 }
}`}</pre>
        <span className="ck-mono" style={{ display: "block", fontSize: 12, color: "#8BE3B4", marginTop: 12 }}>↳ añádelo como &lt;script type="application/ld+json"&gt; en el &lt;head&gt;</span>
      </div>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#D6EBFF" }}>¿quieres aparecer en Google Maps?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Auditamos tu presencia local y la optimizamos de raíz.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/servicios/local-seo">Ver servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero mejorar mi SEO local y aparecer en Google Maps")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
