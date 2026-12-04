// /servicios/whatsapp-business — Ángulo: pasar de la app a la API oficial sin perder tu número.
// Visual propio: estado del alta paso a paso y plantillas. Color: menta (chat) + marino.
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { SvcCrumbs, SvcJsonLd, SvcFaq, SvcPrices, SvcCta, type Faq } from "./svc-shared"

export const WA_FAQ: Faq[] = [
  { q: "¿Pierdo mi número o mis chats al pasar a la API?", a: "No tiene por qué. Con la coexistencia de Meta puedes usar el mismo número en la app de WhatsApp Business y en la API a la vez, y conservar el historial. Si prefieres migrar el número completo a la API, también lo hacemos." },
  { q: "¿Necesito una plataforma para usar la API?", a: "Sí. La API oficial se usa a través de un proveedor (BSP) o una plataforma conectada, como Callbell, Kommo o Manychat. Te ayudamos a elegir según el tamaño de tu equipo y lo que necesitas automatizar." },
  { q: "¿Cuánto cuesta enviar mensajes por la API?", a: "Meta cobra por las plantillas que envías según su categoría (marketing, utilidad o autenticación) y el país del cliente. Responder dentro de la ventana de 24 horas después de que el cliente te escribe es más económico. Te explicamos los costos antes de lanzar." },
  { q: "¿Por qué necesito verificar mi negocio en Meta?", a: "La verificación confirma que tu empresa es real. Desbloquea más envíos, tu nombre visible y menos restricciones. Te guiamos con los documentos y la configuración del Business Manager." },
  { q: "Mi cuenta de WhatsApp Business está restringida, ¿pueden ayudar?", a: "Sí. Identificamos qué política o señal de calidad causó la restricción, preparamos la apelación y ajustamos plantillas y prácticas de envío para que no se repita." },
  { q: "¿Cuánto tarda el alta?", a: "Normalmente entre 3 y 10 días hábiles. Lo que más mueve el tiempo es la verificación del negocio en Meta y la aprobación de las plantillas." },
]

const STEPS = [
  { t: "Business Manager en orden", d: "Portafolio comercial, administradores y método de pago.", s: "done" },
  { t: "Verificación del negocio", d: "Documentos de la empresa revisados por Meta.", s: "done" },
  { t: "Cuenta de WhatsApp (WABA)", d: "Creada y vinculada a tu negocio.", s: "done" },
  { t: "Número conectado", d: "Por API o en coexistencia con la app.", s: "now" },
  { t: "Plantillas aprobadas", d: "Bienvenida, seguimiento y recordatorios.", s: "next" },
  { t: "Primer mensaje enviado", d: "Pruebas y lanzamiento con tu equipo.", s: "next" },
]

const COMPARE = [
  ["Personas atendiendo a la vez", "1 o pocos dispositivos", "Todo tu equipo"],
  ["Automatizaciones y bots", "Respuestas básicas", "Flujos, agentes de IA y CRM"],
  ["Mensajes masivos", "Listas de difusión limitadas", "Plantillas aprobadas a escala"],
  ["Conexión con tu CRM y anuncios", "No", "Sí, por API y webhooks"],
  ["Métricas", "Muy básicas", "Entregas, lecturas y respuestas"],
]

const CASES = [
  ["[WABA]", "La cuenta no aparecía al conectarla: el número estaba como app y no como API, y faltaba el método de pago."],
  ["[COEXISTENCIA]", "El alta fallaba porque el registro no enviaba el parámetro de coexistencia que exige Meta."],
  ["[REGISTRO]", "El número no se podía registrar por el etiquetado automático de eventos activado."],
  ["[PAGOS]", "Los mensajes dejaron de salir porque el método de pago se desconectó de la cuenta."],
]

