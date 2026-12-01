// /servicios/meta-ads — Ángulo: crear demanda en Facebook e Instagram y convertirla en mensajes y ventas.
// Visual propio: anuncio en el feed de Instagram + embudo. Color: durazno (Ads).
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { SvcCrumbs, SvcJsonLd, SvcFaq, SvcPrices, SvcCta, type Faq } from "./svc-shared"

export const META_FAQ: Faq[] = [
  { q: "¿Cuánto debo invertir en anuncios de Meta?", a: "Depende de tu ticket y de tu objetivo, pero para que el algoritmo aprenda necesitas un presupuesto constante, no picos de un día. Te recomendamos un monto inicial en la primera llamada y lo ajustamos con datos. El presupuesto lo pagas directo a Meta; nuestra tarifa es aparte." },
  { q: "¿Pueden vender por mensajes de WhatsApp o Instagram?", a: "Sí, es una de las campañas que más usamos: anuncios con objetivo de mensajes que abren una conversación en WhatsApp, Instagram o Messenger. Si además conectamos tu CRM, podemos medir qué conversaciones terminaron en venta." },
  { q: "¿Ustedes hacen los anuncios o solo los gestionan?", a: "Las dos cosas. Gestionamos las campañas y, si lo necesitas, creamos las piezas: Reels, historias, carruseles y posts con guion, diseño, edición y textos." },
  { q: "Ya hago «promocionar publicación», ¿no es lo mismo?", a: "No. El botón de promocionar es la versión más básica. Desde el Administrador de anuncios controlas el objetivo, las audiencias, las pruebas de creativos, la ubicación y la medición, y ahí está la diferencia en resultados." },
  { q: "Mi cuenta publicitaria está restringida, ¿pueden ayudarme?", a: "Sí. Revisamos el motivo, ordenamos tu Business Manager y preparamos la apelación. También configuramos los activos desde cero si no los tienes." },
  { q: "¿Cómo sé si las campañas funcionan?", a: "Con un reporte mensual que mide lo que importa para tu negocio: costo por mensaje o por lead, ventas atribuidas, frecuencia y qué creativos ganaron. Y con el píxel y la API de conversiones bien configurados para que los números sean reales." },
]

const FUNNEL = [
  { k: "FRÍO", t: "Que te conozcan", d: "Reconocimiento y alcance con Reels y videos cortos para gente que aún no sabe que existes.", w: "100%" },
  { k: "TIBIO", t: "Que te consideren", d: "Interacción, visitas al perfil y tráfico para quienes ya vieron tu marca.", w: "78%" },
  { k: "CALIENTE", t: "Que te escriban o compren", d: "Mensajes por WhatsApp, formularios de leads y ventas para quienes ya están listos.", w: "56%" },
]

const CREATIVES = [
  { t: "Reel con testimonio", m: "Costo por mensaje más bajo", win: true },
  { t: "Carrusel de productos", m: "Más clics al catálogo" },
  { t: "Foto con precio", m: "Pausado tras la prueba", off: true },
]

interface SvcPageOverrides { canonical?: string; active?: string; parent?: { href: string; label: string } }

