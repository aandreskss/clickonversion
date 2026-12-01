import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/seo/local`

export const metadata: Metadata = {
  title: { absolute: "SEO local y Google Business Profile | ClicKonversion" },
  description:
    "Aparece cuando buscan tu servicio cerca. Optimizamos tu ficha de Google y tu sitio para búsquedas locales en LATAM.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO local: aparece cuando te buscan cerca",
    description:
      "Aparece cuando buscan tu servicio cerca. Optimizamos tu ficha de Google y tu sitio para búsquedas locales en LATAM.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "SEO", item: "/seo" }, { name: "SEO local" }]} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        / <Link href="/seo" style={{ color: "#FE5C02", textDecoration: "none" }}>SEO</Link>{" "}
        / SEO local
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#D3F2E3", marginBottom: 20 }}>
            SEO local
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Cuando alguien busca lo tuyo cerca, que te encuentren a ti
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Optimizamos tu ficha de Google Business Profile, tus páginas de ubicación y las citas locales para que
            aparezcas en el mapa y en los resultados cuando el cliente está listo para contratar.
          </p>
          <a
            href={waLink("Hola, quiero mejorar mi SEO local")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Revisar mi SEO local →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué hacemos</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "Google Business Profile", body: "Optimizamos categorías, fotos, horarios, preguntas y respuestas, y las reseñas para aparecer en el map pack." },
              { title: "Páginas de ubicación", body: "Creamos o mejoramos las páginas de tu sitio para cada ciudad o zona de servicio, con contenido localizado." },
              { title: "Consistencia de datos (NAP)", body: "Nombre, dirección y teléfono iguales en todas las plataformas. Un dato distinto baja tu posición local." },
              { title: "Reseñas y reputación", body: "Sistema para solicitar reseñas a tus clientes satisfechos y respuesta estratégica a las negativas." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#D3F2E3", borderRadius: 20, padding: "24px 20px" }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#010E25", marginBottom: 10 }}>{t.title}</h3>
                <p style={{ fontSize: 13, color: "#3A3B40", lineHeight: 1.6 }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#010E25", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            ¿Sales en el mapa cuando te buscan?
          </h2>
          <a
            href={waLink("Hola, quiero mejorar mi presencia en Google Maps")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Hablemos →
          </a>
          <p style={{ marginTop: 20 }}>
            <Link href="/seo" style={{ color: "#C8C5BF", fontSize: 13, textDecoration: "underline" }}>← Volver a SEO</Link>
          </p>
        </div>
      </section>
    </MarketingLayout>
  )
}
