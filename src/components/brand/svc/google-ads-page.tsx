// /servicios/google-ads — Ángulo: captar la intención de compra (quien ya está buscando lo que vendes).
// Visual propio: anuncio de búsqueda «Patrocinado» y palabras negativas. Color: marino + durazno + celeste.
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { SvcCrumbs, SvcJsonLd, SvcFaq, SvcPrices, SvcCta, type Faq } from "./svc-shared"

export const GOOGLE_FAQ: Faq[] = [
  { q: "¿Qué diferencia hay entre Google Ads y Meta Ads?", a: "En Google apareces cuando alguien ya está buscando lo que vendes: captas una necesidad que existe. En Meta interrumpes a alguien que está viendo su feed y le creas el interés. Google suele cerrar más rápido; Meta suele ser más barato para darte a conocer. Muchas marcas usan los dos." },
  { q: "¿Cobran un porcentaje de lo que invierto?", a: "No. Cobramos una tarifa mensual fija de gestión. Así nuestro trabajo es que cada dólar rinda más, no que gastes más." },
  { q: "¿Qué tipos de campaña manejan?", a: "Búsqueda, Performance Max, Shopping para tiendas en línea, Display y YouTube. Elegimos según tu negocio: casi siempre empezamos por Búsqueda, que es la que capta la intención más clara." },
  { q: "¿Necesito una landing page?", a: "Mucho mejor si la tienes. Un anuncio que lleva a una página pensada para esa búsqueda convierte más y baja el costo por clic. Si no la tienes, te recomendamos cómo hacerla o la diseñamos aparte." },
  { q: "¿Cómo saben qué palabras clave dejar fuera?", a: "Revisamos cada semana el informe de términos de búsqueda: lo que la gente escribió realmente antes de hacer clic. Todo lo que no tiene intención de compra («gratis», «empleo», «curso», «qué es») se va a la lista de palabras negativas." },
  { q: "¿Configuran el seguimiento de conversiones?", a: "Sí, es lo primero. Sin conversiones medidas en Google Ads y GA4, la puja automática no tiene con qué optimizar. Configuramos formularios, llamadas, clics a WhatsApp y compras." },
]

const TYPES = [
  { k: "BÚSQUEDA", d: "Texto en los resultados de Google cuando escriben lo que vendes.", star: true },
  { k: "PERFORMANCE MAX", d: "Una campaña que reparte tu anuncio en Búsqueda, YouTube, Gmail y Maps." },
  { k: "SHOPPING", d: "Tus productos con foto y precio, conectados a Merchant Center." },
  { k: "YOUTUBE", d: "Video antes o durante lo que tu cliente está viendo." },
  { k: "DISPLAY", d: "Banners en millones de sitios para volver a impactar a quien te visitó." },
]

const NEG = ["gratis", "empleo", "curso", "qué es", "pdf", "usados", "segunda mano", "vacantes"]

const LOOP = [
  { t: "Términos de búsqueda", d: "Revisamos qué escribió la gente y agregamos negativas." },
  { t: "Pujas y presupuesto", d: "Movemos dinero hacia lo que convierte." },
  { t: "Anuncios", d: "Probamos títulos y descripciones nuevas." },
  { t: "Página de destino", d: "Detectamos dónde se cae la conversión." },
]

interface SvcPageOverrides { canonical?: string; active?: string; parent?: { href: string; label: string } }

