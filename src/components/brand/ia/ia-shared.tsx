// Piezas compartidas de /automatizacion-con-ia y sus puestos (contabilidad, operaciones,
// atención por WhatsApp, marketing y panel de operaciones). Se comparte la mecánica;
// cada página tiene su propio ángulo, visual, secciones y preguntas frecuentes.
import Link from "next/link"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import "./ia.css"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"

export type Faq = { q: string; a: string }

/** Migas visibles + BreadcrumbList. Sin `here` es la página pilar. */
export function IaCrumbs({ here, dark = false }: { here?: string; dark?: boolean }) {
  const crumbs = here
    ? [{ name: "Inicio", item: "/" }, { name: "Automatización con IA", item: "/automatizacion-con-ia" }, { name: here }]
    : [{ name: "Inicio", item: "/" }, { name: "Automatización con IA" }]
  return (
    <>
      <BreadcrumbJsonLd crumbs={crumbs} />
      <nav aria-label="Migas de pan" className={dark ? "ia-crumbs-dark" : undefined}>
        <ol className="ck-crumbs">
          <li><Link href="/">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          {here ? (
            <>
              <li><Link href="/automatizacion-con-ia">Automatización con IA</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="ia-crumb-here">{here}</li>
            </>
          ) : (
            <li aria-current="page" className="ia-crumb-here">Automatización con IA</li>
          )}
        </ol>
      </nav>
    </>
  )
}

/** Service + FAQPage en un solo bloque. */
export function IaJsonLd({ path, name, description, serviceType, faq }: { path: string; name: string; description: string; serviceType: string; faq: Faq[] }) {
  const url = `${siteUrl}${path}`
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        description,
        url,
        serviceType,
        areaServed: ["Venezuela", "Colombia", "Mexico", "Spain"].map((name) => ({ "@type": "Country", name })),
        availableLanguage: "es",
        provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "ClicKonversion", url: siteUrl },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
}

/** Credencial del trabajador de IA: el motivo visual común de los puestos. */
export function WorkerBadge({ area, role, initials, color, tasks }: { area: string; role: string; initials: string; color: string; tasks?: string[] }) {
  return (
    <div className="ia-badge" style={{ ["--ia-c" as string]: color }}>
      <span className="ia-badge-clip" aria-hidden="true" />
      <div className="ia-badge-top">
        <span className="ia-badge-av" aria-hidden="true">{initials}</span>
        <div>
          <span className="ck-mono ia-badge-k">TRABAJADOR DE IA</span>
          <b>{area}</b>
          <small>{role}</small>
        </div>
      </div>
      <div className="ia-badge-row ck-mono"><span><i className="ia-live" />EN LÍNEA</span><span>REPORTA A: TI</span></div>
      {tasks && <ul className="ia-badge-tasks">{tasks.map((t) => <li key={t}>{t}</li>)}</ul>}
    </div>
  )
}

/** «Lo que nunca hace solo»: los límites del puesto. */
export function IaLimits({ items, tone = "dark", title = "Lo que nunca hace solo" }: { items: string[]; tone?: "dark" | "light"; title?: string }) {
  return (
    <div className={`ia-limits ia-limits-${tone}`}>
      <div>
        <span className="ck-mono ia-limits-k">REGLAS DE APROBACIÓN</span>
        <h2>{title}</h2>
        <p>Para esto siempre te pide confirmación a ti o a alguien de tu equipo.</p>
      </div>
      <ul>
        {items.map((r) => <li key={r}><span aria-hidden="true" className="ia-stop" />{r}</li>)}
      </ul>
    </div>
  )
}

export function IaFaq({ items, tone = "light" }: { items: Faq[]; tone?: "light" | "dark" }) {
  return (
    <div className={`ia-faq ia-faq-${tone}`}>
      {items.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            <span className="ck-mono ia-faq-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="ia-faq-q">{f.q}</span>
            <span className="ia-faq-plus" aria-hidden="true">+</span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function IaFaqSection({ title, items, wa }: { title: string; items: Faq[]; wa: string }) {
  return (
    <section className="ck-section ia-faq-sec">
      <div className="ck-wrap ia-faq-grid">
        <div className="ia-faq-side">
          <span className="ck-eyebrow">Preguntas frecuentes</span>
          <h2>{title}</h2>
          <a className="ck-btn ck-btn-wa" href={waLink(wa)} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Pregúntanos</a>
        </div>
        <IaFaq items={items} />
      </div>
    </section>
  )
}

const TEAM = [
  { href: "/automatizacion-con-ia/contabilidad", k: "CONTABILIDAD Y COBRANZA", t: "Cruza facturas y cobros", bg: "#E4DEFF" },
  { href: "/automatizacion-con-ia/operaciones", k: "OPERACIONES", t: "Sigue cada pedido", bg: "#D3F2E3" },
  { href: "/automatizacion-con-ia/atencion-whatsapp", k: "VENTAS Y ATENCIÓN", t: "Responde por WhatsApp", bg: "#FFDCC7" },
  { href: "/automatizacion-con-ia/marketing", k: "MARKETING", t: "Publica y reporta", bg: "#D6EBFF" },
  { href: "/automatizacion-con-ia/panel-de-operaciones", k: "PANEL DE OPERACIONES", t: "Todo en un solo lugar", bg: "#fff" },
]

/** CTA final + el resto del equipo (sin la página actual). */
export function IaCta({ current, title, text, wa, button, tone }: { current: string; title: React.ReactNode; text: string; wa: string; button: string; tone: "lav" | "mint" | "peach" | "sky" | "navy" }) {
  return (
    <section className={`ia-cta ia-cta-${tone}`}>
      <div className="ck-wrap ia-cta-grid">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <a className={`ck-btn ck-btn-primary${tone === "navy" ? " on-dark" : ""}`} href={waLink(wa)} target="_blank" rel="noopener noreferrer">{button} →</a>
      </div>
      <div className="ck-wrap">
        <span className="ck-mono ia-team-k">EL RESTO DEL EQUIPO</span>
        <div className="ia-team-nav">
          {TEAM.filter((m) => m.href !== current).map((m) => (
            <Link key={m.href} href={m.href} style={{ background: m.bg }}>
              <span className="ck-mono">{m.k}</span>
              <strong>{m.t}</strong>
              <i aria-hidden="true">→</i>
            </Link>
          ))}
        </div>
        {current !== "/automatizacion-con-ia" && <Link href="/automatizacion-con-ia" className="ia-back">← Ver cómo funciona el equipo completo</Link>}
      </div>
    </section>
  )
}
