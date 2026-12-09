import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import { FaqJsonLd, SeoFaq, SeoProse, SeoRelated, SeoSteps, type FaqItem } from "@/components/seo/landing-sections"
import { waLink } from "@/lib/whatsapp"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/seo`

export const metadata: Metadata = {
  title: { absolute: "Agencia SEO en Venezuela para LATAM | ClicKonversion" },
  description:
    "Auditoría técnica, Google Business Profile, contenido y visibilidad en ChatGPT. Reportes que entiendes.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO técnico, local y on-page que trae clientes",
    description:
      "Auditoría técnica, Google Business Profile, contenido y visibilidad en ChatGPT. Reportes que entiendes.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const SEO_SERVICES = [
  {
    title: "SEO técnico",
    description: "Velocidad, rastreo, estructura y Core Web Vitals. La base que Google necesita para indexarte bien.",
    color: "#D6EBFF",
    href: "/seo/tecnico",
  },
  {
    title: "SEO local",
    description: "Google Business Profile optimizado para aparecer cuando buscan lo tuyo cerca.",
    color: "#D3F2E3",
    href: "/seo/local",
  },
  {
    title: "SEO on-page y contenido",
    description: "Páginas y artículos que posicionan en Google y aparecen en las respuestas de ChatGPT.",
    color: "#FFDCC7",
    href: "/seo/on-page",
  },
]

const svc = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO técnico, local y on-page",
  serviceType: "SEO",
  description: "Auditoría técnica, Google Business Profile, contenido y visibilidad en ChatGPT y AI Overviews para empresas de LATAM y España.",
  provider: { "@type": "Organization", name: "ClicKonversion", url: svc },
  areaServed: [
    { "@type": "Country", name: "Venezuela" },
    { "@type": "Country", name: "Colombia" },
    { "@type": "Country", name: "Mexico" },
    { "@type": "Country", name: "Spain" },
    { "@type": "Country", name: "United States" },
  ],
  url: `${svc}/seo`,
}

const SEO_FAQ: FaqItem[] = [
  {
    q: "¿Por dónde empiezan?",
    a: "Por una revisión del sitio y, si vendes en una ciudad, del Perfil de Empresa. De ahí se ve qué pilar está frenando: la base técnica, el contenido de las páginas o la ficha local. No arrancamos publicando artículos si Google todavía no puede leer la web.",
  },
  {
    q: "¿Cuánto tarda en notarse?",
    a: "Las correcciones técnicas se notan cuando Google vuelve a rastrear e indexar mejor el sitio. El tráfico que viene del contenido se construye después, entre el tercer y el sexto mes, cuando las páginas nuevas ganan posiciones. No es un anuncio: no hay un interruptor.",
  },
  {
    q: "¿El SEO incluye anuncios?",
    a: "No. Meta Ads, Google Ads y la medición de campañas son otro trabajo. El SEO trabaja las visitas que no pagas por clic. Si además inviertes en anuncios, la medición se configura aparte para que la campaña aprenda de lo que de verdad pasa.",
  },
  {
    q: "¿Atienden solo en Venezuela?",
    a: "El equipo está en Venezuela y el trabajo es remoto. Atendemos negocios de Venezuela, del resto de LATAM y de España. La investigación de búsquedas distingue cómo se nombra el servicio en cada mercado.",
  },
  {
    q: "¿Qué se recibe si el trabajo es continuo?",
    a: "Un reporte en lenguaje claro: clics, impresiones, posición promedio y qué se hizo en el periodo. Sin métricas de vanidad. La prioridad del mes siguiente sale de ese reporte, no de una lista fija.",
  },
]

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <FaqJsonLd items={SEO_FAQ} />
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "SEO" }]} />
      {/* Breadcrumb */}
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link> / SEO
      </nav>

      {/* Hero */}
      <section style={{ background: "#010E25", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--ck-mono, monospace)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#D6EBFF",
              marginBottom: 20,
            }}
          >
            SEO
          </p>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 50px)",
              fontWeight: 800,
              color: "#FFF8F0",
              lineHeight: 1.15,
              marginBottom: 24,
            }}
          >
            SEO técnico, local y on-page que trae clientes
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 600, margin: "0 auto 40px" }}>
            Posicionamos tu web en Google con auditoría técnica, contenido y autoridad. Y la preparamos para aparecer
            también en las respuestas de ChatGPT y los AI Overviews. Resultados medidos, reportes que entiendes.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href={waLink("Hola, quiero una auditoría SEO gratis")}
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
            >
              Auditoría gratis →
            </a>
            <Link
              href="#servicios"
              style={{ background: "transparent", color: "#FFF8F0", border: "1.5px solid #FFF8F0", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
            >
              Ver servicios ↓
            </Link>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 40 }}>
            Los tres pilares del SEO
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {SEO_SERVICES.map((s) => (
              <Link key={s.href} href={s.href} style={{ textDecoration: "none" }}>
                <div
                  style={{
                    background: s.color,
                    borderRadius: 20,
                    padding: "32px 28px",
                    height: "100%",
                  }}
                >
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#010E25", marginBottom: 12 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "#3A3B40", lineHeight: 1.6, marginBottom: 20 }}>{s.description}</p>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#010E25" }}>Saber más →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Por qué funciona */}
      <section style={{ background: "#fff", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#010E25", marginBottom: 40 }}>
            Lo que medimos, no solo lo que hacemos
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            <div>
              <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 32, fontWeight: 800, color: "#FE5C02", marginBottom: 8 }}>+8 años</p>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>en posicionamiento orgánico para empresas de LATAM, España y EE. UU.</p>
            </div>
            <div>
              <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 32, fontWeight: 800, color: "#FE5C02", marginBottom: 8 }}>Reportes reales</p>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>Clics, impresiones, posición promedio y conversiones — sin métricas de vanidad.</p>
            </div>
          </div>
        </div>
      </section>

      <SeoProse
        title="Para quién es"
        paragraphs={[
          "Es para negocios que quieren que Google sea una fuente de visitas, no solo un lugar donde pagar por cada clic. Sirve si ya tienes web, o si la estás por publicar, y necesitas que alguien ordene la base técnica, las páginas y —cuando vendes en una zona— la ficha de Google.",
          "No es un paquete de artículos sueltos ni una lista de enlaces. Los tres pilares se miran juntos porque, si falla uno, los otros no alcanzan: una página bien escrita en un sitio que no se indexa no aparece, y un Perfil de Empresa completo no compensa una web que no explica el servicio.",
        ]}
      />

      <SeoSteps
        title="Cómo se trabaja"
        intro="El primer entregable es un diagnóstico. A partir de ahí se decide qué pilar entra primero y qué puede esperar."
        steps={[
          { title: "Diagnóstico", body: "Revisamos el sitio (rastreo, indexación, velocidad, títulos y contenido duplicado) y, si aplica, el Perfil de Empresa. Te decimos qué está frenando la visibilidad." },
          { title: "Base técnica", body: "Corregimos lo que impide que Google lea e indexe: sitemap, robots, canónicas, arquitectura y datos estructurados. El detalle está en SEO técnico." },
          { title: "Páginas y búsquedas", body: "Ajustamos las URLs que deberían traer clientes y, solo si hace falta, proponemos artículos. Cada página responde una búsqueda y lleva a un siguiente paso." },
          { title: "Local, si vendes cerca", body: "Completamos el Perfil de Empresa, ordenamos nombre, dirección y teléfono, y dejamos un sistema para pedir reseñas a clientes reales. Sin reseñas compradas." },
          { title: "Reporte", body: "Si el trabajo sigue mes a mes, recibes clics, impresiones, posición promedio y lo que se hizo. La siguiente prioridad sale de ahí." },
        ]}
      />

      <SeoProse
        title="Qué se entrega"
        tone="white"
        paragraphs={[
          "En la revisión inicial: una lista priorizada de qué corregir primero y por qué, en el sitio y, si corresponde, en el perfil. No es un documento genérico de buenas prácticas.",
          "En la ejecución: correcciones técnicas o las indicaciones para quien desarrolla la web, páginas ajustadas a las búsquedas que importan y, en el local, el perfil completo con categorías, servicios y un modo de pedir reseñas.",
          <>Los anuncios no forman parte de este servicio. Si quieres ver cómo pensar una inversión en Meta, está la guía <Link href="/blog/cuanto-invertir-meta-ads">cuánto invertir en Meta Ads</Link>. Para hablar del SEO, escribe desde <Link href="/about">la página del estudio</Link> o mira cómo se arma un plan en <Link href="/pricing">precios</Link>.</>,
        ]}
      />

      <SeoFaq title="Preguntas frecuentes" items={SEO_FAQ} />

      <SeoRelated
        title="Sigue por aquí"
        links={[
          { href: "/seo/tecnico", label: "SEO técnico" },
          { href: "/seo/local", label: "SEO local" },
          { href: "/seo/on-page", label: "SEO on-page y contenido" },
          { href: "/blog/seo-tecnico-errores", label: "Errores de SEO técnico que frenan una web" },
          { href: "/blog/seo-local-google-maps-ia", label: "SEO local en Google Maps y en respuestas de IA" },
          { href: "/projects", label: "Proyectos del estudio" },
          { href: "/about", label: "El estudio" },
        ]}
      />

      {/* CTA */}
      <section style={{ background: "#010E25", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            ¿Tu web aparece cuando te buscan?
          </h2>
          <p style={{ fontSize: 16, color: "#C8C5BF", marginBottom: 32, lineHeight: 1.6 }}>
            Revisamos tu sitio gratis y te decimos qué está bloqueando tu visibilidad.
          </p>
          <a
            href={waLink("Hola, quiero una auditoría SEO gratis de mi web")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "16px 32px", borderRadius: 999, fontSize: 16, fontWeight: 700, textDecoration: "none" }}
          >
            Pedir auditoría gratis →
          </a>
        </div>
      </section>
    </MarketingLayout>
  )
}
