// /automatizacion-con-ia/marketing — Ángulo: marketing que no para cuando tu equipo está ocupado.
// Visual propio: calendario semanal de publicaciones con estado de revisión + reporte de leads. Color: cielo.
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { IaCrumbs, IaJsonLd, IaFaqSection, IaCta, IaLimits, WorkerBadge, type Faq } from "./ia-shared"

export const MKT_FAQ: Faq[] = [
  { q: "¿Publica solo en mis redes?", a: "No. Prepara el calendario y redacta las piezas, pero nada se publica sin que tú (o alguien de tu equipo) lo revise y apruebe. Puedes pedir cambios antes de aprobar." },
  { q: "¿Cómo sabe de qué hablar y en qué tono?", a: "Partimos de tu marca: qué vendes, a quién, cómo hablas y qué temas quieres cubrir. Con eso armamos una guía que el trabajador sigue en cada pieza. Si cambias de estrategia, la ajustamos contigo." },
  { q: "¿Hace también las imágenes y los videos?", a: "Redacta textos, guiones e ideas de diseño. Las piezas visuales pueden prepararse con herramientas de diseño o con tu equipo; lo vemos en el diagnóstico según lo que ya usas." },
  { q: "¿Qué reporta?", a: "Cuántos leads llegaron, por qué canal y cuánto costó cada uno cuando hay campañas pagadas. Los datos salen de tus cuentas de anuncios y de tus herramientas, no de estimaciones." },
  { q: "¿Puede manejar mis campañas de anuncios?", a: "Puede proponerte ajustes (pausar un anuncio que no rinde, mover presupuesto hacia el que sí), pero no compromete presupuesto ni cambia campañas sin tu aprobación. Si quieres que un equipo gestione tus anuncios, eso es nuestro servicio de publicidad." },
]

const WEEK = [
  { d: "LUN", p: "Carrusel: 5 errores al elegir proveedor", s: "ok", l: "Aprobado" },
  { d: "MAR", p: "Reel: así preparamos un pedido", s: "rev", l: "Para revisar" },
  { d: "MIÉ", p: "Historia: pregunta de la semana", s: "ok", l: "Aprobado" },
  { d: "JUE", p: "Post: caso de cliente (anónimo)", s: "rev", l: "Para revisar" },
  { d: "VIE", p: "Correo: novedades del mes", s: "draft", l: "Borrador" },
]

const FLOW = [
  { k: "PLANEA", t: "Arma el calendario", d: "Temas y formatos de la semana o el mes, alineados con lo que vendes y las fechas importantes." },
  { k: "REDACTA", t: "Escribe las piezas", d: "Textos, guiones y correos en tu tono. Te los deja listos para revisar." },
  { k: "TÚ APRUEBAS", t: "Revisas antes de publicar", d: "Apruebas, pides cambios o descartas. Nada sale sin tu visto bueno." },
  { k: "REPORTA", t: "Leads y costo por lead", d: "Qué trajo clientes, por qué canal y cuánto costó cada uno." },
  { k: "PROPONE", t: "Ajustes de campaña", d: "Qué conviene pausar, repetir o mover de presupuesto. Tú decides." },
]

