import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { HomepageCta } from "@/components/sections/homepage-cta"
import { ServiceFaq } from "@/components/sections/service-faq"
import { services, getServiceBySlug, getServicesByCategory, servicePublicPath } from "@/data/services"
import { waLink } from "@/lib/whatsapp"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"

const ACCENT: Record<string, { bg: string; text: string; tag: string; glow: string }> = {
  mint:   { bg: "#D6EBFF", text: "#1A3FB0", tag: "[SEO]",      glow: "#1A3FB0" },
  violet: { bg: "#E4DEFF", text: "#5142EB", tag: "[IA]",       glow: "#5142EB" },
  warm:   { bg: "#FFDCC7", text: "#C94400", tag: "[ADS]",      glow: "#FE5C02" },
  orange: { bg: "#FFF3EC", text: "#FE5C02", tag: "[SERVICIO]", glow: "#FE5C02" },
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

      {/* ── HERO — fondo marino, glow de acento, estilo v4 ── */}
      <section style={{
        background: "var(--ck-navy)",
        padding: "112px 0 88px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* dot pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          pointerEvents: "none",
        }} />
        {/* accent glow */}
        <div style={{
          position: "absolute", top: "-30%", left: "-10%",
          width: "55%", height: "160%",
          background: `radial-gradient(ellipse at top left, ${acc.glow}28 0%, transparent 65%)`,
          pointerEvents: "none",
        }} />

        <div className="ck-wrap" style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 36 }}>
          {/* breadcrumb */}
          <nav aria-label="Migas de pan" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <Link href="/servicios" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color .15s" }}>Servicios</Link>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>/</span>
            <span style={{ color: "rgba(255,255,255,0.65)" }}>{content.name}</span>
          </nav>

          <div style={{ maxWidth: 760, display: "flex", flexDirection: "column", gap: 22 }}>
            <span
              className="ck-tag ck-mono"
              style={{ background: `${acc.glow}22`, color: acc.bg, border: `1px solid ${acc.glow}44`, alignSelf: "flex-start" }}
            >
              {acc.tag}
            </span>

            <h1 style={{
              fontSize: "clamp(2.8rem, 5.5vw, 4.25rem)",
              lineHeight: 1.04,
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
            }}>
              {content.name}
            </h1>

            <p style={{ fontSize: "clamp(1.15rem, 2vw, 1.4rem)", fontWeight: 600, color: acc.bg, lineHeight: 1.4 }}>
              {content.tagline}
            </p>

            <p style={{ fontSize: "clamp(1rem, 1.3vw, 1.1rem)", color: "rgba(255,255,255,0.6)", lineHeight: 1.78, maxWidth: 620 }}>
              {content.description}
            </p>

            {/* audience chip */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "9px 18px", borderRadius: 999,
              background: `${acc.glow}18`,
              border: `1px solid ${acc.glow}36`,
              fontSize: 13, alignSelf: "flex-start",
            }}>
              <span style={{ fontWeight: 700, color: acc.bg }}>Ideal para:</span>
              <span style={{ color: "rgba(255,255,255,0.7)" }}>{content.targetAudience}</span>
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 4 }}>
              <a
                className="ck-btn ck-btn-primary"
                href={waLink(`Hola, quiero cotizar ${content.name}`)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 15, padding: "14px 28px" }}
              >
                Cotizar por WhatsApp →
              </a>
              <a
                className="ck-btn"
                href="#planes"
                style={{
                  color: "#fff",
                  border: "1.5px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(6px)",
                  fontSize: 15,
                  padding: "14px 28px",
                }}
              >
                Ver planes y precios ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── BANDA: qué incluye en píldoras ── */}
      <section style={{ background: acc.bg, padding: "28px 0", borderBottom: `2px solid ${acc.glow}22` }}>
        <div className="ck-wrap">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 24px", alignItems: "center" }}>
            <span className="ck-mono" style={{ fontSize: 11, color: acc.text, fontWeight: 700, letterSpacing: "0.08em", flexShrink: 0 }}>
              INCLUYE
            </span>
            {content.included.slice(0, 5).map((item) => (
              <span key={item} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13.5, color: acc.text, fontWeight: 500 }}>
                <svg aria-hidden="true" width={14} height={14} viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="7" fill={acc.text} fillOpacity=".15" />
                  <path d="M4 7l2 2 4-4" stroke={acc.text} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </span>
            ))}
            {content.included.length > 5 && (
              <span style={{ fontSize: 13, color: acc.text, opacity: 0.6 }}>+{content.included.length - 5} más</span>
            )}
          </div>
        </div>
      </section>

      <div className="ck">

        {/* ── QUÉ INCLUYE / NO INCLUYE ── */}
        <section style={{ padding: "80px 0", background: "#fff" }}>
          <div className="ck-wrap">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "56px 64px" }}>

              <div>
                <p className="ck-eyebrow" style={{ color: acc.text, marginBottom: 24 }}>Qué incluye</p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                  {content.included.map((item) => (
                    <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <span style={{
                        flexShrink: 0, width: 22, height: 22, borderRadius: "50%",
                        background: acc.bg, display: "flex", alignItems: "center",
                        justifyContent: "center", marginTop: 1,
                      }}>
                        <svg width={12} height={12} viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M2.5 6l2.5 2.5 5-5" stroke={acc.text} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span style={{ fontSize: 15, color: "var(--ck-body)", lineHeight: 1.65 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="ck-eyebrow" style={{ color: "var(--ck-slate)", marginBottom: 24 }}>No incluye</p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                  {content.notIncluded.map((item) => (
                    <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <span style={{
                        flexShrink: 0, width: 22, height: 22, borderRadius: "50%",
                        background: "#F0EDE8", display: "flex", alignItems: "center",
                        justifyContent: "center", marginTop: 1,
                      }}>
                        <svg width={10} height={10} viewBox="0 0 10 10" fill="none" aria-hidden="true">
                          <path d="M2 2l6 6M8 2L2 8" stroke="#8A97A8" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                      </span>
                      <span style={{ fontSize: 15, color: "var(--ck-slate)", lineHeight: 1.65 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* ── PROCESO ── */}
        <section style={{ padding: "88px 0", background: "var(--ck-navy)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
            <div style={{ maxWidth: 520 }}>
              <span className="ck-eyebrow" style={{ color: acc.bg, marginBottom: 16, display: "block" }}>Cómo trabajamos</span>
              <h2 style={{ fontSize: "clamp(1.9rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#fff", lineHeight: 1.1 }}>
                Un proceso claro<br />desde el primer día.
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16 }}>
              {content.process.map((step, i) => (
                <div
                  key={step.step}
                  style={{
                    padding: "32px 28px",
                    borderRadius: 24,
                    border: "1px solid rgba(255,255,255,0.07)",
                    background: i === 0 ? `${acc.glow}18` : "rgba(255,255,255,0.03)",
                    position: "relative",
                  }}
                >
                  <div style={{
                    fontSize: 13, fontWeight: 800, color: acc.bg,
                    fontFamily: "var(--ck-mono)", letterSpacing: "0.06em",
                    marginBottom: 20, opacity: 0.7,
                  }}>
                    {step.step}
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 10, lineHeight: 1.3 }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.45)", lineHeight: 1.65 }}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PLANES ── */}
        <section id="planes" style={{ padding: "88px 0", background: "var(--ck-cream)", scrollMarginTop: 90 }}>
          <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 52 }}>
            <div style={{ maxWidth: 480 }}>
              <span className="ck-eyebrow" style={{ color: acc.text, marginBottom: 16, display: "block" }}>Precios</span>
              <h2 style={{ fontSize: "clamp(1.9rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "var(--ck-navy)", lineHeight: 1.1 }}>
                Precios transparentes.<br />Sin sorpresas.
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 20 }}>
              {content.plans.map((plan, idx) => (
                <div
                  key={plan.name}
                  style={{
                    padding: "32px 28px",
                    borderRadius: 24,
                    border: idx === 0 ? `2px solid ${acc.text}` : "1.5px solid #E0DBD3",
                    background: idx === 0 ? "#fff" : "rgba(255,255,255,0.6)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 0,
                    position: "relative",
                  }}
                >
                  {idx === 0 && (
                    <span className="ck-tag ck-mono" style={{
                      background: acc.bg, color: acc.text,
                      marginBottom: 20, display: "inline-block",
                      fontSize: 11, alignSelf: "flex-start",
                    }}>
                      Más popular
                    </span>
                  )}
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--ck-navy)", marginBottom: 8 }}>{plan.name}</h3>
                  <p style={{
                    fontSize: 30, fontWeight: 800,
                    color: idx === 0 ? acc.text : "var(--ck-navy)",
                    marginBottom: 4, lineHeight: 1.1,
                  }}>
                    {plan.price}
                  </p>
                  <p style={{ fontSize: 12, color: "var(--ck-slate)", marginBottom: 24 }}>{plan.note}</p>

                  <ul style={{ listStyle: "none", margin: "0 0 28px", padding: 0, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                    {plan.features.map((feat) => (
                      <li key={feat} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                        <svg aria-hidden="true" width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
                          <circle cx="8" cy="8" r="8" fill={acc.bg} />
                          <path d="M4.5 8l2.5 2.5 5-5" stroke={acc.text} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span style={{ fontSize: 14, color: "var(--ck-body)", lineHeight: 1.5 }}>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    className={idx === 0 ? "ck-btn ck-btn-primary" : "ck-btn"}
                    href={waLink(`Hola, me interesa el plan ${plan.name} de ${content.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={
                      idx !== 0
                        ? { border: "1.5px solid var(--ck-navy)", color: "var(--ck-navy)", background: "transparent", display: "block", textAlign: "center" }
                        : { display: "block", textAlign: "center" }
                    }
                  >
                    Comenzar
                  </a>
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
          <section style={{ padding: "88px 0", background: "#fff", borderTop: "1.5px solid #EDE8E0" }}>
            <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 52 }}>
              <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }}>
                <span className="ck-eyebrow" style={{ color: acc.text, marginBottom: 16, display: "block" }}>FAQ</span>
                <h2 style={{ fontSize: "clamp(1.9rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "var(--ck-navy)" }}>
                  Preguntas frecuentes
                </h2>
              </div>

              <div style={{ maxWidth: 720, margin: "0 auto", width: "100%" }}>
                <ServiceFaq faqs={content.faq} accentColor={acc.text} />
              </div>

              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 14, color: "var(--ck-slate)", marginBottom: 14 }}>¿Tienes alguna pregunta que no está aquí?</p>
                <a
                  href={waLink(`Hola, tengo una pregunta sobre ${content.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 15, fontWeight: 600, color: acc.text, textDecoration: "none" }}
                >
                  Escríbenos directamente <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* ── SERVICIOS RELACIONADOS ── */}
        {relatedServices.length > 0 && (
          <section style={{ padding: "88px 0", background: "var(--ck-cream)", borderTop: "1.5px solid #EDE8E0" }}>
            <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 44 }}>
              <div>
                <span className="ck-eyebrow" style={{ color: "var(--ck-slate)", marginBottom: 14, display: "block" }}>También puede interesarte</span>
                <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.3rem)", fontWeight: 800, color: "var(--ck-navy)" }}>
                  Servicios relacionados
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
                {relatedServices.map((rel) => {
                  const relAcc = ACCENT[rel.accent] ?? ACCENT.orange
                  return (
                    <Link
                      key={rel.slug}
                      href={servicePublicPath(rel.slug)}
                      style={{
                        display: "flex", flexDirection: "column", gap: 14,
                        padding: "28px 24px", borderRadius: 20,
                        border: "1.5px solid #E0DBD3", background: "#fff",
                        textDecoration: "none", transition: "border-color .15s, box-shadow .15s",
                      }}
                    >
                      <span style={{ fontSize: 28 }}>{rel.icon}</span>
                      <div>
                        <span className="ck-tag ck-mono" style={{
                          background: relAcc.bg, color: relAcc.text,
                          fontSize: 10, padding: "3px 8px",
                          marginBottom: 10, display: "inline-block",
                        }}>
                          {relAcc.tag}
                        </span>
                        <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--ck-navy)", marginBottom: 6 }}>{rel.es.name}</h3>
                        <p style={{ fontSize: 13, color: "var(--ck-slate)", lineHeight: 1.55 }}>{rel.es.tagline}</p>
                      </div>
                      <span style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 600, color: relAcc.text }}>
                        Ver servicio <ArrowRight size={13} />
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
