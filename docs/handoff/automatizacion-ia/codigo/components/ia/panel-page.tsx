// /automatizacion-con-ia/panel-de-operaciones — Ángulo: mira cuánto ganas de verdad en cada operación.
// Visual propio: tablero oscuro con KPIs de ejemplo + Informe CEO de las 7:00 por WhatsApp + conexiones. Color: marino.
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { IaCrumbs, IaJsonLd, IaFaqSection, IaCta, type Faq } from "./ia-shared"

export const PANEL_FAQ: Faq[] = [
  { q: "¿Qué es el panel de operaciones?", a: "Un solo lugar donde ves pedidos, facturas, cobros, costos y la ganancia real de cada operación, junto con todo lo que hizo cada trabajador de IA. Se alimenta de las herramientas que ya usas." },
  { q: "¿Necesito tener trabajadores de IA para usarlo?", a: "No necesariamente. El panel puede conectarse solo a tu facturador y tus hojas de cálculo. Con trabajadores de IA, además muestra qué hizo cada uno y cuándo." },
  { q: "¿Qué es el Informe CEO?", a: "Un resumen que te llega cada mañana a las 7:00 por WhatsApp: pedidos activos, lo que se entregó ayer, lo facturado, lo cobrado, los cobros vencidos y qué hizo cada trabajador. Lo lees en un minuto antes de empezar el día." },
  { q: "¿Con qué herramientas se conecta?", a: "Facturador, Google Sheets, WhatsApp Business, CRM, correo y Drive. Si usas otra herramienta, la revisamos en el diagnóstico." },
  { q: "¿Quién puede verlo?", a: "Tú decides. Puedes darle acceso solo a ti, a tu socio o a cada responsable de área con lo que le corresponde." },
]

const KPIS = [
  { k: "PEDIDOS ACTIVOS", v: "24", d: "3 atrasados" },
  { k: "FACTURADO · MES", v: "$18.420", d: "↑ vs. mes anterior" },
  { k: "COBRADO · MES", v: "$14.960", d: "81 % de lo facturado" },
  { k: "GANANCIA REAL", v: "$5.310", d: "29 % de margen" },
]

const OPS = [
  { c: "Distribuidora Norte", f: "$1.200", g: "$410", m: 34 },
  { c: "Clínica Sur", f: "$800", g: "$421", m: 53 },
  { c: "Grupo Andes", f: "$2.450", g: "$190", m: 8 },
]

const ITEMS = [
  { k: "01", t: "Pedidos y servicios", d: "Qué está activo, qué se entregó y qué está atrasado." },
  { k: "02", t: "Facturas emitidas", d: "Cada factura cruzada contra su cobro." },
  { k: "03", t: "Cobros y cuentas vencidas", d: "Quién te debe, cuánto y desde cuándo." },
  { k: "04", t: "Ganancia real por operación", d: "Lo que de verdad te dejó cada venta, después de costos." },
]

const CEO = [
  ["Pedidos activos", "24"],
  ["Entregados ayer", "7"],
  ["Facturado ayer", "$1.860"],
  ["Cobrado ayer", "$2.140"],
  ["Cobros vencidos", "3 · $3.120"],
]

const CONNECT = ["Facturador", "Google Sheets", "WhatsApp Business", "CRM", "Correo", "Drive"]