export function MarketingIaPage() {
  return (
    <MarketingLayout
      active="ai"
      whatsapp={{ message: "¿Cuántas semanas lleva tu marca sin publicar porque nadie tuvo tiempo? Te muestro cómo lo resolvería un trabajador de IA.", replies: ["Quiero este trabajador", "¿Publica solo?", "¿Qué cuesta?"] }}
    >
      <IaJsonLd path="/automatizacion-con-ia/marketing" name="Trabajador de IA para marketing" description="Un trabajador de IA que arma el calendario de publicaciones, redacta piezas para tu revisión, reporta leads y costo por lead y propone ajustes de campaña." serviceType="Automatización de marketing con IA" faq={MKT_FAQ} />

      {/* Hero */}
      <section className="mt-hero">
        <div className="ck-wrap">
          <IaCrumbs here="Marketing" />
          <div className="mt-hero-top">
            <span className="ck-tag">[IA] · MARKETING</span>
            <h1>Marketing que no para cuando <span className="mt-hl">tu equipo está ocupado</span>.</h1>
            <p className="ia-lead">Un trabajador de IA que arma el calendario, redacta las piezas para que tú las revises, reporta cuántos leads llegaron y cuánto costó cada uno, y te propone qué ajustar.</p>
            <div className="ia-ctas">
              <a className="ck-btn ck-btn-primary" href={waLink("Hola, quiero un trabajador de IA para marketing")} target="_blank" rel="noopener noreferrer">Quiero este trabajador →</a>
              <a className="ck-btn ck-btn-line" href="#que-hace">Qué hace</a>
            </div>
          </div>
          <div className="mt-cal" role="img" aria-label="Ejemplo de calendario semanal de publicaciones con piezas aprobadas, para revisar y en borrador">
            <div className="mt-cal-h"><b>Semana 48 · calendario de contenido</b><span className="ck-mono">EJEMPLO</span></div>
            <div className="mt-week">
              {WEEK.map((w) => (
                <div key={w.d} className={`mt-day is-${w.s}`}>
                  <span className="ck-mono">{w.d}</span>
                  <p>{w.p}</p>
                  <em>{w.l}</em>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problema */}
      <section className="ck-section">
        <div className="ck-wrap mt-prob">
          <div>
            <span className="ck-eyebrow">El problema de siempre</span>
            <h2>El marketing es lo primero que se cae cuando hay trabajo.</h2>
          </div>
          <div className="mt-prob-txt">
            <p className="ia-sub">Hay pedidos, hay clientes, hay urgencias. Y la publicación de esta semana se pasa a la próxima. El trabajador de IA no se distrae: el calendario sigue, las piezas llegan a tiempo y tú solo revisas.</p>
            <WorkerBadge area="Marketing" role="Calendario · piezas · reportes" initials="MK" color="#D6EBFF" />
          </div>
        </div>
      </section>

      {/* Flujo */}
      <section id="que-hace" className="ck-section mt-flow-sec">
        <div className="ck-wrap">
          <div className="ia-head"><span className="ck-eyebrow">Qué hace este trabajador</span><h2>De la idea al reporte, con tu aprobación en el medio.</h2></div>
          <ol className="mt-flow">
            {FLOW.map((f, i) => (
              <li key={f.k} className={f.k === "TÚ APRUEBAS" ? "is-you" : undefined}>
                <span className="ck-mono">0{i + 1} · {f.k}</span>
                <strong>{f.t}</strong>
                <p>{f.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reporte */}
      <section className="ck-section">
        <div className="ck-wrap mt-rep-grid">
          <div>
            <span className="ck-eyebrow">Reporte semanal</span>
            <h2>Sabes qué te trajo clientes, no solo qué tuvo likes.</h2>
            <p className="ia-sub">Leads por canal y costo por lead, sacados de tus cuentas de anuncios y tus herramientas. Con una propuesta concreta de qué ajustar.</p>
          </div>
          <div className="mt-rep" role="img" aria-label="Ejemplo de reporte semanal de leads por canal con costo por lead y una propuesta de ajuste, con datos ficticios">
            <div className="mt-rep-h"><b>Reporte de la semana</b><span className="ck-mono">EJEMPLO · DATOS FICTICIOS</span></div>
            <div className="mt-bars">
              <div><span>Meta Ads</span><i style={{ width: "78%" }} /><b>31 leads · $4,10</b></div>
              <div><span>Google</span><i style={{ width: "45%" }} /><b>18 leads · $6,80</b></div>
              <div><span>Orgánico</span><i style={{ width: "22%" }} /><b>9 leads · $0</b></div>
            </div>
            <p className="mt-prop"><span className="ck-mono">PROPUESTA</span>Pausar el anuncio «Promo B» (costo por lead $11,20) y mover ese presupuesto a «Promo A». <em>Espera tu aprobación.</em></p>
          </div>
        </div>
      </section>

      <section className="ck-section ia-limits-sec">
        <div className="ck-wrap">
          <IaLimits tone="light" items={["Publicar sin que tú revises.", "Comprometer presupuesto publicitario.", "Cambiar el tono o la estrategia sin aprobación."]} />
        </div>
      </section>

      <IaFaqSection title="Sobre un trabajador de IA para marketing." items={MKT_FAQ} wa="Hola, tengo una pregunta sobre el trabajador de marketing" />

      <IaCta
        current="/automatizacion-con-ia/marketing"
        tone="sky"
        title="¿Cuántas semanas lleva sin publicarse nada porque nadie tuvo tiempo?"
        text="Cuéntanos dónde publicas y qué vendes. Te armamos un ejemplo de calendario de una semana."
        wa="Hola, quiero el trabajador de marketing"
        button="Hablemos"
      />
    </MarketingLayout>
  )
}
