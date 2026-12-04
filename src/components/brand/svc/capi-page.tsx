// /servicios/configuracion-api-de-conversiones — Ángulo: tus números no cuadran; arreglamos la medición.
// Visual propio: dos carriles (navegador y servidor) que se juntan con un event_id. Color: marino + lavanda + durazno.
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { SvcCrumbs, SvcJsonLd, SvcFaq, SvcPrices, SvcCta, type Faq } from "./svc-shared"

export const CAPI_FAQ: Faq[] = [
  { q: "¿No basta con el píxel?", a: "Ya no. Los bloqueadores de anuncios, Safari y los permisos de iPhone frenan muchos eventos del navegador. La API de conversiones los envía desde tu servidor, así Meta ve ventas que el píxel pierde." },
  { q: "¿Se me van a contar las conversiones dos veces?", a: "No. Enviamos el mismo event_id desde el navegador y desde el servidor para que Meta los deduplique, y lo verificamos en el Administrador de eventos antes de entregarte." },
  { q: "¿Funciona con Shopify, WooCommerce, Tiendanube o una web a medida?", a: "Sí. Usamos la integración nativa de la plataforma cuando existe y una configuración desde el servidor cuando no." },
  { q: "¿Pueden medir ventas que se cierran por WhatsApp?", a: "Sí, en el plan Avanzado: enviamos el evento cuando la venta se marca en tu CRM o en tu herramienta de WhatsApp, como Callbell, Kommo o SyncLead." },
  { q: "¿Qué es la calidad de coincidencia de eventos?", a: "Es la nota que Meta le da a cada evento según cuántos datos trae para reconocer a la persona (correo, teléfono, identificadores del navegador). Mientras más alta, mejor optimizan tus campañas. La revisamos y la mejoramos." },
  { q: "¿Cuánto tarda la configuración?", a: "El plan Meta suele quedar listo en 2 a 3 días hábiles y el Multicanal en una semana, siempre que tengamos los accesos." },
]

const LOST = [
  { t: "Bloqueadores de anuncios", d: "Impiden que el píxel cargue en el navegador." },
  { t: "Safari e iPhone", d: "Limitan las cookies y piden permiso para el rastreo." },
  { t: "Ventas por WhatsApp", d: "Se cierran en el chat y el píxel nunca se entera." },
  { t: "Eventos duplicados", d: "Un mismo lead contado dos veces infla tus resultados." },
]

const EVENTS = ["Lead", "Contact", "Schedule", "CompleteRegistration", "AddToCart", "InitiateCheckout", "Purchase"]

const PLATFORMS = [
  { k: "META", items: ["Píxel de Meta", "API de conversiones", "Deduplicación con event_id", "Calidad de coincidencia"] },
  { k: "GOOGLE", items: ["Conversiones de Google Ads", "Conversiones mejoradas", "GA4 y Tag Manager", "Consent Mode"] },
  { k: "TIKTOK", items: ["Píxel de TikTok", "Events API", "Eventos de compra y lead", "Verificación de eventos"] },
]

interface SvcPageOverrides { canonical?: string; active?: string; parent?: { href: string; label: string } }