export function WhatsappBusinessPage() {
  return (
    <MarketingLayout
      active="crm-whatsapp"
      whatsapp={{ message: "¿Quieres pasar tu WhatsApp a la API oficial sin perder tu número? Te explico cómo lo haríamos.", replies: ["Quiero la API de WhatsApp", "Mi cuenta está restringida", "Ver precios"] }}
    >
      <SvcJsonLd slug="whatsapp-business" name="Alta de WhatsApp Business API" description="Alta y configuración de la API oficial de WhatsApp Business: verificación del negocio en Meta, cuenta de WhatsApp (WABA), conexión del número o coexistencia con la app, plantillas y elección de plataforma." serviceType="Configuración de la API de WhatsApp Business" faq={WA_FAQ} />

      {/* Hero */}
      <section className="wa-hero">
        <div className="ck-wrap">
          <SvcCrumbs name="WhatsApp Business API" />
          <div className="wa-hero-grid">
            <div>
              <span className="ck-tag">[WHATSAPP] · API OFICIAL · WABA · COEXISTENCIA</span>
              <h1>Pasa tu WhatsApp a la API oficial <span className="wa-hl">sin perder tu número</span>.</h1>
              <p className="sv-lead">Hacemos el alta completa de WhatsApp Business API: verificación en Meta, tu cuenta de WhatsApp, el número (también en coexistencia con la app), las plantillas y la plataforma que mejor le queda a tu equipo.</p>
              <div className="sv-ctas">
                <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero pasar mi WhatsApp a la API oficial")} target="_blank" rel="noopener noreferrer">Quiero la API →</a>
                <a className="ck-btn ck-btn-line" href="#app-vs-api">App vs. API</a>
              </div>
            </div>
            <div className="wa-status" role="img" aria-label="Ejemplo del estado del alta de WhatsApp Business API, con tres pasos completados y el número en proceso">
              <div className="wa-status-h"><b>Estado de tu alta</b><span className="ck-mono">4 / 6</span></div>
              <div className="wa-bar" aria-hidden="true"><i style={{ width: "62%" }} /></div>
              <ol>
                {STEPS.map((s) => (
                  <li key={s.t} className={`is-${s.s}`}><i aria-hidden="true">{s.s === "done" ? "✓" : s.s === "now" ? "•" : ""}</i><div><b>{s.t}</b><span>{s.d}</span></div></li>
                ))}
              </ol>
              <span className="ck-mono wa-label">EJEMPLO ILUSTRATIVO</span>
            </div>
          </div>
        </div>
      </section>

      {/* App vs API */}
      <section id="app-vs-api" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head"><span className="ck-eyebrow">La diferencia</span><h2>La app de WhatsApp Business vs. la API oficial.</h2></div>
          <div className="wa-cmp" role="table" aria-label="Comparación entre la app de WhatsApp Business y la API oficial">
            <div className="wa-cmp-row wa-cmp-h" role="row"><span role="columnheader" /><span role="columnheader">App de WhatsApp Business</span><span role="columnheader">API oficial</span></div>
            {COMPARE.map(([a, b, c]) => (
              <div className="wa-cmp-row" role="row" key={a}><span role="cell">{a}</span><span role="cell">{b}</span><span role="cell" className="wa-yes">{c}</span></div>
            ))}
          </div>
          <p className="sv-fine">¿Te sirve la app todavía? Si eres una sola persona atendiendo, quizá sí. Te lo decimos con honestidad.</p>
        </div>
      </section>

      {/* Plantillas */}
      <section className="ck-section wa-tpl-sec">
        <div className="ck-wrap wa-tpl-grid">
          <div>
            <span className="ck-eyebrow" style={{ color: "rgba(255,248,240,.6)" }}>Plantillas</span>
            <h2>Mensajes que Meta aprueba a la primera.</h2>
            <p>Para escribirle a un cliente fuera de la ventana de 24 horas necesitas plantillas aprobadas. Las redactamos en la categoría correcta, con variables y botones, para que no te las rechacen.</p>
            <div className="wa-cats"><span><b>Marketing</b>ofertas y novedades</span><span><b>Utilidad</b>pedidos, citas y pagos</span><span><b>Autenticación</b>códigos de acceso</span></div>
          </div>
          <div className="wa-tpl" role="img" aria-label="Ejemplo de plantilla de WhatsApp de recordatorio de cita con botones">
            <span className="ck-mono">PLANTILLA · UTILIDAD · EJEMPLO</span>
            <div className="wa-bubble">
              <p>Hola <b>{"{{1}}"}</b>, te recordamos tu cita del <b>{"{{2}}"}</b> a las <b>{"{{3}}"}</b>. ¿Confirmas tu asistencia?</p>
              <div className="wa-btns"><span>Confirmar</span><span>Reprogramar</span></div>
            </div>
            <span className="wa-approved ck-mono">✓ APROBADA</span>
          </div>
        </div>
      </section>

      {/* Plataforma */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">La plataforma</span><h2>La API se usa desde una plataforma. Te ayudamos a elegir.</h2></div>
            <p>Depende de cuántas personas atienden y qué quieres automatizar.</p>
          </div>
          <div className="wa-plat">
            <Link href="/servicios/callbell" style={{ background: "#D3F2E3" }}><span className="ck-mono">EQUIPOS DE ATENCIÓN Y VENTAS</span><b>Callbell</b><em>Un WhatsApp para todo el equipo →</em></Link>
            <Link href="/servicios/kommo" style={{ background: "#D6EBFF" }}><span className="ck-mono">VENTAS CON PIPELINE</span><b>Kommo</b><em>Cada lead en su etapa →</em></Link>
            <Link href="/servicios/manychat" style={{ background: "#FFDCC7" }}><span className="ck-mono">INSTAGRAM Y AUTOMATIZACIÓN</span><b>Manychat</b><em>De comentario a cliente →</em></Link>
          </div>
        </div>
      </section>

      {/* Casos */}
      <section className="ck-section wa-cases-sec">
        <div className="ck-wrap wa-cases-grid">
          <div>
            <span className="ck-eyebrow">Problemas que ya resolvimos</span>
            <h2>Cuando WhatsApp se traba, el negocio deja de vender.</h2>
            <p className="sv-sub">Algunos de los casos reales de clientes que nos escribieron con la API bloqueada.</p>
            <Link href="/projects#consultoria" className="sv-link">Ver todos los casos →</Link>
          </div>
          <div className="wa-cases">
            {CASES.map(([t, d]) => <article key={t}><span className="ck-mono">{t}</span><p>{d}</p></article>)}
          </div>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="ck-section">
        <div className="ck-wrap">
          <div className="sv-head sv-head-split">
            <div><span className="ck-eyebrow">Inversión</span><h2>Precios del alta de WhatsApp</h2></div>
            <p>Pago único en USD. La plataforma y los mensajes que cobra Meta van aparte.</p>
          </div>
          <SvcPrices variant="row" accent="#D3F2E3" items={[
            { name: "Alta WhatsApp Business API", price: "$120", unit: "pago único", note: "Verificación, número y plantillas", features: ["Business Manager y verificación", "Cuenta de WhatsApp (WABA)", "Número por API o coexistencia", "Plantillas listas para enviar"], featured: true, wa: "Hola, quiero el alta de WhatsApp Business API" },
            { name: "Soporte técnico Meta", price: "Desde $90", unit: "pago único", note: "Cuando algo se traba", features: ["Cuentas restringidas", "Errores de conexión o registro", "Métodos de pago y permisos", "Apelaciones"], wa: "Hola, tengo un problema con mi WhatsApp Business API", cta: "Resolver mi caso" },
            { name: "Automatización WhatsApp", price: "Desde $280", unit: "pago único", note: "Después del alta", features: ["Bienvenida y respuestas rápidas", "Seguimiento automático", "Recordatorios", "Conexión con tu CRM"], wa: "Hola, quiero automatizar mi WhatsApp" },
          ]} />
          <p className="sv-fine">Más opciones en <Link href="/pricing">precios</Link>.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="ck-section sv-faq-sec">
        <div className="ck-wrap sv-faq-grid">
          <div className="sv-faq-side">
            <span className="ck-eyebrow">Preguntas frecuentes</span>
            <h2>Sobre la API de WhatsApp Business.</h2>
            <Link href="/blog/whatsapp-business-crm" className="sv-link">Lee: WhatsApp Business y CRM →</Link>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, tengo una pregunta sobre WhatsApp Business API")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos</a>
          </div>
          <SvcFaq items={WA_FAQ} />
        </div>
      </section>

      <SvcCta
        tone="mint"
        title="Tu WhatsApp, listo para crecer."
        text="Dinos cómo atiendes hoy y cuántas personas te ayudan. Te decimos si te conviene la API y con qué plataforma."
        wa="Hola, quiero saber si me conviene la API de WhatsApp Business"
        button="¿Me conviene la API?"
        related={[
          { href: "/automatizacion-con-ia", kicker: "¿Quieres responder 24/7?", title: "Mira los agentes de IA para WhatsApp.", bg: "#E4DEFF" },
          { href: "/publicidad/meta-ads", kicker: "¿Quieres más chats?", title: "Mira Meta Ads con anuncios que abren WhatsApp.", bg: "#FFDCC7" },
        ]}
      />
    </MarketingLayout>
  )
}
