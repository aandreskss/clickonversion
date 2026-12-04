import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { getServicesByCategory, servicePublicPath, type ServiceContent } from "@/data/services"
import { waLink } from "@/lib/whatsapp"

interface ServiceDetailProps {
  slug: string
  icon: string
  accent: string
  content: ServiceContent
  category: "seo" | "paid-media" | "automation" | "support"
}

export function ServiceDetailLayout({ slug, icon, accent, content, category }: ServiceDetailProps) {
  const related = getServicesByCategory(category)
    .filter((s) => s.slug !== slug)
    .slice(0, 3)

  return (
    <MarketingLayout active="crm-whatsapp">

      {/* ── Hero ── */}
      <section className="ck-dots" style={{ padding: "56px 0 80px" }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 1240 }}>

          <nav aria-label="Migas de pan">
            <ol className="ck-crumbs">
              <li><Link href="/">Inicio</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/servicios">Servicios</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" style={{ color: "#010E25", fontWeight: 700 }}>{content.name}</li>
            </ol>
          </nav>

          <div style={{ width: 72, height: 72, borderRadius: 20, background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, flexShrink: 0 }}>
            {icon}
          </div>

          <h1 style={{ fontSize: "clamp(44px, 6.4vw, 88px)", lineHeight: 0.98, maxWidth: 800 }}>
            {content.name}
          </h1>

          <p style={{ fontSize: "clamp(19px, 2vw, 24px)", color: "#FE5C02", fontWeight: 600, maxWidth: 640, lineHeight: 1.3 }}>
            {content.tagline}
          </p>

          <p style={{ fontSize: "clamp(16px, 1.5vw, 19px)", color: "#3A4158", maxWidth: 620, lineHeight: 1.65 }}>
            {content.description}
          </p>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 18px", background: accent, borderRadius: 999, fontSize: 14, color: "#010E25", alignSelf: "flex-start" }}>
            <span style={{ fontWeight: 700 }}>Ideal para:</span>
            <span>{content.targetAudience}</span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link className="ck-btn ck-btn-primary" href="/audit">
              Solicitar auditoría gratuita →
            </Link>
            <a className="ck-btn ck-btn-wa" href={waLink(`Hola, quiero saber más sobre ${content.name}`)} target="_blank" rel="noopener noreferrer">
              <span className="ck-dot" />WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Incluye / No incluye ── */}
      <section className="ck-section" style={{ background: "#fff", borderRadius: 48 }}>
        <div className="ck-wrap">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px,100%), 1fr))", gap: 48 }}>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <span className="ck-eyebrow">Entregables</span>
                <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", marginTop: 8 }}>Qué incluye</h2>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {content.included.map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span style={{ width: 24, height: 24, borderRadius: "50%", background: accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1, fontSize: 13, fontWeight: 700 }}>✓</span>
                    <span style={{ color: "#3A4158", fontSize: 16, lineHeight: 1.5 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <span className="ck-eyebrow">Fuera del scope</span>
                <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", marginTop: 8 }}>Qué no incluye</h2>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {content.notIncluded.map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span style={{ width: 24, height: 24, borderRadius: "50%", background: "#ECEDF2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1, fontSize: 13, color: "#5A6178" }}>✕</span>
                    <span style={{ color: "#5A6178", fontSize: 16, lineHeight: 1.5 }}>{item}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 8, padding: "20px 24px", background: accent, borderRadius: 20 }}>
                <p style={{ fontSize: 15, color: "#010E25", lineHeight: 1.6, margin: 0 }}>
                  <strong>¿Tienes dudas sobre el scope?</strong><br />
                  Escríbenos y lo aclaramos antes de comenzar.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Proceso ── */}
      <section className="ck-section" style={{ background: "#010E25", color: "#fff", borderRadius: 48 }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <div className="ck-reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span className="ck-eyebrow" style={{ color: "rgba(255,255,255,.55)" }}>Metodología</span>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 56px)", color: "#fff" }}>Cómo trabajamos</h2>
            </div>
            <p style={{ maxWidth: 400, fontSize: 17, color: "rgba(255,255,255,.65)", lineHeight: 1.6 }}>
              Un proceso claro desde el primer día. Sin sorpresas, sin reuniones de coordinación innecesarias.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(190px,100%), 1fr))", gap: 20 }}>
            {content.process.map((step) => (
              <div key={step.step} style={{ padding: "clamp(20px, 2.5vw, 28px)", border: "1.5px solid rgba(255,255,255,.1)", borderRadius: 24, display: "flex", flexDirection: "column", gap: 14 }}>
                <span className="ck-mono" style={{ fontSize: 36, fontWeight: 700, color: accent, opacity: 0.6, lineHeight: 1 }}>{step.step}</span>
                <strong style={{ fontSize: 17, color: "#fff" }}>{step.title}</strong>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,.6)", lineHeight: 1.65, margin: 0 }}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Planes ── */}
      <section className="ck-section">
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <div>
            <span className="ck-eyebrow">Inversión</span>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 52px)", marginTop: 8 }}>Planes y precios</h2>
            <p style={{ color: "#5A6178", fontSize: 17, marginTop: 10 }}>Precios en USD. Para proyectos de mayor escala, escríbenos para una propuesta a medida.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px,100%), 1fr))", gap: 24 }}>
            {content.plans.map((plan, idx) => (
              <div
                key={plan.name}
                style={{
                  padding: "clamp(28px, 3.5vw, 40px)",
                  background: idx === 0 ? "#010E25" : "#fff",
                  border: `1.5px solid ${idx === 0 ? "#010E25" : "#ECEDF2"}`,
                  borderRadius: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 0,
                  position: "relative",
                }}
              >
                {idx === 0 && (
                  <span className="ck-mono" style={{ position: "absolute", top: -13, left: 28, fontSize: 11, background: "#FE5C02", color: "#fff", borderRadius: 999, padding: "3px 12px", letterSpacing: ".05em" }}>
                    MÁS POPULAR
                  </span>
                )}
                <strong style={{ fontSize: 20, color: idx === 0 ? "#fff" : "#010E25" }}>{plan.name}</strong>
                <p style={{ fontSize: 28, fontWeight: 800, color: "#FE5C02", margin: "10px 0 4px", lineHeight: 1 }}>{plan.price}</p>
                <p style={{ fontSize: 13, color: idx === 0 ? "rgba(255,255,255,.55)" : "#5A6178", marginBottom: 24 }}>{plan.note}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: 10 }}>
                  {plan.features.map((feat) => (
                    <li key={feat} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 15, color: idx === 0 ? "rgba(255,255,255,.8)" : "#3A4158" }}>
                      <span style={{ color: "#FE5C02", flexShrink: 0, fontWeight: 700 }}>✓</span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  className="ck-btn ck-btn-primary"
                  href="/audit"
                  style={{ textAlign: "center", marginTop: "auto" }}
                >
                  Comenzar →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="ck-section" style={{ background: "#fff", borderRadius: 48 }}>
        <div className="ck-wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px,100%), 1fr))", gap: 56, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="ck-eyebrow">FAQ</span>
            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)" }}>Preguntas frecuentes</h2>
            <p style={{ fontSize: 17, color: "#3A4158", lineHeight: 1.6 }}>¿No encuentras lo que buscas? Escríbenos directamente.</p>
            <a
              href={waLink(`Hola, tengo una pregunta sobre ${content.name}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="ck-btn ck-btn-wa"
              style={{ alignSelf: "flex-start", marginTop: 8 }}
            >
              <span className="ck-dot" />Preguntarnos por WhatsApp
            </a>
          </div>
          <div>
            {content.faq.map((item, i) => (
              <div
                key={item.q}
                style={{
                  padding: "22px 0",
                  borderTop: "1.5px solid #ECEDF2",
                  borderBottom: i === content.faq.length - 1 ? "1.5px solid #ECEDF2" : "none",
                }}
              >
                <p style={{ fontWeight: 700, fontSize: 17, color: "#010E25", margin: "0 0 10px", lineHeight: 1.4 }}>{item.q}</p>
                <p style={{ color: "#3A4158", lineHeight: 1.7, margin: 0, fontSize: 15 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Servicios relacionados ── */}
      {related.length > 0 && (
        <section className="ck-section">
          <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            <div>
              <span className="ck-eyebrow">También puede interesarte</span>
              <h2 style={{ fontSize: "clamp(28px, 3.5vw, 46px)", marginTop: 8 }}>Servicios relacionados</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px,100%), 1fr))", gap: 20 }}>
              {related.map((rel) => (
                <Link key={rel.slug} href={servicePublicPath(rel.slug)} style={{ textDecoration: "none" }}>
                  <div style={{ padding: 28, background: "#fff", borderRadius: 24, border: "1.5px solid #ECEDF2", display: "flex", flexDirection: "column", gap: 12, height: "100%", transition: "border-color .2s" }}>
                    <span style={{ fontSize: 28 }}>{rel.icon}</span>
                    <strong style={{ fontSize: 17, color: "#010E25" }}>{rel.es.name}</strong>
                    <p style={{ fontSize: 14, color: "#5A6178", lineHeight: 1.5, margin: 0, flex: 1 }}>{rel.es.tagline}</p>
                    <span style={{ color: "#FE5C02", fontSize: 14, fontWeight: 600 }}>Ver servicio →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA final ── */}
      <section className="ck-section" style={{ background: "#010E25", borderRadius: 48, marginBottom: "clamp(40px, 6vw, 80px)" }}>
        <div className="ck-wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24 }}>
          <span className="ck-eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Siguiente paso</span>
          <h2 style={{ fontSize: "clamp(30px, 4vw, 56px)", color: "#fff", maxWidth: 640 }}>
            ¿Listo para implementar <span style={{ color: "#FE5C02" }}>{content.name}</span>?
          </h2>
          <p style={{ fontSize: 19, color: "rgba(255,255,255,.65)", maxWidth: 540, lineHeight: 1.6 }}>
            Cuéntanos tu caso y te respondemos con una propuesta antes de 24 horas.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <Link className="ck-btn ck-btn-primary" href="/audit">Solicitar auditoría gratuita →</Link>
            <a className="ck-btn ck-btn-wa" href={waLink(`Hola, quiero implementar ${content.name} en mi negocio`)} target="_blank" rel="noopener noreferrer">
              <span className="ck-dot" />WhatsApp
            </a>
          </div>
        </div>
      </section>

    </MarketingLayout>
  )
}
