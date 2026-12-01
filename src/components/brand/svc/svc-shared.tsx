// Piezas compartidas de las páginas de servicio (SEO, SEO local, Meta Ads, Google Ads,
// API de conversiones, Agentes IA y WhatsApp Business). Solo se comparte la mecánica:
// cada página tiene su propio ángulo, textos, orden de secciones y visuales, para que
// Google no las trate como contenido duplicado.
import Link from "next/link"
import { waLink } from "@/lib/whatsapp"
import "./svc.css"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"

export type Faq = { q: string; a: string }

export function SvcCrumbs({ name, dark = false, parent }: { name: string; dark?: boolean; parent?: { href: string; label: string } | false }) {
  const p = parent === undefined ? { href: "/servicios", label: "Servicios" } : parent
  return (
    <nav aria-label="Migas de pan" className={dark ? "sv-crumbs-dark" : undefined}>
      <ol className="ck-crumbs">
        <li><Link href="/">Inicio</Link></li>
        {p !== false && (
          <>
            <li aria-hidden="true">/</li>
            <li><Link href={p.href}>{p.label}</Link></li>
          </>
        )}
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="sv-crumb-here">{name}</li>
      </ol>
    </nav>
  )
}

export function SvcJsonLd({ slug, name, description, serviceType, faq, canonical, parent }: { slug: string; name: string; description: string; serviceType: string; faq: Faq[]; canonical?: string; parent?: { name: string; href: string } }) {
  const url = canonical ? (canonical.startsWith("http") ? canonical : `${siteUrl}${canonical}`) : `${siteUrl}/servicios/${slug}`
  const parentName = parent?.name ?? "Servicios"
  const parentHref = parent?.href ? (parent.href.startsWith("http") ? parent.href : `${siteUrl}${parent.href}`) : `${siteUrl}/servicios`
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
        areaServed: ["Venezuela", "Latinoamérica", "España", "Estados Unidos"],
        availableLanguage: "es",
        provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "ClicKonversion", url: siteUrl },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
          { "@type": "ListItem", position: 2, name: parentName, item: parentHref },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
}

/** Preguntas frecuentes en acordeón nativo (sin JS). */
export function SvcFaq({ items, tone = "light" }: { items: Faq[]; tone?: "light" | "dark" }) {
  return (
    <div className={`sv-faq sv-faq-${tone}`}>
      {items.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            <span className="ck-mono sv-faq-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="sv-faq-q">{f.q}</span>
            <span className="sv-faq-plus" aria-hidden="true">+</span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export type Price = {
  name: string
  price: string
  unit?: string
  note: string
  features: string[]
  featured?: boolean
  wa: string
  cta?: string
}

/** Precios. Los montos reflejan /pricing; `variant` cambia el diseño en cada página. */
export function SvcPrices({ items, variant, accent }: { items: Price[]; variant: "row" | "cards" | "split" | "receipt"; accent: string }) {
  return (
    <div className={`sv-prices sv-prices-${variant}`} style={{ ["--sv-accent" as string]: accent }}>
      {items.map((p, i) => (
        <article key={p.name} className={`sv-price${p.featured ? " is-featured" : ""}`}>
          {p.featured && <span className="sv-price-flag ck-mono">EL MÁS PEDIDO</span>}
          <header>
            <span className="ck-mono sv-price-n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{p.name}</h3>
            <p className="sv-price-note">{p.note}</p>
          </header>
          <p className="sv-price-amount">{p.price}{p.unit && <small> {p.unit}</small>}</p>
          <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <a className={`ck-btn ${p.featured ? "ck-btn-primary" : "ck-btn-line"}`} href={waLink(p.wa)} target="_blank" rel="noopener noreferrer">
            {p.cta ?? "Lo quiero"} →
          </a>
        </article>
      ))}
    </div>
  )
}

export type Related = { href: string; kicker: string; title: string; bg: string }

export function SvcRelated({ items }: { items: Related[] }) {
  return (
    <div className="sv-related">
      {items.map((r) => (
        <Link key={r.href} href={r.href} className="sv-related-card" style={{ background: r.bg }}>
          <span className="ck-mono">{r.kicker}</span>
          <strong>{r.title}</strong>
          <span className="sv-related-go" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  )
}

export function SvcCta({ title, text, wa, button, tone, related }: { title: React.ReactNode; text: string; wa: string; button: string; tone: "sky" | "mint" | "peach" | "lav" | "navy"; related: Related[] }) {
  return (
    <section className={`sv-cta sv-cta-${tone}`}>
      <div className="ck-wrap sv-cta-grid">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <a className={`ck-btn ck-btn-primary${tone === "navy" ? " on-dark" : ""}`} href={waLink(wa)} target="_blank" rel="noopener noreferrer">{button} →</a>
      </div>
      <div className="ck-wrap"><SvcRelated items={related} /></div>
    </section>
  )
}
