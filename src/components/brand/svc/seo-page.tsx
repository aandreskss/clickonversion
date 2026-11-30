// /servicios/seo — Ángulo: que te encuentren cuando ya te están buscando (Google + respuestas de IA).
// Visual propio: resultado de Google y AI Overview. Color: celeste (SEO) + marino.
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { SvcCrumbs, SvcJsonLd, SvcFaq, SvcPrices, SvcCta, type Faq } from "./svc-shared"

export const SEO_FAQ: Faq[] = [
  { q: "¿Cuánto tarda el SEO en dar resultados?", a: "Las correcciones técnicas se notan en semanas, porque Google rastrea e indexa mejor tu sitio. El crecimiento de tráfico se construye entre el tercer y el sexto mes, cuando el contenido nuevo gana posiciones. Es una inversión acumulativa: lo que posiciona hoy sigue trayendo visitas mañana." },
  { q: "¿Pueden garantizar el primer lugar en Google?", a: "No, y desconfía de quien lo prometa. Las posiciones las decide el algoritmo de Google. Lo que sí garantizamos es un plan claro, trabajo constante y un reporte mensual en el que ves qué hicimos y qué cambió." },
  { q: "¿El SEO sirve para aparecer en ChatGPT o en los AI Overviews?", a: "Sí, es la misma base. Las respuestas de IA citan páginas que Google ya entiende bien: con datos estructurados, respuestas claras y autoridad. Por eso trabajamos el SEO pensando también en la búsqueda con IA (AEO/GEO)." },
  { q: "Mi web está hecha en WordPress, Shopify o Next.js, ¿la pueden trabajar?", a: "Sí. Hacemos SEO en WordPress, Shopify, Tiendanube y sitios a medida en Next.js. En sitios hechos con JavaScript revisamos especialmente que Google pueda leer el contenido." },
  { q: "¿Qué diferencia hay entre este servicio y el SEO local?", a: "Este servicio trabaja tu sitio web para búsquedas de todo un país o región: arquitectura, contenido y autoridad. El SEO local se enfoca en Google Maps y en búsquedas de tu ciudad, con tu perfil de empresa en Google. Muchos negocios necesitan los dos." },
  { q: "¿Necesito escribir artículos de blog?", a: "Depende de lo que buscan tus clientes. A veces basta con mejorar las páginas de servicios y categorías; otras veces el blog es la forma de responder preguntas y atraer tráfico. Lo decidimos con la investigación de palabras clave, no por costumbre." },
]

const LAYERS = [
  { k: "01 · TÉCNICO", t: "Que Google pueda leerte", d: "Rastreo, indexación, velocidad, Core Web Vitals, sitemaps, canónicas y datos estructurados.", bg: "#fff" },
  { k: "02 · CONTENIDO", t: "Que respondas lo que buscan", d: "Palabras clave con intención de compra, páginas que responden mejor que la competencia y enlazado interno.", bg: "#D6EBFF" },
  { k: "03 · AUTORIDAD", t: "Que confíen en ti", d: "Enlaces de calidad, menciones de marca y señales que le dicen a Google que tu sitio es una fuente seria.", bg: "#010E25" },
]

const AUDIT = [
  { s: "ok", t: "Sitemap XML enviado a Search Console" },
  { s: "warn", t: "14 páginas sin meta descripción" },
  { s: "bad", t: "LCP de 4,8 s en móvil" },
  { s: "ok", t: "HTTPS y versión única del dominio" },
  { s: "bad", t: "Páginas de categoría bloqueadas en robots.txt" },
  { s: "warn", t: "Títulos duplicados en 6 productos" },
  { s: "ok", t: "Datos estructurados de organización" },
  { s: "warn", t: "Imágenes de 2 MB sin comprimir" },
]

const MONTHS = [
  { m: "MES 1", t: "Diagnóstico y base técnica", d: "Auditoría completa, Search Console en orden y corrección de los errores que frenan la indexación." },
  { m: "MES 2–3", t: "Contenido que responde", d: "Mapa de palabras clave, mejoras en páginas existentes y primeras páginas nuevas." },
  { m: "MES 4–6", t: "Crecimiento acumulado", d: "Más contenido, enlaces y ajustes según lo que ya está ganando posiciones." },
]

