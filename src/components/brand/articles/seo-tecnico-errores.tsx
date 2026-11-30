import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "velocidad", label: "Velocidad: el primer freno" },
  { id: "indexacion", label: "Problemas de indexación" },
  { id: "enlaces", label: "Enlaces rotos y redirecciones" },
  { id: "contenido-duplicado", label: "Contenido duplicado" },
  { id: "datos-estructurados", label: "Datos estructurados mal aplicados" },
  { id: "movil", label: "Versión móvil descuidada" },
  { id: "checklist", label: "Checklist de prioridades" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Cómo sé si Google está indexando mi web?", a: "Escribe 'site:tudominio.com' en Google. Si aparecen páginas, están indexadas. Para un diagnóstico completo, entra a Google Search Console, sección Indexación > Páginas, y revisa qué páginas están indexadas y cuáles no, con el motivo exacto." },
  { q: "¿Cuánto afecta la velocidad de carga al SEO?", a: "Google usa la velocidad como factor de ranking desde 2010 en desktop y desde 2018 en mobile (Page Experience Update). Pero más allá del ranking, una página lenta pierde usuarios: cada segundo adicional de carga aumenta la tasa de rebote entre un 32% y un 90%." },
  { q: "¿Es malo tener URLs duplicadas?", a: "Sí. Si Google encuentra el mismo contenido en múltiples URLs (con y sin www, con y sin /index.html, http y https), distribuye el 'peso' entre todas en lugar de concentrarlo en una sola. Siempre debes consolidar con una canonical URL y redirecciones 301." },
  { q: "¿Qué herramienta gratuita uso para hacer una auditoría de SEO técnico?", a: "Google Search Console es la más importante y es gratuita — te da los datos directamente de Google. Complementa con Screaming Frog (versión free hasta 500 URLs), PageSpeed Insights y la extensión Detailed SEO Extension en Chrome." },
]

const CHECKLIST = [
  ["Prioridad alta", [
    "Core Web Vitals en verde en PageSpeed Insights (mobile y desktop)",
    "HTTPS activo con certificado válido y sin mixed content",
    "Canonical URL definida en todas las páginas",
    "robots.txt sin bloqueos accidentales a páginas importantes",
    "Sitemap.xml enviado a Google Search Console",
    "Sin errores 404 en páginas relevantes (redirigir o recuperar contenido)",
    "Sin redirecciones en cadena (A→B→C debe ser A→C directo)",
  ]],
  ["Prioridad media", [
    "Etiquetas <title> únicas y de menos de 60 caracteres en todas las páginas",
    "Meta descriptions únicas (aunque no son factor de ranking, afectan el CTR)",
    "Atributos alt en todas las imágenes relevantes",
    "Estructura de headings coherente (un solo H1 por página, H2 y H3 en orden)",
    "URLs amigables: cortas, en minúsculas, con guiones (no guiones bajos)",
    "No hay páginas importantes bloqueadas en robots.txt",
  ]],
  ["Prioridad baja (pero no ignorar)", [
    "Schema.org implementado en páginas clave (organización, servicios, blog, FAQ)",
    "Sin errores de crawl en Google Search Console",
    "Texto de enlace (anchor text) descriptivo, no genérico ('clic aquí' no dice nada)",
    "Imágenes optimizadas en formato WebP y con lazy loading",
    "Hreflang correcto si tienes versiones en múltiples idiomas",
  ]],
]