export function MetaAdsPage({ canonical, active = "services", parent }: SvcPageOverrides = {}) {
  const jsonLdParent = parent ? { name: parent.label, href: parent.href } : undefined
  return (
    <MarketingLayout
      active={active}
      whatsapp={{ message: "¿Pagas anuncios en Instagram y no llegan clientes? Te digo qué revisaría en tus campañas.", replies: ["Quiero campañas en Meta", "Quiero vender por WhatsApp", "Ver precios"] }}
    >
      <SvcJsonLd slug="meta-ads" name="Gestión de campañas en Meta Ads" description="Campañas en Facebook e Instagram con objetivo de mensajes, leads y ventas: estructura de embudo, audiencias, pruebas de creativos, píxel y API de conversiones, y reporte mensual." serviceType="Publicidad en Facebook e Instagram (Meta Ads)" faq={META_FAQ} canonical={canonical} parent={jsonLdParent} />

      {/* Hero */}
      <section className="ma-hero">
        <div className="ck-wrap">
          <SvcCrumbs name="Meta Ads" parent={parent} />
          <div className="ma-hero-grid">
            <div>
              <span className="ck-tag">[META ADS] · FACEBOOK · INSTAGRAM · WHATSAPP</span>
              <h1>Anuncios en Instagram que <span className="ma-hl">terminan en un chat</span>, no en un like.</h1>
              <p className="sv-lead">Creamos y gestionamos tus campañas de Meta Ads con un embudo completo, pruebas de creativos cada semana y medición real, para que cada dólar se convierta en mensajes, leads y ventas.</p>
              <div className="sv-ctas">
                <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero que gestionen mis campañas de Meta Ads")} target="_blank" rel="noopener noreferrer">Quiero más clientes →</a>
                <a className="ck-btn ck-btn-line" href="#embudo">Ver el embudo</a>
              </div>
            </div>
            <div className="ma-vis">
              <div className="ma-phone" role="img" aria-label="Ejemplo de anuncio patrocinado en Instagram con botón para enviar mensaje por WhatsApp">
                <div className="ma-post-h"><i aria-hidden="true" /><div><b>tumarca</b><small>Publicidad</small></div></div>
                <div className="ma-post-img" aria-hidden="true"><span>Nueva<br />colección</span><em className="ck-mono">REEL · 0:15</em></div>
                <div className="ma-post-cta"><span>Enviar mensaje de WhatsApp</span><b aria-hidden="true">›</b></div>
                <p className="ma-post-copy"><b>tumarca</b> Llegó lo nuevo. Escríbenos y te ayudamos con tu talla.</p>
              </div>
              <div className="ma-chat" aria-hidden="true">
                <span className="ck-mono">WHATSAPP · NUEVO MENSAJE</span>
                <p>Hola, vi su anuncio en Instagram, ¿tienen la talla 38?</p>
              </div>
              <span className="ck-mono ma-label">EJEMPLO ILUSTRATIVO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Embudo */}
      <section id="embudo" className="ck-section">
        <div className="ck-wrap ma-funnel-grid">
          <div>
            <span className="ck-eyebrow">La estructura</span>
            <h2>Un embudo, no un anuncio suelto.</h2>
            <p className="sv-sub">Cada etapa tiene su objetivo, su audiencia y su creativo. Así no le pides la venta a quien te acaba de conocer, ni le hablas como desconocido a quien ya visitó tu perfil.</p>
          </div>
          <ol className="ma-funnel">
            {FUNNEL.map((f) => (
              <li key={f.k} style={{ width: f.w }}><span className="ck-mono">{f.k}</span><strong>{f.t}</strong><p>{f.d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Creativos */}
      <section className="ck-section ma-cre-sec">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Pruebas de creativos</span><h2>El algoritmo elige al ganador. Nosotros le damos opciones.</h2></div>
            <p>Lanzamos varias versiones de cada anuncio, dejamos que los datos decidan y escalamos la que mejor convierte.</p>
          </div>
          <div className="ma-cre">
            {CREATIVES.map((c) => (
              <article key={c.t} className={c.win ? "is-win" : c.off ? "is-off" : ""}>
                <div className="ma-cre-img" aria-hidden="true" />
                <b>{c.t}</b>
                <span>{c.m}</span>
                {c.win && <em className="ck-mono">GANADOR</em>}
              </article>
            ))}
          </div>
          <p className="sv-fine">Ejemplo ilustrativo. ¿No tienes piezas? <Link href="/projects#anuncios">Mira anuncios que hemos creado</Link>.</p>
        </div>
      </section>

      {/* Señal + reporte */}
      <section className="ck-section">
        <div className="ck-wrap ma-two">
          <article className="ma-signal">
            <span className="ck-eyebrow" style={{ color: "rgba(255,248,240,.6)" }}>La señal</span>
            <h2>Si Meta no ve tus ventas, no puede encontrarte más compradores.</h2>
            <p>Configuramos el píxel y la API de conversiones para que Meta reciba los leads y las ventas reales, también las que se cierran por WhatsApp.</p>
            <Link href="/servicios/configuracion-api-de-conversiones" className="sv-link sv-link-lt">Ver configuración de la API de conversiones →</Link>
          </article>
          <article className="ma-report">
            <span className="ck-eyebrow">Tu reporte mensual</span>
            <h3>Lo que medimos</h3>
            <ul>
              <li><b>Costo por mensaje o lead</b><span>cuánto te cuesta cada conversación nueva</span></li>
              <li><b>Ventas atribuidas</b><span>cuando el píxel o tu CRM las registran</span></li>
              <li><b>Frecuencia</b><span>cuántas veces ve tu anuncio la misma persona</span></li>
              <li><b>Creativos ganadores</b><span>qué piezas seguir usando y cuáles cambiar</span></li>
            </ul>
          </article>
        </div>
      </section>

      {/* Experiencia */}
      <section className="ma-exp">
        <div className="ck-wrap ma-exp-grid">
          <div>
            <span className="ck-eyebrow">Experiencia real</span>
            <h2>Más de 64 campañas para Savaya.</h2>
            <p>Nuestro equipo lleva más de seis años gestionando las campañas de Savaya, marca venezolana de calzado. Estas son cifras de su Administrador de anuncios, de julio de 2023 a agosto de 2026.</p>
            <Link href="/about/abisai" className="sv-link">Conoce a Abisai, nuestro especialista en Meta Ads →</Link>
          </div>
          <div className="ma-kpis">
            <div><b>9,04M+</b><span>impresiones</span></div>
            <div><b>3,66M+</b><span>alcance</span></div>
            <div><b>64+</b><span>campañas</span></div>
            <div><b>6+ años</b><span>con la marca</span></div>
          </div>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Inversión</span><h2>Precios de Meta Ads</h2></div>
            <p>Precios en USD. El presupuesto de anuncios lo pagas directo a Meta y no está incluido.</p>
          </div>
          <SvcPrices variant="cards" accent="#FFDCC7" items={[
            { name: "Gestión de Meta Ads", price: "Desde $150", unit: "/mes", note: "Facebook e Instagram", features: ["Configuración del Business Manager y activos", "Campañas de mensajes, leads o ventas", "Audiencias y pruebas de creativos", "Reporte mensual"], featured: true, wa: "Hola, quiero la gestión de Meta Ads" },
            { name: "Creación de anuncios", price: "$120", unit: "pack de 4", note: "Reels, historias o posts", features: ["Guion y diseño", "Edición de video", "Textos del anuncio", "Formatos para Meta"], wa: "Hola, quiero el pack de 4 anuncios" },
            { name: "Plan Crecimiento", price: "$630", unit: "/mes", note: "+ $150 de configuración inicial", features: ["Gestión de Meta Ads", "4 anuncios creados al mes", "SEO local + Google Business", "Medición en Meta, Google y TikTok", "WhatsApp Business + CRM", "Reporte semanal"], wa: "Hola, quiero el plan Crecimiento", cta: "Quiero este plan" },
          ]} />
          <p className="sv-fine">Detalle de planes y paquetes en <Link href="/pricing">precios</Link>.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="ck-section sv-faq-sec">
        <div className="ck-wrap sv-faq-grid">
          <div className="sv-faq-side">
            <span className="ck-eyebrow">Preguntas frecuentes</span>
            <h2>Antes de invertir en Meta Ads.</h2>
            <Link href="/blog/cuanto-invertir-meta-ads" className="sv-link">Lee: ¿cuánto invertir en Meta Ads? →</Link>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, tengo una pregunta sobre Meta Ads")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos</a>
          </div>
          <SvcFaq items={META_FAQ} />
        </div>
      </section>

      <SvcCta
        tone="peach"
        title="Tu próximo anuncio puede abrir un chat."
        text="Cuéntanos qué vendes y cuánto inviertes hoy. Te proponemos la primera campaña y cómo la mediríamos."
        wa="Hola, quiero una propuesta de campaña en Meta Ads"
        button="Quiero mi propuesta"
        related={[
          { href: "/servicios/google-ads", kicker: "¿Te buscan en Google?", title: "Mira Google Ads para captar a quien ya está buscando.", bg: "#D6EBFF" },
          { href: "/servicios/configuracion-api-de-conversiones", kicker: "¿No confías en tus números?", title: "Mira la configuración del píxel y la API de conversiones.", bg: "#E4DEFF" },
        ]}
      />
    </MarketingLayout>
  )
}