export function SeoPage() {
  return (
    <MarketingLayout
      active="services"
      whatsapp={{ message: "¿Tus clientes te buscan en Google y encuentran a la competencia? Te digo qué revisaría primero en tu web.", replies: ["Quiero una auditoría SEO", "Quiero aparecer en ChatGPT", "Ver precios"] }}
    >
      <SvcJsonLd slug="seo" name="Posicionamiento SEO para empresas" description="SEO técnico, contenido y autoridad para aparecer en Google y en las respuestas de IA: auditoría, palabras clave, optimización on-page, datos estructurados y reportes mensuales." serviceType="Posicionamiento en buscadores (SEO)" faq={SEO_FAQ} />

      {/* Hero */}
      <section className="seo-hero">
        <div className="ck-wrap">
          <SvcCrumbs name="SEO" />
          <div className="seo-hero-grid">
            <div>
              <span className="ck-tag">[SEO] · TÉCNICO · CONTENIDO · IA</span>
              <h1>Que te encuentren <span className="seo-mark">cuando ya te están buscando</span>.</h1>
              <p className="sv-lead">Posicionamos tu web en Google con SEO técnico, contenido que responde lo que buscan tus clientes y autoridad. Y lo hacemos pensando también en las respuestas de ChatGPT, Gemini y los AI Overviews.</p>
              <div className="sv-ctas">
                <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero una auditoría SEO de mi web")} target="_blank" rel="noopener noreferrer">Pide tu auditoría →</a>
                <a className="ck-btn ck-btn-line" href="#capas">Cómo trabajamos</a>
              </div>
            </div>
            <div className="seo-serp" role="img" aria-label="Ejemplo de resultados de Google: tu sitio en primera posición y citado en la respuesta de IA">
              <div className="seo-serp-bar"><span className="seo-g" aria-hidden="true">G</span><span className="seo-q">zapatos de mujer en valencia</span><span className="seo-mag" aria-hidden="true">⌕</span></div>
              <div className="seo-ai">
                <span className="ck-mono">✦ VISIÓN GENERAL CREADA POR IA</span>
                <p>Para comprar zapatos de mujer en Valencia puedes visitar <b>tumarca.com</b>, que ofrece envíos a todo el país y pago móvil…</p>
                <span className="seo-cite">tumarca.com</span>
              </div>
              <div className="seo-res is-you">
                <span className="seo-url">tumarca.com › mujer</span>
                <b>Zapatos de mujer en Valencia | Tu Marca</b>
                <span>Sandalias, tacones y zapatillas con envío a toda Venezuela…</span>
                <i className="ck-mono">#1</i>
              </div>
              <div className="seo-res"><span className="seo-url">competencia.com</span><b>Calzado femenino — Tienda online</b><span>Descubre nuestra colección…</span></div>
              <div className="seo-res seo-fade"><span className="seo-url">otratienda.com</span><b>Zapatos para dama</b></div>
              <span className="ck-mono seo-label">EJEMPLO ILUSTRATIVO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Capas */}
      <section id="capas" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Cómo trabajamos</span><h2>El SEO tiene tres capas. Si falla una, las otras no alcanzan.</h2></div>
            <p>Por eso no vendemos «artículos» ni «enlaces» sueltos: trabajamos las tres a la vez.</p>
          </div>
          <div className="seo-layers">
            {LAYERS.map((l, i) => (
              <article key={l.k} className={`seo-layer${i === 2 ? " is-dark" : ""}`} style={{ background: l.bg }}>
                <span className="ck-mono">{l.k}</span>
                <h3>{l.t}</h3>
                <p>{l.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Auditoría */}
      <section className="ck-section seo-audit-sec">
        <div className="ck-wrap seo-audit-grid">
          <div>
            <span className="ck-eyebrow">La auditoría</span>
            <h2>Empezamos por lo que Google ve de tu web.</h2>
            <p className="sv-sub">Revisamos lo técnico y el contenido de tu sitio, y te entregamos una lista priorizada: qué corregir primero, por qué y cuánto impacta.</p>
            <ul className="sv-check">
              <li>Indexación, rastreo y errores en Search Console.</li>
              <li>Velocidad y Core Web Vitals en móvil.</li>
              <li>Títulos, descripciones, encabezados y contenido duplicado.</li>
              <li>Datos estructurados con Schema.org.</li>
              <li>Arquitectura y enlazado interno.</li>
            </ul>
            <Link href="/blog/seo-tecnico-errores" className="sv-link">Lee: los errores de SEO técnico más comunes →</Link>
          </div>
          <div className="seo-report" role="img" aria-label="Ejemplo de informe de auditoría SEO con puntos correctos, advertencias y errores">
            <div className="seo-report-h"><b>Informe de auditoría</b><span className="ck-mono">EJEMPLO</span></div>
            <ul>
              {AUDIT.map((a) => (
                <li key={a.t} className={`is-${a.s}`}><i aria-hidden="true">{a.s === "ok" ? "✓" : a.s === "warn" ? "!" : "✕"}</i>{a.t}</li>
              ))}
            </ul>
            <div className="seo-report-f"><span><i className="d-ok" />3 correctos</span><span><i className="d-warn" />3 por mejorar</span><span><i className="d-bad" />2 urgentes</span></div>
          </div>
        </div>
      </section>

      {/* IA */}
      <section className="seo-ai-sec">
        <div className="ck-wrap seo-ai-grid">
          <div>
            <span className="ck-eyebrow" style={{ color: "rgba(255,248,240,.6)" }}>SEO para la búsqueda con IA</span>
            <h2>Tus clientes ya no solo «googlean». También le preguntan a la IA.</h2>
            <p>ChatGPT, Perplexity, Gemini y los AI Overviews de Google responden con fuentes. Trabajamos para que tu marca sea una de ellas: respuestas claras, datos estructurados, menciones en sitios de confianza y una entidad de marca bien definida.</p>
          </div>
          <div className="seo-ai-chips" aria-hidden="true">
            <span>ChatGPT</span><span>Perplexity</span><span>Gemini</span><span>AI Overviews</span><span>Copilot</span>
            <p className="ck-hand">¿y si la respuesta<br />eres tú?</p>
          </div>
        </div>
      </section>

      {/* Qué esperar */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head"><span className="ck-eyebrow">Qué esperar</span><h2>Los primeros seis meses, sin humo.</h2></div>
          <ol className="seo-months">
            {MONTHS.map((m) => <li key={m.m}><span className="ck-mono">{m.m}</span><strong>{m.t}</strong><p>{m.d}</p></li>)}
          </ol>
          <p className="seo-note">Cada mes recibes un reporte en lenguaje humano: posiciones, clics desde Google, páginas que crecen y lo que haremos después.</p>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Inversión</span><h2>Precios de SEO</h2></div>
            <p>Precios en USD. Puedes empezar con la auditoría y decidir después.</p>
          </div>
          <SvcPrices variant="row" accent="#D6EBFF" items={[
            { name: "Auditoría SEO", price: "$120", unit: "pago único", note: "El punto de partida", features: ["Revisión técnica y de contenido", "Lista de mejoras priorizada", "Revisión de Search Console", "Llamada para explicarte el informe"], wa: "Hola, quiero la auditoría SEO de $120", cta: "Pedir auditoría" },
            { name: "SEO mensual", price: "Desde $250", unit: "/mes", note: "Optimización continua", features: ["Correcciones técnicas", "Contenido optimizado cada mes", "Enlaces y autoridad", "Reporte mensual"], featured: true, wa: "Hola, quiero el plan de SEO mensual" },
            { name: "Visibilidad en IA", price: "Desde $200", unit: "/mes", note: "ChatGPT, Gemini y Perplexity", features: ["Diagnóstico de cómo te nombra la IA", "Contenido citable", "Datos estructurados y entidad de marca", "Seguimiento mensual"], wa: "Hola, quiero aparecer en las respuestas de IA" },
          ]} />
          <p className="sv-fine">También puedes sumarlo a un paquete en <Link href="/pricing">la página de precios</Link>.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="ck-section sv-faq-sec">
        <div className="ck-wrap sv-faq-grid">
          <div className="sv-faq-side">
            <span className="ck-eyebrow">Preguntas frecuentes</span>
            <h2>Lo que nos preguntan sobre SEO.</h2>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, tengo una pregunta sobre SEO")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos</a>
          </div>
          <SvcFaq items={SEO_FAQ} />
        </div>
      </section>

      <SvcCta
        tone="sky"
        title="¿Qué te está frenando en Google?"
        text="Mándanos tu web y te decimos los tres problemas que corregiríamos primero."
        wa="Hola, quiero que revisen el SEO de mi web"
        button="Revisa mi web"
        related={[
          { href: "/servicios/local-seo", kicker: "¿Vendes en tu ciudad?", title: "Mira SEO local para aparecer en Google Maps.", bg: "#D3F2E3" },
          { href: "/servicios/google-ads", kicker: "¿Necesitas resultados ya?", title: "Mira Google Ads mientras el SEO crece.", bg: "#FFDCC7" },
        ]}
      />
    </MarketingLayout>
  )
}
