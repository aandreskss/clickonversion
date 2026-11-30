import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { HomepageCta } from "@/components/sections/homepage-cta"
import { ServiceFaq } from "@/components/sections/service-faq"
import { services, getServiceBySlug, getServicesByCategory } from "@/data/services"
import { waLink } from "@/lib/whatsapp"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"

const ACCENT: Record<string, { bg: string; text: string; tag: string }> = {
  mint:   { bg: "#D6EBFF", text: "#1A3FB0", tag: "[SEO]" },
  violet: { bg: "#E4DEFF", text: "#5142EB", tag: "[IA]" },
  warm:   { bg: "#FFDCC7", text: "#C94400", tag: "[ADS]" },
  orange: { bg: "#FFF3EC", text: "#FE5C02", tag: "[SERVICIO]" },
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}
  const { es } = service
  return {
    title: es.seoTitle ?? `${es.name} — ${es.tagline}`,
    description: es.description,
    alternates: { canonical: `${siteUrl}/servicios/${slug}` },
    openGraph: {
      title: `${es.name} | ClicKonversion`,
      description: es.tagline,
      url: `${siteUrl}/servicios/${slug}`,
      siteName: "ClicKonversion",
      locale: "es_419",
      type: "website",
    },
  }
}

export default async function ServiceSlugPage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const content = service.es
  const acc = ACCENT[service.accent] ?? ACCENT.orange

  const serviceUrl = `${siteUrl}/servicios/${slug}`

  const relatedServices = getServicesByCategory(service.category)
    .filter((s) => s.slug !== slug)
    .slice(0, 3)

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: content.name,
    description: content.description,
    url: serviceUrl,
    provider: { "@id": `${siteUrl}/#organization` },
    serviceType: content.name,
    areaServed: [
      { "@type": "Country", name: "Venezuela" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Spain" },
    ],
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Servicios", item: `${siteUrl}/servicios` },
      { "@type": "ListItem", position: 3, name: content.name, item: serviceUrl },
    ],
  }

  const faqJsonLd = content.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  } : null

  return (
    <MarketingLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />}

      <div className="ck">

        {/* ── HERO ── */}
        <section className="ck-dots" style={{ padding: "96px 0 80px" }}>
          <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 32 }}>

            {/* Breadcrumb */}
            <nav aria-label="Migas de pan" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ck-slate)" }}>
              <Link href="/servicios" style={{ color: "var(--ck-slate)", textDecoration: "none" }}>Servicios</Link>
              <span>/</span>
              <span style={{ color: "var(--ck-body)" }}>{content.name}</span>
            </nav>

            <div style={{ maxWidth: 740, display: "flex", flexDirection: "column", gap: 20 }}>
              <span className="ck-tag" style={{ background: acc.bg, color: acc.text, alignSelf: "flex-start" }}>
                {acc.tag}
              </span>

              <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.75rem)", lineHeight: 1.08, fontWeight: 800, color: "var(--ck-navy)" }}>
                {content.name}
              </h1>

              <p style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)", fontWeight: 600, color: acc.text }}>
                {content.tagline}
              </p>

              <p style={{ fontSize: "clamp(1rem, 1.3vw, 1.1rem)", color: "var(--ck-body)", lineHeight: 1.7, maxWidth: 600 }}>
                {content.description}
              </p>

              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 999, background: acc.bg, fontSize: 13, color: acc.text, fontWeight: 500, alignSelf: "flex-start" }}>
                <span style={{ fontWeight: 700 }}>Ideal para:</span>
                <span>{content.targetAudience}</span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link className="ck-btn ck-btn-primary" href="/audit">
                  Auditoría gratuita →
                </Link>
                <a
                  className="ck-btn"
                  href={waLink(`Hola, quiero saber más sobre ${content.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ border: "1.5px solid var(--ck-navy)", color: "var(--ck-navy)", background: "transparent" }}
                >
                  Escríbenos por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── QUÉ INCLUYE ── */}
        <section style={{ padding: "72px 0", background: "#fff", borderTop: "1.5px solid #EDE8E0", borderBottom: "1.5px solid #EDE8E0" }}>
          <div className="ck-wrap">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48 }}>

              {/* Incluye */}
              <div>
                <p className="ck-eyebrow" style={{ color: acc.text, marginBottom: 20 }}>Qué incluye</p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                  {content.included.map((item) => (
                    <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <span style={{ flexShrink: 0, width: 20, height: 20, borderRadius: "50%", background: acc.bg, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2, fontSize: 11, color: acc.text, fontWeight: 700 }}>✓</span>
                      <span style={{ fontSize: 15, color: "var(--ck-body)", lineHeight: 1.6 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* No incluye */}
              <div>
                <p className="ck-eyebrow" style={{ color: "var(--ck-slate)", marginBottom: 20 }}>No incluye</p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                  {content.notIncluded.map((item) => (
                    <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <span style={{ flexShrink: 0, width: 20, height: 20, borderRadius: "50%", background: "#F4F1EC", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2, fontSize: 11, color: "var(--ck-slate)" }}>✕</span>
                      <span style={{ fontSize: 15, color: "var(--ck-slate)", lineHeight: 1.6 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* ── PROCESO ── */}
        <section style={{ padding: "80px 0", background: "var(--ck-navy)" }}>
          <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            <div>
              <span className="ck-eyebrow" style={{ color: acc.bg, marginBottom: 12, display: "block" }}>Cómo trabajamos</span>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#fff", maxWidth: 480 }}>
                Un proceso claro desde el primer día.
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
              {content.process.map((step) => (
                <div
                  key={step.step}
                  style={{ padding: "28px 24px", borderRadius: 20, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}
                >
                  <div style={{ fontSize: 32, fontWeight: 800, color: acc.bg, opacity: 0.4, lineHeight: 1, marginBottom: 16 }}>{step.step}</div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PLANES ── */}
        <section className="ck-section">
          <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            <div>
              <span className="ck-eyebrow" style={{ color: acc.text, marginBottom: 12, display: "block" }}>Precios</span>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "var(--ck-navy)" }}>
                Precios transparentes. Sin sorpresas.
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
              {content.plans.map((plan, idx) => (
                <div
                  key={plan.name}
                  className={idx === 0 ? "ck-plan ck-plan-hot" : "ck-plan"}
                  style={idx === 0 ? { borderColor: acc.text } : {}}
                >
                  {idx === 0 && (
                    <span className="ck-tag" style={{ background: acc.bg, color: acc.text, marginBottom: 16, display: "inline-block" }}>
                      Más popular
                    </span>
                  )}
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 20 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: "var(--ck-navy)" }}>{plan.name}</h3>
                    <p style={{ fontSize: 28, fontWeight: 800, color: idx === 0 ? acc.text : "var(--ck-navy)" }}>{plan.price}</p>
                    <p style={{ fontSize: 12, color: "var(--ck-slate)" }}>{plan.note}</p>
                  </div>

                  <ul className="ck-check" style={{ marginBottom: 24 }}>
                    {plan.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>

                  <Link
                    className={idx === 0 ? "ck-btn ck-btn-primary" : "ck-btn"}
                    href="/audit"
                    style={idx !== 0 ? { border: "1.5px solid var(--ck-navy)", color: "var(--ck-navy)", background: "transparent", display: "block", textAlign: "center" } : { display: "block", textAlign: "center" }}
                  >
                    Comenzar
                  </Link>
                </div>
              ))}
            </div>

            <p style={{ fontSize: 12, color: "var(--ck-slate)", textAlign: "center" }}>
              Precios en USD. Para proyectos de mayor escala, escríbenos para una propuesta a medida.
            </p>
          </div>
        </section>

        {/* ── FAQ ── */}
        {content.faq.length > 0 && (
          <section style={{ padding: "80px 0", background: "#fff", borderTop: "1.5px solid #EDE8E0" }}>
            <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
              <div style={{ textAlign: "center" }}>
                <span className="ck-eyebrow" style={{ color: acc.text, marginBottom: 12, display: "block" }}>FAQ</span>
                <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "var(--ck-navy)" }}>
                  Preguntas frecuentes
                </h2>
              </div>

              <ServiceFaq faqs={content.faq} accentColor={acc.text} />

              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 14, color: "var(--ck-slate)", marginBottom: 12 }}>¿Tienes alguna pregunta que no está aquí?</p>
                <a
                  href={waLink(`Hola, tengo una pregunta sobre ${content.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600, color: acc.text, textDecoration: "none" }}
                >
                  Escríbenos directamente <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* ── SERVICIOS RELACIONADOS ── */}
        {relatedServices.length > 0 && (
          <section className="ck-section" style={{ borderTop: "1.5px solid #EDE8E0" }}>
            <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              <div>
                <span className="ck-eyebrow" style={{ color: "var(--ck-slate)", marginBottom: 12, display: "block" }}>También puede interesarte</span>
                <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.2rem)", fontWeight: 800, color: "var(--ck-navy)" }}>
                  Servicios relacionados
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
                {relatedServices.map((rel) => {
                  const relAcc = ACCENT[rel.accent] ?? ACCENT.orange
                  return (
                    <Link
                      key={rel.slug}
                      href={`/servicios/${rel.slug}`}
                      style={{ display: "flex", flexDirection: "column", gap: 12, padding: 24, borderRadius: 20, border: "1.5px solid #EDE8E0", background: "#fff", textDecoration: "none" }}
                    >
                      <span style={{ fontSize: 24 }}>{rel.icon}</span>
                      <div>
                        <span className="ck-tag" style={{ background: relAcc.bg, color: relAcc.text, fontSize: 10, padding: "3px 8px", marginBottom: 8, display: "inline-block" }}>{relAcc.tag}</span>
                        <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--ck-navy)", marginBottom: 4 }}>{rel.es.name}</h3>
                        <p style={{ fontSize: 13, color: "var(--ck-slate)", lineHeight: 1.5 }}>{rel.es.tagline}</p>
                      </div>
                      <span style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: acc.text }}>
                        Ver servicio <ArrowRight size={12} />
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>
        )}

      </div>

      <HomepageCta />
    </MarketingLayout>
  )
}
