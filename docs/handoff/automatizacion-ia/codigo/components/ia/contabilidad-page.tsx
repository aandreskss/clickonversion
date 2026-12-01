// /automatizacion-con-ia/contabilidad — Ángulo: tu contabilidad al día sin perseguir números.
// Visual propio: conciliación de facturas contra cobros con diferencias marcadas. Color: lavanda.
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { IaCrumbs, IaJsonLd, IaFaqSection, IaCta, IaLimits, WorkerBadge, type Faq } from "./ia-shared"

export const CONT_FAQ: Faq[] = [
  { q: "¿Reemplaza a mi contador?", a: "No. Hace el trabajo operativo de todos los días: cruzar facturas con cobros, detectar diferencias y perseguir pagos vencidos. Tu contador recibe el cierre del mes ordenado y se concentra en impuestos, declaraciones y asesoría." },
  { q: "¿De dónde saca los datos?", a: "De tu facturador, tus estados de cuenta o reportes del banco, y de las hojas de cálculo que ya usas. Lo conectamos a lo que tienes; no cambias de herramienta." },
  { q: "¿Cómo cobra las cuentas vencidas?", a: "Envía recordatorios al cliente por WhatsApp o correo, con el monto y la factura, en el tono que tú definas. Si el cliente responde con una duda o una propuesta de pago, te pasa la conversación." },
  { q: "¿Puede pagar a proveedores o mover dinero?", a: "No. Nunca aprueba pagos ni transferencias. Puede prepararte la lista de lo que hay que pagar, pero la decisión y la ejecución siempre son tuyas." },
  { q: "¿Qué es la «ganancia real» por operación?", a: "Es lo que de verdad te dejó cada venta o servicio: lo que cobraste menos los costos de esa operación. Así sabes qué clientes, productos o servicios te dejan dinero y cuáles no, más allá de cuánto facturaste." },
]

const ROWS = [
  { f: "F-0418", c: "Distribuidora Norte", fac: "$1.200", cob: "$1.200", s: "ok", n: "Conciliada" },
  { f: "F-0419", c: "Clínica Sur", fac: "$860", cob: "$800", s: "warn", n: "Diferencia de $60" },
  { f: "F-0420", c: "Grupo Andes", fac: "$2.450", cob: "—", s: "bad", n: "Vencida hace 12 días" },
  { f: "F-0421", c: "Tienda Centro", fac: "$540", cob: "$540", s: "ok", n: "Conciliada" },
]

const TASKS = [
  { k: "CRUZA", t: "Facturas contra cobros", d: "Compara cada factura emitida contra lo que realmente entró. Te avisa de diferencias el mismo día." },
  { k: "COBRA", t: "Cuentas vencidas", d: "Detecta cobros que llevan más días de lo acordado y lanza recordatorios al cliente por WhatsApp o correo." },
  { k: "CALCULA", t: "La ganancia real", d: "Resta los costos de cada operación y te muestra cuánto dejó de verdad, no solo cuánto facturaste." },
  { k: "CIERRA", t: "El mes", d: "Consolida ingresos, egresos y saldo en un resumen listo para revisar o enviar a tu contador." },
]

