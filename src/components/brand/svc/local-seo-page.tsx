// /servicios/local-seo — Ángulo: ganar el mapa de tu ciudad (Google Maps y Perfil de Empresa).
// Visual propio: mapa con pines y el «local pack». Color: menta + celeste.
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { SvcCrumbs, SvcJsonLd, SvcFaq, SvcPrices, SvcCta, type Faq } from "./svc-shared"

export const LOCAL_FAQ: Faq[] = [
  { q: "¿Necesito un local físico para aparecer en Google Maps?", a: "No. Si atiendes a domicilio (plomería, limpieza, delivery, técnicos), puedes tener un Perfil de Empresa con área de servicio y ocultar tu dirección. Lo configuramos según las políticas de Google para que no te suspendan el perfil." },
  { q: "¿Qué pesa más para salir primero en el mapa?", a: "Google lo explica con tres factores: relevancia (qué tan bien encaja tu perfil con lo que buscan), distancia (qué tan cerca estás de quien busca) y prominencia (qué tan conocido eres: reseñas, menciones y tu web). Trabajamos los dos que puedes controlar: relevancia y prominencia." },
  { q: "¿Pueden conseguirme reseñas?", a: "No compramos ni inventamos reseñas: va contra las políticas de Google y puede tumbar tu perfil. Lo que hacemos es montarte un sistema para pedirlas a clientes reales en el momento justo, con enlace directo, código QR y mensaje por WhatsApp." },
  { q: "Mi perfil está suspendido o lo maneja otra persona, ¿lo pueden recuperar?", a: "En muchos casos sí. Revisamos quién es propietario del perfil, solicitamos acceso o la verificación y corregimos lo que provocó la suspensión antes de pedir la reactivación." },
  { q: "Tengo varias sucursales, ¿cómo se trabaja?", a: "Cada sucursal necesita su propio perfil, verificado y con datos únicos, y su propia página en tu web. Lo cotizamos por ubicación." },
  { q: "¿En cuánto tiempo se ven cambios en el mapa?", a: "Un perfil bien optimizado suele moverse en pocas semanas, sobre todo en búsquedas cercanas a tu ubicación. Las reseñas y la autoridad local hacen el resto con el tiempo." },
]

const PINS = [
  { n: "Tu negocio", s: "4,9 ★ · Abierto ahora", you: true, x: "54%", y: "42%" },
  { n: "Competidor A", s: "4,2 ★", x: "28%", y: "64%" },
  { n: "Competidor B", s: "3,8 ★", x: "76%", y: "70%" },
]

const FACTORS = [
  { k: "RELEVANCIA", t: "¿Encajas con lo que buscan?", d: "Categorías correctas, servicios, productos y descripción con las palabras de tus clientes.", you: true },
  { k: "DISTANCIA", t: "¿Qué tan cerca estás?", d: "Depende de dónde está quien busca. No se puede «optimizar», pero sí definir bien tu área de servicio.", you: false },
  { k: "PROMINENCIA", t: "¿Qué tan conocido eres?", d: "Reseñas, respuestas, menciones en otros sitios, tu web y tu actividad en el perfil.", you: true },
]

const GBP = [
  "Categoría principal y secundarias correctas",
  "Nombre real del negocio, sin palabras de relleno",
  "Horarios, días festivos y atributos",
  "Servicios y productos con precios",
  "Fotos reales del local, el equipo y el trabajo",
  "Publicaciones con ofertas y novedades",
  "Botón de WhatsApp, llamada y reservas",
  "Respuestas a todas las reseñas",
]

interface SvcPageOverrides { canonical?: string; active?: string; parent?: { href: string; label: string } }

