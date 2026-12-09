import Link from "next/link"

export type FaqItem = { q: string; a: string }
export type SeoStep = { title: string; body: string }
export type SeoLink = { href: string; label: string }

const wrap: React.CSSProperties = { maxWidth: 820, margin: "0 auto" }
const h2: React.CSSProperties = { fontSize: "clamp(24px, 4vw, 32px)", fontWeight: 800, color: "#010E25", margin: "0 0 20px", lineHeight: 1.2 }
const prose: React.CSSProperties = { margin: 0, fontSize: 16, lineHeight: 1.7, color: "#3A3B40" }

export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

export function SeoProse({
  title,
  paragraphs,
  tone = "cream",
}: {
  title: string
  paragraphs: React.ReactNode[]
  tone?: "cream" | "white"
}) {
  return (
    <section style={{ background: tone === "white" ? "#fff" : "#FFF8F0", padding: "72px 24px" }}>
      <div className="ck-seo-copy" style={{ ...wrap, display: "flex", flexDirection: "column", gap: 16 }}>
        <style>{`.ck-seo-copy a{color:#C94400;font-weight:700;text-decoration:underline;text-underline-offset:3px}`}</style>
        <h2 style={h2}>{title}</h2>
        {paragraphs.map((p, i) => (
          <p key={i} style={prose}>{p}</p>
        ))}
      </div>
    </section>
  )
}

export function SeoSteps({ title, intro, steps }: { title: string; intro: string; steps: SeoStep[] }) {
  return (
    <section style={{ background: "#fff", padding: "72px 24px" }}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <p style={{ ...prose, marginBottom: 28 }}>{intro}</p>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          {steps.map((s, i) => (
            <li key={s.title} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 16, alignItems: "start", background: "#FFF8F0", borderRadius: 18, padding: "18px 18px" }}>
              <span style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 13, fontWeight: 700, color: "#C94400" }}>{String(i + 1).padStart(2, "0")}</span>
              <span>
                <strong style={{ display: "block", color: "#010E25", marginBottom: 6 }}>{s.title}</strong>
                <span style={{ ...prose, display: "block" }}>{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function SeoList({ title, intro, items, tone = "sky" }: { title: string; intro: string; items: string[]; tone?: "sky" | "peach" }) {
  const bg = tone === "peach" ? "#FFDCC7" : "#D6EBFF"
  return (
    <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <p style={{ ...prose, marginBottom: 24 }}>{intro}</p>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 14 }}>
          {items.map((item) => (
            <li key={item} style={{ background: bg, borderRadius: 18, padding: "18px 18px", fontSize: 15, lineHeight: 1.6, color: "#010E25" }}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function SeoFaq({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section style={{ background: "#fff", padding: "72px 24px" }}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} style={{ background: "#FFF8F0", borderRadius: 16, padding: "14px 18px" }}>
              <summary style={{ fontWeight: 700, color: "#010E25", cursor: "pointer", fontSize: 16, lineHeight: 1.4 }}>{f.q}</summary>
              <p style={{ ...prose, marginTop: 10 }}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SeoRelated({ title, links }: { title: string; links: SeoLink[] }) {
  return (
    <section style={{ background: "#FFF8F0", padding: "64px 24px" }}>
      <div style={wrap}>
        <h2 style={h2}>{title}</h2>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} style={{ color: "#C94400", fontWeight: 700, fontSize: 16 }}>{l.label} →</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