export function GoogleAdsPage({ canonical, active = "services", parent }: SvcPageOverrides = {}) {
  const jsonLdParent = parent ? { name: parent.label, href: parent.href } : undefined
  return (
    <MarketingLayout
      active={active}
      whatsapp={{ message: "¿Tus clientes te buscan en Google y no apareces? Te digo cómo arrancaría tu campaña.", replies: ["Quiero campañas en Google", "Ya tengo Google Ads", "Ver precios"] }}
    >
      <SvcJsonLd slug="google-ads" name="Gestión de campañas en Google Ads" description="Campañas de Búsqueda, Performance Max, Shopping y YouTube orientadas a conversiones: palabras clave con intención de compra, palabras negativas, seguimiento de conversiones con GA4 y optimización semanal." serviceType="Publicidad en Google (Google Ads)" faq={GOOGLE_FAQ} canonical={canonical} parent={jsonLdParent} />

      {/* Hero */}
      <section className="ga-hero">
        <div className="ga-dots" aria-hidden="true" />
        <div className="ck-wrap">
          <SvcCrumbs name="Google Ads" dark parent={parent} />
          <div className="ga-hero-grid">
            <div>
              <span className="ck-tag ga-tag">[GOOGLE ADS] · BÚSQUEDA · PERFORMANCE MAX</span>
              <h1>Aparece en Google justo cuando <span className="ga-hl">te necesitan</span>.</h1>
              <p className="ga-lead">Quien escribe «dentista en Valencia» o «comprar sandalias online» ya decidió. Ponemos tu anuncio delante de esa búsqueda, filtramos los clics que no compran y medimos cada conversión.</p>
              <div className="sv-ctas">
                <a className="ck-btn ck-btn-primary on-dark" href={waLink("Hola, quiero que gestionen mis campañas de Google Ads")} target="_blank" rel="noopener noreferrer">Quiero aparecer en Google →</a>
                <a className="ck-btn ga-ghost" href="#negativas">Cómo cuidamos tu dinero</a>
              </div>
            </div>
            <div className="ga-serp" role="img" aria-label="Ejemplo de anuncio patrocinado de tu negocio arriba de los resultados de Google">
              <div className="ga-serp-bar"><span aria-hidden="true">⌕</span>dentista en valencia</div>
              <div className="ga-ad">
                <span className="ga-spon">Patrocinado</span>
                <span className="ga-url">tuclinica.com/valencia</span>
                <b>Dentista en Valencia | Cita hoy mismo</b>
                <p>Limpieza, ortodoncia e implantes. Escríbenos por WhatsApp y agenda en minutos.</p>
                <div className="ga-ext"><span>Agendar cita</span><span>Ortodoncia</span><span>Cómo llegar</span></div>
              </div>
              <div className="ga-org"><span className="ga-url">directorio.com</span><b>Los 10 mejores dentistas</b></div>
              <div className="ga-org ga-fade"><span className="ga-url">otraclinica.com</span><b>Clínica dental</b></div>
              <span className="ck-mono ga-label">EJEMPLO ILUSTRATIVO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tipos */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Tipos de campaña</span><h2>Empezamos donde está la intención.</h2></div>
            <p>Casi siempre arrancamos con Búsqueda y sumamos el resto cuando hay datos.</p>
          </div>
          <div className="ga-types">
            {TYPES.map((t, i) => (
              <article key={t.k} className={t.star ? "is-star" : ""}>
                <span className="ck-mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t.k}</h3>
                <p>{t.d}</p>
                {t.star && <em className="ck-mono">POR AQUÍ EMPEZAMOS</em>}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Negativas */}
      <section id="negativas" className="ck-section ga-neg-sec">
        <div className="ck-wrap ga-neg-grid">
          <div>
            <span className="ck-eyebrow">Palabras negativas</span>
            <h2>La mitad del trabajo es decidir dónde <span className="ga-no">no</span> aparecer.</h2>
            <p className="sv-sub">Cada semana revisamos lo que la gente escribió antes de hacer clic. Lo que no tiene intención de compra se bloquea, para que tu presupuesto no se vaya en curiosos.</p>
          </div>
          <div className="ga-neg-box" role="img" aria-label="Ejemplo de lista de palabras negativas bloqueadas en Google Ads">
            <span className="ck-mono">LISTA DE NEGATIVAS · EJEMPLO</span>
            <div className="ga-neg">{NEG.map((n) => <span key={n}>{n}</span>)}</div>
            <p className="ck-hand">clics que ya no pagas</p>
          </div>
        </div>
      </section>

      {/* Ciclo */}
      <section className="ck-section">
        <div className="ck-wrap ga-loop-grid">
          <div className="ga-loop" aria-hidden="true">
            {LOOP.map((l, i) => <span key={l.t} className={`ga-node n${i + 1}`}><b>{l.t}</b></span>)}
            <i className="ga-ring" />
            <em className="ck-mono">CADA SEMANA</em>
          </div>
          <div>
            <span className="ck-eyebrow">Optimización</span>
            <h2>Una revisión cada semana, no una vez al mes.</h2>
            <ol className="ga-loop-list">
              {LOOP.map((l) => <li key={l.t}><b>{l.t}</b><span>{l.d}</span></li>)}
            </ol>
            <p className="sv-fine">Todo se apoya en conversiones bien medidas en Google Ads y GA4. Si no las tienes, las configuramos con la <Link href="/servicios/configuracion-api-de-conversiones">configuración de medición</Link>.</p>
          </div>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Inversión</span><h2>Precios de Google Ads</h2></div>
            <p>Tarifa fija, sin porcentaje de tu inversión. El presupuesto de anuncios lo pagas directo a Google.</p>
          </div>
          <SvcPrices variant="receipt" accent="#FFDCC7" items={[
            { name: "Gestión de Google Ads", price: "Desde $150", unit: "/mes", note: "Búsqueda, Shopping y Performance Max", features: ["Estructura de campañas y palabras clave", "Lista de palabras negativas", "Seguimiento de conversiones con GA4", "Optimización semanal", "Reporte mensual"], featured: true, wa: "Hola, quiero la gestión de Google Ads" },
            { name: "Plan Escala", price: "$1.190", unit: "/mes", note: "+ $350 de configuración inicial", features: ["Todo lo del plan Crecimiento", "Gestión de Google Ads", "Agente IA para WhatsApp", "SEO técnico + 2 artículos al mes", "Reunión mensual de estrategia"], wa: "Hola, quiero el plan Escala", cta: "Quiero este plan" },
          ]} />
          <p className="sv-fine">Detalle de planes en <Link href="/pricing">precios</Link>.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="ck-section sv-faq-sec">
        <div className="ck-wrap sv-faq-grid">
          <div className="sv-faq-side">
            <span className="ck-eyebrow">Preguntas frecuentes</span>
            <h2>Lo que conviene saber de Google Ads.</h2>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, tengo una pregunta sobre Google Ads")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos</a>
          </div>
          <SvcFaq items={GOOGLE_FAQ} />
        </div>
      </section>

      <SvcCta
        tone="navy"
        title="¿Qué buscan tus clientes antes de comprarte?"
        text="Dinos qué vendes y dónde. Te mostramos las búsquedas que atacaríamos primero."
        wa="Hola, quiero saber qué búsquedas atacarían para mi negocio en Google Ads"
        button="Muéstrame las búsquedas"
        related={[
          { href: "/servicios/meta-ads", kicker: "¿Quieres crear demanda?", title: "Mira Meta Ads para llegar a quien aún no te busca.", bg: "#FFDCC7" },
          { href: "/servicios/seo", kicker: "¿Quieres tráfico sin pagar por clic?", title: "Mira SEO para posicionarte a largo plazo.", bg: "#D6EBFF" },
        ]}
      />
    </MarketingLayout>
  )
}