export function LocalSeoPage({ canonical, active = "services", parent }: SvcPageOverrides = {}) {
  const jsonLdParent = parent ? { name: parent.label, href: parent.href } : undefined
  return (
    <MarketingLayout
      active={active}
      whatsapp={{ message: "¿Te buscan en Google Maps y aparece la competencia? Te digo cómo está tu perfil de empresa.", replies: ["Revisen mi perfil de Google", "Tengo varias sucursales", "Ver precios"] }}
    >
      <SvcJsonLd slug="local-seo" name="SEO local y Google Maps" description="Posicionamiento local en Google Maps: optimización del Perfil de Empresa de Google, consistencia de datos en directorios, sistema de reseñas y contenido local para negocios con local o área de servicio." serviceType="SEO local y optimización de Google Business Profile" faq={LOCAL_FAQ} canonical={canonical} parent={jsonLdParent} />

      {/* Hero */}
      <section className="ls-hero">
        <div className="ck-wrap">
          <SvcCrumbs name="SEO local" parent={parent} />
          <div className="ls-hero-grid">
            <div>
              <span className="ck-tag">[SEO LOCAL] · GOOGLE MAPS · PERFIL DE EMPRESA</span>
              <h1>Cuando busquen «<span className="ls-q">cerca de mí</span>», que salgas tú.</h1>
              <p className="sv-lead">Optimizamos tu Perfil de Empresa en Google, ordenamos tus datos en internet y te montamos un sistema de reseñas reales para que ganes el mapa de tu ciudad.</p>
              <div className="sv-ctas">
                <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero que revisen mi perfil de Google Maps")} target="_blank" rel="noopener noreferrer">Revisa mi perfil →</a>
                <a className="ck-btn ck-btn-line" href="#factores">Cómo funciona el mapa</a>
              </div>
            </div>
            <div className="ls-map" role="img" aria-label="Ejemplo de mapa de Google con tu negocio en primera posición frente a dos competidores">
              <div className="ls-map-search"><span aria-hidden="true">⌕</span> panadería cerca de mí</div>
              <div className="ls-map-canvas" aria-hidden="true">
                <i className="ls-road r1" /><i className="ls-road r2" /><i className="ls-road r3" /><i className="ls-park" />
                {PINS.map((p) => (
                  <span key={p.n} className={`ls-pin${p.you ? " is-you" : ""}`} style={{ left: p.x, top: p.y }}><i /></span>
                ))}
              </div>
              <ul className="ls-pack">
                {PINS.map((p, i) => (
                  <li key={p.n} className={p.you ? "is-you" : ""}><span className="ck-mono">{String.fromCharCode(65 + i)}</span><div><b>{p.n}</b><small>{p.s}</small></div>{p.you && <em className="ck-mono">CÓMO LLEGAR</em>}</li>
                ))}
              </ul>
              <span className="ck-mono ls-label">EJEMPLO ILUSTRATIVO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Factores */}
      <section id="factores" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head"><span className="ck-eyebrow">Cómo decide Google</span><h2>Tres factores ordenan el mapa. Trabajamos los dos que sí controlas.</h2></div>
          <div className="ls-factors">
            {FACTORS.map((f) => (
              <article key={f.k} className={f.you ? "is-on" : "is-off"}>
                <span className="ck-mono">{f.k}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
                <em className="ck-mono">{f.you ? "LO TRABAJAMOS" : "NO SE CONTROLA"}</em>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Perfil */}
      <section className="ck-section ls-gbp-sec">
        <div className="ck-wrap ls-gbp-grid">
          <div className="ls-phone" role="img" aria-label="Ejemplo de Perfil de Empresa de Google en el celular, completo y con botones de contacto">
            <div className="ls-phone-cover" aria-hidden="true" />
            <div className="ls-phone-body">
              <b>Panadería Tu Marca</b>
              <span className="ls-stars">4,9 ★★★★★ <small>· Panadería</small></span>
              <span className="ls-open">Abierto · cierra a las 8 p. m.</span>
              <div className="ls-actions"><span>Cómo llegar</span><span>Llamar</span><span>WhatsApp</span></div>
              <div className="ls-photos" aria-hidden="true"><i /><i /><i /></div>
              <p className="ls-rev">«Excelente atención y el pan siempre fresco.»<br /><small>Respuesta del propietario: ¡Gracias por visitarnos!</small></p>
            </div>
          </div>
          <div>
            <span className="ck-eyebrow">Tu Perfil de Empresa</span>
            <h2>Un perfil completo vende antes de que te visiten.</h2>
            <p className="sv-sub">Es lo primero que ven en Google y en Maps. Lo dejamos completo, verificado y activo:</p>
            <ul className="ls-gbp-list">{GBP.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* NAP + reseñas */}
      <section className="ck-section">
        <div className="ck-wrap ls-two">
          <article className="ls-nap">
            <span className="ck-eyebrow">Consistencia de datos</span>
            <h2>Mismo nombre, dirección y teléfono en todas partes.</h2>
            <p>Si tu teléfono es uno en Google, otro en Instagram y otro en un directorio, Google duda. Ordenamos tus datos en los directorios y redes donde apareces.</p>
            <div className="ls-nap-rows" aria-hidden="true">
              <span><b>Google</b><i>Panadería Tu Marca · Av. Bolívar 12 · 0241-555-0000</i><em>✓</em></span>
              <span><b>Instagram</b><i>Panadería Tu Marca · Av. Bolívar 12 · 0241-555-0000</i><em>✓</em></span>
              <span><b>Directorio</b><i>Panadería Tu Marca · Av. Bolívar 12 · 0241-555-0000</i><em>✓</em></span>
            </div>
          </article>
          <article className="ls-reviews">
            <span className="ck-eyebrow">Sistema de reseñas</span>
            <h2>Reseñas reales, pedidas en el momento justo.</h2>
            <ol>
              <li><b>Después de la compra</b>, un mensaje por WhatsApp con el enlace directo para dejar la reseña.</li>
              <li><b>En el local</b>, un código QR en la caja o en el empaque.</li>
              <li><b>Siempre</b>, una respuesta a cada reseña, buena o mala.</li>
            </ol>
            <span className="ck-hand ls-rev-note">nada de reseñas compradas</span>
          </article>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Inversión</span><h2>Precios de SEO local</h2></div>
            <p>Precios en USD. Si tienes una sola ubicación, empiezas con el pago único.</p>
          </div>
          <SvcPrices variant="split" accent="#D3F2E3" items={[
            { name: "SEO local", price: "$180", unit: "pago único", note: "1 ubicación", features: ["Optimización completa del Perfil de Empresa", "Categorías, servicios y fotos", "Datos consistentes en directorios", "Sistema de reseñas con QR y WhatsApp"], featured: true, wa: "Hola, quiero el servicio de SEO local de $180" },
            { name: "Multi-ubicación", price: "A cotizar", note: "2 o más sucursales", features: ["Un perfil verificado por sucursal", "Página local en tu web por ubicación", "Seguimiento de posiciones en el mapa", "Reporte por sucursal"], wa: "Hola, tengo varias sucursales y quiero cotizar SEO local", cta: "Cotizar" },
          ]} />
          <p className="sv-fine">¿Quieres mantenerlo activo cada mes? Súmalo al plan de <Link href="/servicios/seo">SEO mensual</Link> o a un paquete en <Link href="/pricing">precios</Link>.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="ck-section sv-faq-sec">
        <div className="ck-wrap sv-faq-grid">
          <div className="sv-faq-side">
            <span className="ck-eyebrow">Preguntas frecuentes</span>
            <h2>Sobre Google Maps y tu perfil.</h2>
            <Link href="/blog/seo-local-google-maps-ia" className="sv-link">Lee la guía de SEO local en Google Maps →</Link>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, tengo una pregunta sobre SEO local")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos</a>
          </div>
          <SvcFaq items={LOCAL_FAQ} />
        </div>
      </section>

      <SvcCta
        tone="mint"
        title="¿Cómo te ve hoy Google Maps?"
        text="Mándanos el nombre de tu negocio y tu ciudad. Te decimos qué le falta a tu perfil para competir."
        wa="Hola, quiero saber cómo está mi negocio en Google Maps"
        button="Revisa mi negocio"
        related={[
          { href: "/servicios/seo", kicker: "¿Vendes a todo el país?", title: "Mira SEO para posicionar tu web en Google.", bg: "#D6EBFF" },
          { href: "/servicios/whatsapp-business", kicker: "¿Te escriben por WhatsApp?", title: "Mira WhatsApp Business API para atender mejor.", bg: "#FFDCC7" },
        ]}
      />
    </MarketingLayout>
  )
}