export function PanelPage() {
  return (
    <MarketingLayout
      active="ai"
      whatsapp={{ message: "¿Sabes cuánto ganaste de verdad el mes pasado, después de costos? Te muestro el panel con un ejemplo.", replies: ["Pedir demo", "¿Con qué se conecta?", "¿Qué es el Informe CEO?"] }}
    >
      <IaJsonLd path="/automatizacion-con-ia/panel-de-operaciones" name="Panel de operaciones y ganancia real" description="Pedidos, facturas, cobros y costos en un solo panel conectado a tu facturador, con la ganancia real por operación y el Informe CEO cada mañana por WhatsApp." serviceType="Panel de operaciones empresarial" faq={PANEL_FAQ} />

      {/* Hero */}
      <section className="pn-hero">
        <div className="ck-wrap">
          <IaCrumbs here="Panel de operaciones" dark />
          <div className="pn-hero-top">
            <span className="ck-tag pil-tag">[PANEL] · OPERACIONES Y GANANCIA REAL</span>
            <h1>Mira cuánto ganas <span className="pn-hl">de verdad</span> en cada operación.</h1>
            <p className="pn-lead">Pedidos, facturas, cobros y costos en un solo panel, conectado a tu facturador. Y cada mañana, el Informe CEO en tu WhatsApp.</p>
            <div className="ia-ctas">
              <a className="ck-btn ck-btn-primary on-dark" href={waLink("Hola, quiero una demo del panel de operaciones")} target="_blank" rel="noopener noreferrer">Pedir demo →</a>
              <a className="ck-btn pil-ghost" href="#informe-ceo">Ver el Informe CEO ↓</a>
            </div>
          </div>
          <div className="pn-dash" role="img" aria-label="Ejemplo de panel de operaciones con datos ficticios: pedidos activos, facturado, cobrado, ganancia real y margen por cliente">
            <div className="pn-dash-h"><span className="pn-dots" aria-hidden="true"><i /><i /><i /></span><b>Panel de operaciones · Noviembre</b><span className="ck-mono">DATOS FICTICIOS</span></div>
            <div className="pn-kpis">
              {KPIS.map((k) => <div key={k.k}><span className="ck-mono">{k.k}</span><b>{k.v}</b><small>{k.d}</small></div>)}
            </div>
            <div className="pn-ops">
              <div className="pn-ops-row pn-ops-h ck-mono"><span>CLIENTE</span><span>FACTURADO</span><span>GANANCIA REAL</span><span>MARGEN</span></div>
              {OPS.map((o) => (
                <div key={o.c} className="pn-ops-row">
                  <span>{o.c}</span><span>{o.f}</span><span>{o.g}</span>
                  <span className="pn-m"><i style={{ width: `${o.m}%` }} className={o.m < 15 ? "is-low" : undefined} /><b>{o.m} %</b></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Qué ves */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="ia-head ia-head-split">
            <div><span className="ck-eyebrow">Qué ves en el panel</span><h2>Cuatro preguntas que hoy respondes con cinco archivos distintos.</h2></div>
            <p>Se actualiza solo, desde las herramientas que ya usas.</p>
          </div>
          <div className="pn-items">
            {ITEMS.map((x) => <article key={x.k}><span className="ck-mono">{x.k}</span><h3>{x.t}</h3><p>{x.d}</p></article>)}
          </div>
        </div>
      </section>

      {/* Informe CEO */}
      <section id="informe-ceo" className="ck-section pn-ceo-sec">
        <div className="ck-wrap pn-ceo-grid">
          <div>
            <span className="ck-eyebrow">Informe CEO</span>
            <h2>Cada mañana a las 7:00, en tu WhatsApp.</h2>
            <p className="ia-sub">Antes de empezar el día ya sabes cómo va la empresa: qué entró, qué salió, quién debe y qué hizo cada trabajador de IA. Sin abrir el computador.</p>
          </div>
          <div className="pn-ceo" role="img" aria-label="Ejemplo del Informe CEO recibido por WhatsApp a las 7:00 con datos ficticios">
            <div className="pn-ceo-h"><span className="ck-mono">WHATSAPP · 7:00 A. M.</span><span className="ck-mono">EJEMPLO</span></div>
            <b className="pn-ceo-t">Buenos días. Así va tu empresa hoy:</b>
            <ul>{CEO.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>
            <div className="pn-ceo-w">
              <span className="ck-mono">LO QUE HIZO TU EQUIPO DIGITAL</span>
              <p>Contabilidad: 12 facturas conciliadas, 3 recordatorios enviados.</p>
              <p>Operaciones: 19 avisos a clientes, 1 alerta de atraso.</p>
              <p>Atención: 41 conversaciones, 2 pasadas a tu equipo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conexiones */}
      <section className="ck-section">
        <div className="ck-wrap pn-conn-grid">
          <div>
            <span className="ck-eyebrow">Conexiones</span>
            <h2>Se conecta a lo que ya usas.</h2>
            <p className="ia-sub">No tienes que cambiar de facturador ni de hoja de cálculo. El panel lee de ahí.</p>
          </div>
          <ul className="pn-conn">
            {CONNECT.map((c) => <li key={c}><i aria-hidden="true" />{c}</li>)}
          </ul>
        </div>
      </section>

      <IaFaqSection title="Sobre el panel de operaciones." items={PANEL_FAQ} wa="Hola, tengo una pregunta sobre el panel de operaciones" />

      <IaCta
        current="/automatizacion-con-ia/panel-de-operaciones"
        tone="navy"
        title="¿Quieres ver el panel funcionando con tus datos?"
        text="Te mostramos una demo y te decimos qué conectaríamos en tu caso."
        wa="Hola, quiero una demo del panel de operaciones"
        button="Pedir demo"
      />
    </MarketingLayout>
  )
}