export function ContabilidadPage() {
  return (
    <MarketingLayout
      active="ai"
      whatsapp={{ message: "¿Cuánto tiempo pierdes cruzando facturas contra cobros? Te muestro cómo lo haría un trabajador de IA.", replies: ["Quiero este trabajador", "¿Cómo cobra los vencidos?", "¿Qué cuesta?"] }}
    >
      <IaJsonLd path="/automatizacion-con-ia/contabilidad" name="Trabajador de IA para contabilidad y cobranza" description="Un trabajador de IA que concilia facturas contra cobros, recuerda cuentas vencidas por WhatsApp y calcula la ganancia real de cada operación para pymes." serviceType="Automatización de contabilidad y cobranza con IA" faq={CONT_FAQ} />

      {/* Hero */}
      <section className="ct-hero">
        <div className="ck-wrap">
          <IaCrumbs here="Contabilidad y cobranza" />
          <div className="ct-hero-grid">
            <div>
              <span className="ck-tag">[IA] · CONTABILIDAD Y COBRANZA</span>
              <h1>Tu contabilidad al día, <span className="ct-hl">sin perseguir números</span>.</h1>
              <p className="ia-lead">Un trabajador de IA que cruza lo que facturaste contra lo que cobraste, te avisa cuando hay diferencias, recuerda los pagos vencidos y calcula la ganancia real de cada operación.</p>
              <div className="ia-ctas">
                <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero automatizar mi contabilidad y cobranza")} target="_blank" rel="noopener noreferrer">Quiero este trabajador →</a>
                <a className="ck-btn ck-btn-line" href="#que-hace">Qué hace</a>
              </div>
            </div>
            <div className="ct-vis">
              <WorkerBadge area="Contabilidad y cobranza" role="Conciliación · cobros · cierre" initials="CC" color="#E4DEFF" />
              <div className="ct-ledger" role="img" aria-label="Ejemplo de conciliación: facturas cruzadas contra cobros con una diferencia y una cuenta vencida">
                <div className="ct-ledger-h"><b>Conciliación de hoy</b><span className="ck-mono">EJEMPLO · DATOS FICTICIOS</span></div>
                <div className="ct-row ct-row-h ck-mono"><span>FACTURA</span><span>CLIENTE</span><span>FACTURADO</span><span>COBRADO</span></div>
                {ROWS.map((r) => (
                  <div key={r.f} className={`ct-row is-${r.s}`}>
                    <span className="ck-mono">{r.f}</span><span>{r.c}</span><span>{r.fac}</span><span>{r.cob}</span>
                    <em>{r.n}</em>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qué hace */}
      <section id="que-hace" className="ck-section">
        <div className="ck-wrap">
          <div className="ia-head ia-head-split">
            <div><span className="ck-eyebrow">Qué hace este trabajador</span><h2>Cuatro tareas que hoy haces tú (o nadie hace).</h2></div>
            <p>Todos los días, con tus datos reales y sin olvidos.</p>
          </div>
          <div className="ct-tasks">
            {TASKS.map((t, i) => (
              <article key={t.k}><span className="ck-mono">0{i + 1} · {t.k}</span><h3>{t.t}</h3><p>{t.d}</p></article>
            ))}
          </div>
        </div>
      </section>

      {/* Cobranza */}
      <section className="ck-section ct-cobro-sec">
        <div className="ck-wrap ct-cobro-grid">
          <div>
            <span className="ck-eyebrow">Cobranza sin incomodidad</span>
            <h2>El recordatorio sale solo, con el tono que tú elijas.</h2>
            <p className="ia-sub">Cuando un cobro pasa los días acordados, el trabajador le escribe al cliente con el monto y la factura. Si responde con una duda o una propuesta de pago, la conversación pasa a ti.</p>
          </div>
          <div className="ct-wa" role="img" aria-label="Ejemplo de recordatorio de pago por WhatsApp">
            <span className="ck-mono">WHATSAPP · RECORDATORIO · EJEMPLO</span>
            <p className="ct-msg">Hola, te escribimos de Tu Empresa. La factura <b>F-0420</b> por <b>$2.450</b> venció el 18/11. ¿Nos confirmas la fecha de pago? Te dejamos los datos para transferir.</p>
            <p className="ct-msg ct-in">Hola, la pagamos el viernes sin falta.</p>
            <span className="ct-note ck-mono">✓ COMPROMISO REGISTRADO · TE AVISO EL VIERNES</span>
          </div>
        </div>
      </section>

      {/* Ganancia real */}
      <section className="ck-section">
        <div className="ck-wrap ct-profit-grid">
          <div className="ct-profit" role="img" aria-label="Ejemplo del cálculo de ganancia real de una operación">
            <span className="ck-mono">OPERACIÓN #0419 · EJEMPLO</span>
            <div><span>Cobrado</span><b>$800</b></div>
            <div className="ct-minus"><span>Materiales</span><b>− $310</b></div>
            <div className="ct-minus"><span>Envío</span><b>− $45</b></div>
            <div className="ct-minus"><span>Comisión de pago</span><b>− $24</b></div>
            <div className="ct-total"><span>Ganancia real</span><b>$421</b></div>
          </div>
          <div>
            <span className="ck-eyebrow">Ganancia real</span>
            <h2>Facturar mucho no es lo mismo que ganar mucho.</h2>
            <p className="ia-sub">El trabajador resta los costos de cada operación y te muestra qué clientes, productos o servicios te dejan dinero de verdad. Con eso decides qué empujar y qué revisar.</p>
          </div>
        </div>
      </section>

      <section className="ck-section ia-limits-sec">
        <div className="ck-wrap">
          <IaLimits items={["Aprobar pagos o transferencias.", "Cambiar precios o condiciones.", "Enviar documentos a terceros sin tu confirmación."]} />
        </div>
      </section>

      <IaFaqSection title="Sobre automatizar la contabilidad." items={CONT_FAQ} wa="Hola, tengo una pregunta sobre el trabajador de contabilidad" />

      <IaCta
        current="/automatizacion-con-ia/contabilidad"
        tone="lav"
        title="¿Cuánto tiempo pierdes cruzando facturas a mano?"
        text="Cuéntanos qué facturador y qué banco usas. Te decimos cómo quedaría tu conciliación diaria."
        wa="Hola, quiero el trabajador de contabilidad y cobranza"
        button="Hablemos"
      />
    </MarketingLayout>
  )
}