export function SeoTecnicoErrores() {
  return (
    <>
      <div id="resumen" style={{ background: "#D6EBFF", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#1A4B8A" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>El SEO técnico no es crear contenido: es asegurarse de que <strong>Google pueda rastrear, entender e indexar tu web correctamente</strong>.</li>
          <li>Los errores técnicos pueden destruir el trabajo de contenido y links. Una web lenta, con páginas no indexadas o con contenido duplicado pierde posiciones aunque tenga buen contenido.</li>
          <li>Los errores más frecuentes son: <strong>velocidad deficiente, problemas de indexación, 404s, contenido duplicado y datos estructurados incorrectos</strong>.</li>
          <li>Google Search Console es la herramienta principal para diagnosticar problemas técnicos — y es gratuita.</li>
        </ul>
      </div>

      <h2 id="velocidad">Velocidad: el primer freno</h2>
      <p>Google mide la velocidad con sus <strong>Core Web Vitals</strong>: tres métricas que evalúan la experiencia del usuario al cargar una página. Desde 2021 son factores oficiales de ranking.</p>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Métrica</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Qué mide</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Valor bueno</th>
          </tr></thead>
          <tbody>
            {[
              ["LCP (Largest Contentful Paint)", "Tiempo hasta que el contenido más grande es visible", "< 2.5 segundos"],
              ["INP (Interaction to Next Paint)", "Tiempo de respuesta al interactuar con la página", "< 200 ms"],
              ["CLS (Cumulative Layout Shift)", "Cuánto se mueve el contenido mientras carga", "< 0.1"],
            ].map(([m, q, v]) => (
              <tr key={m}>
                <th scope="row" style={{ padding: "14px 18px", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)", textAlign: "left" }}>{m}</th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{q}</td>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)", fontWeight: 700 }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 20 }}>Las causas más frecuentes de velocidad deficiente: imágenes sin optimizar (el principal), fuentes que bloquean el render, JavaScript no diferido y servidores lentos. Usa <strong>PageSpeed Insights</strong> para ver exactamente qué está ralentizando tu web.</p>

      <h2 id="indexacion">Problemas de indexación</h2>
      <p>Una página que Google no puede indexar no aparece en los resultados, sin importar lo bueno que sea su contenido. Los problemas de indexación más comunes:</p>
      <ul className="ck-bul">
        <li><strong>robots.txt bloqueando páginas importantes:</strong> el archivo robots.txt puede bloquear por error páginas que sí deben indexarse. Verifica que no estés bloqueando tu homepage, servicios o blog.</li>
        <li><strong>Etiqueta noindex mal colocada:</strong> una etiqueta <code className="ck-mono" style={{ fontSize: 15 }}>&lt;meta name="robots" content="noindex"&gt;</code> en páginas que sí quieres indexar las saca de Google. Pasa más de lo que crees.</li>
        <li><strong>Canonical apuntando a otra URL:</strong> si la canonical de una página apunta a otra, Google indexará la canonical, no la original.</li>
        <li><strong>Paginación mal configurada:</strong> páginas de paginación sin canonical ni rel="next/prev" correcto crean contenido duplicado y confunden al crawler.</li>
      </ul>
      <p><strong>Cómo diagnosticarlo:</strong> Google Search Console &gt; Indexación &gt; Páginas. Muestra todas las páginas no indexadas y el motivo exacto de cada una.</p>

      <h2 id="enlaces">Enlaces rotos y redirecciones</h2>
      <p>Los errores 404 (página no encontrada) tienen dos efectos negativos: destruyen la experiencia del usuario y fragmentan la autoridad que los links externos pasan a tu web.</p>
      <ul className="ck-bul">
        <li><strong>Revisa con Screaming Frog:</strong> rastrea tu web completa y detecta todos los 404s, 302s y redirecciones en cadena.</li>
        <li><strong>Redirige los 404 con contenido:</strong> si borraste una página que tenía links entrantes, crea una redirección 301 hacia la página más relevante.</li>
        <li><strong>Evita redirecciones en cadena:</strong> A redirige a B que redirige a C. Cada salto pierde autoridad. Haz que A apunte directamente a C.</li>
        <li><strong>No abuses de las redirecciones temporales (302):</strong> una 302 le dice a Google que el cambio es temporal. Para cambios permanentes, usa siempre 301.</li>
      </ul>

      <h2 id="contenido-duplicado">Contenido duplicado</h2>
      <p>El contenido duplicado aparece cuando el mismo texto existe en múltiples URLs. Google tiene que elegir cuál mostrar y, generalmente, ninguna de las dos versiones posiciona bien.</p>
      <p>Los casos más frecuentes:</p>
      <ul className="ck-bul">
        <li><code className="ck-mono" style={{ fontSize: 15 }}>http://</code> y <code className="ck-mono" style={{ fontSize: 15 }}>https://</code> accesibles sin redirección.</li>
        <li><code className="ck-mono" style={{ fontSize: 15 }}>www.dominio.com</code> y <code className="ck-mono" style={{ fontSize: 15 }}>dominio.com</code> mostrando el mismo contenido.</li>
        <li>URLs con y sin barra final: <code className="ck-mono" style={{ fontSize: 15 }}>/servicios</code> y <code className="ck-mono" style={{ fontSize: 15 }}>/servicios/</code>.</li>
        <li>Páginas de paginación (<code className="ck-mono" style={{ fontSize: 15 }}>/blog?page=2</code>) con el mismo contenido que la página 1.</li>
        <li>Páginas de categorías y tags de WordPress con contenido casi idéntico.</li>
      </ul>
      <p>La solución es siempre la misma: <strong>definir una URL canónica</strong> con la etiqueta <code className="ck-mono" style={{ fontSize: 15 }}>rel="canonical"</code> y <strong>redirigir las variantes</strong> con 301.</p>

      <h2 id="datos-estructurados">Datos estructurados mal aplicados</h2>
      <p>Los datos estructurados (Schema.org) ayudan a Google a entender tu contenido y pueden generar rich results en los resultados de búsqueda. Pero cuando están mal configurados, generan errores en Search Console y no producen ningún beneficio.</p>
      <ul className="ck-bul">
        <li><strong>Usar el tipo incorrecto:</strong> marcar una página de servicios como <code className="ck-mono" style={{ fontSize: 15 }}>Product</code> en lugar de <code className="ck-mono" style={{ fontSize: 15 }}>Service</code>.</li>
        <li><strong>Campos requeridos vacíos:</strong> un schema <code className="ck-mono" style={{ fontSize: 15 }}>FAQPage</code> sin las preguntas y respuestas no produce rich results.</li>
        <li><strong>Contenido que no coincide con la página:</strong> el schema debe describir lo que realmente está en la página, no inventar información.</li>
        <li><strong>JSON-LD con caracteres especiales sin escapar:</strong> puede romper el parsing del schema. Siempre valida con la herramienta de Prueba de Resultados Enriquecidos de Google.</li>
      </ul>

      <h2 id="movil">Versión móvil descuidada</h2>
      <p>Google usa <strong>Mobile-First Indexing</strong> desde 2019: indexa y rankea basándose en la versión móvil de tu web, no en la de escritorio. Si tu versión mobile es deficiente, toda tu web sufre.</p>
      <ul className="ck-bul">
        <li>Texto demasiado pequeño para leer sin hacer zoom.</li>
        <li>Botones y links demasiado juntos para tocar con el dedo.</li>
        <li>Contenido más pobre en mobile que en desktop.</li>
        <li>Imágenes que se salen del viewport.</li>
        <li>Formularios con campos que no se pueden rellenar en teclado táctil.</li>
      </ul>
      <p>Verifica con la herramienta Mobile-Friendly Test de Google y revisa tu web en un teléfono real, no solo en el inspector del navegador.</p>

      <h2 id="checklist">Checklist de prioridades</h2>
      {CHECKLIST.map(([pri, items], idx) => (
        <div key={idx} style={{ marginTop: 22 }}>
          <h3 style={{ fontSize: 18, marginBottom: 12 }}>{pri as string}</h3>
          <ul className="ck-bul">
            {(items as string[]).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#D6EBFF" }}>¿quieres una auditoría técnica completa?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Revisamos tu web de raíz y te damos un plan de acción priorizado.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/servicios/technical-seo">Ver servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero una auditoría de SEO técnico para mi web")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