export function CapiPage({ canonical, active = "services", parent }: SvcPageOverrides = {}) {
  const jsonLdParent = parent ? { name: parent.label, href: parent.href } : undefined
  return (
    <MarketingLayout
      active={active}
      whatsapp={{ message: "¿Tus campañas dicen una cosa y tus ventas otra? Te digo qué revisaría en tu píxel.", replies: ["Revisen mi píxel", "Vendo por WhatsApp", "Ver precios"] }}
    >
      <SvcJsonLd slug="configuracion-api-de-conversiones" name="Configuración de la API de conversiones y medición" description="Configuración del píxel de Meta y la API de conversiones con deduplicación, conversiones de Google Ads y GA4, y píxel de TikTok con Events API, verificados antes de la entrega." serviceType="Configuración de medición publicitaria y API de conversiones" faq={CAPI_FAQ} canonical={canonical} parent={jsonLdParent} />

      {/* Hero */}
      <section className="capi-hero">
        <div className="ck-wrap">
          <SvcCrumbs name="API de conversiones" dark parent={parent} />
          <div className="capi-hero-grid">
            <div>
              <span className="ck-tag capi-tag">[TRACKING] · PÍXEL · API DE CONVERSIONES</span>
              <h1>¿Tu píxel ve todas tus ventas? <span className="capi-hl">Casi seguro que no.</span></h1>
              <p className="capi-lead">Configuramos el píxel y la API de conversiones de Meta, las conversiones de Google Ads y GA4, y el píxel de TikTok, con deduplicación y verificación. Para que tus campañas aprendan de ventas reales, no de suposiciones.</p>
              <div className="sv-ctas">
                <a className="ck-btn ck-btn-primary on-dark" href={waLink("Hola, quiero que revisen mi píxel y la API de conversiones")} target="_blank" rel="noopener noreferrer">Revisa mi medición →</a>
                <a className="ck-btn capi-ghost" href="#planes">Ver planes</a>
              </div>
            </div>
            <div className="capi-lanes" role="img" aria-label="Diagrama: el evento sale del navegador y del servidor con el mismo event_id y Meta lo cuenta una sola vez">
              <div className="capi-lane l1"><span className="ck-mono">NAVEGADOR · PÍXEL</span><b>Purchase</b><code>event_id: ord_1042</code></div>
              <div className="capi-lane l2"><span className="ck-mono">SERVIDOR · API</span><b>Purchase</b><code>event_id: ord_1042</code></div>
              <svg className="capi-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C 55 22, 45 50, 100 50" /><path d="M0 78 C 55 78, 45 50, 100 50" /></svg>
              <div className="capi-meta"><span className="ck-mono">META RECIBE</span><b>1 compra</b><small>deduplicada ✓</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* Lo que se pierde */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">El problema</span><h2>Dónde se pierden tus conversiones.</h2></div>
            <p>Si la plataforma no ve la venta, no puede optimizar para encontrar más compradores como ese.</p>
          </div>
          <div className="capi-lost">
            {LOST.map((l, i) => (
              <article key={l.t}><span className="ck-mono">0{i + 1}</span><h3>{l.t}</h3><p>{l.d}</p></article>
            ))}
          </div>
        </div>
      </section>

      {/* Mapa de eventos */}
      <section className="ck-section capi-ev-sec">
        <div className="ck-wrap capi-ev-grid">
          <div>
            <span className="ck-eyebrow">Mapa de eventos</span>
            <h2>Primero definimos qué es una conversión en tu negocio.</h2>
            <p className="sv-sub">Una clínica mide citas; una tienda, compras; un servicio, leads y contactos por WhatsApp. Elegimos los eventos estándar correctos y qué datos viajan con cada uno.</p>
            <div className="capi-events">{EVENTS.map((e) => <span key={e} className="ck-mono">{e}</span>)}</div>
          </div>
          <pre className="capi-code" aria-label="Ejemplo de evento enviado a la API de conversiones"><code>{`{
  "event_name": "Purchase",
  "event_id": "ord_1042",
  "action_source": "website",
  "user_data": {
    "em": "‹correo con hash›",
    "ph": "‹teléfono con hash›",
    "fbp": "fb.1.…", "fbc": "fb.1.…"
  },
  "custom_data": {
    "currency": "USD",
    "value": 48.00
  }
}`}</code></pre>
        </div>
      </section>

      {/* Plataformas */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head"><span className="ck-eyebrow">Plataformas</span><h2>Meta, Google y TikTok hablando el mismo idioma.</h2></div>
          <div className="capi-plat">
            {PLATFORMS.map((p) => (
              <article key={p.k}><span className="ck-mono">{p.k}</span><ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul></article>
            ))}
          </div>
          <div className="capi-verify">
            <b>Antes de entregarte, verificamos:</b>
            <span>eventos de prueba en el Administrador de eventos</span><span>deduplicación</span><span>calidad de coincidencia</span><span>Tag Assistant</span><span>informe escrito</span>
          </div>
        </div>
      </section>

      {/* Planes */}
      <section id="planes" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Inversión</span><h2>Planes de configuración</h2></div>
            <p>Pago único en USD. Incluido en el paquete Arranque de <Link href="/pricing">precios</Link>.</p>
          </div>
          <SvcPrices variant="cards" accent="#E4DEFF" items={[
            { name: "Meta", price: "$150", unit: "pago único", note: "Un sitio web o tienda", features: ["Píxel de Meta + API de conversiones", "Hasta 4 eventos estándar", "Deduplicación", "Prueba y verificación"], wa: "Hola, quiero el plan Meta de API de conversiones" },
            { name: "Multicanal", price: "$290", unit: "pago único", note: "Meta, Google y TikTok", features: ["Todo lo del plan Meta", "Conversiones de Google Ads + GA4", "Conversiones mejoradas", "Píxel de TikTok + Events API", "Hasta 8 eventos"], featured: true, wa: "Hola, quiero el plan Multicanal de medición" },
            { name: "Avanzado", price: "Desde $490", note: "CRM, WhatsApp y ventas offline", features: ["Conversiones desde tu CRM o WhatsApp", "Conversiones offline", "Etiquetado desde el servidor", "Integración con Callbell, Kommo o SyncLead"], wa: "Hola, quiero el plan Avanzado de medición", cta: "Cotizar" },
          ]} />
        </div>
      </section>

      {/* FAQ */}
      <section className="ck-section sv-faq-sec">
        <div className="ck-wrap sv-faq-grid">
          <div className="sv-faq-side">
            <span className="ck-eyebrow">Preguntas frecuentes</span>
            <h2>Sobre píxeles, eventos y la API.</h2>
            <Link href="/blog/api-de-conversiones-meta" className="sv-link">Guía: qué es la API de conversiones de Meta (CAPI) y cómo configurarla →</Link>
            <Link href="/blog/pixel-de-tiktok" className="sv-link">Lee: cómo instalar el píxel de TikTok →</Link>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, tengo una pregunta sobre la API de conversiones")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos</a>
          </div>
          <SvcFaq items={CAPI_FAQ} />
        </div>
      </section>

      <SvcCta
        tone="lav"
        title="Que tus campañas aprendan de ventas reales."
        text="Mándanos tu web y en qué plataformas pautas. Te decimos qué eventos están llegando y cuáles no."
        wa="Hola, quiero saber qué eventos de mi web están llegando a Meta"
        button="Revisa mis eventos"
        related={[
          { href: "/publicidad/meta-ads", kicker: "¿Ya mides bien?", title: "Mira Meta Ads para aprovechar esa señal.", bg: "#FFDCC7" },
          { href: "/publicidad/google-ads", kicker: "¿Pautas en Google?", title: "Mira Google Ads con conversiones bien medidas.", bg: "#D6EBFF" },
        ]}
      />
    </MarketingLayout>
  )
}
