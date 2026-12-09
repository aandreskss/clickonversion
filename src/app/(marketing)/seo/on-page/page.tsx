import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import { FaqJsonLd, SeoFaq, SeoList, SeoProse, SeoRelated, SeoSteps, type FaqItem } from "@/components/seo/landing-sections"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/seo/on-page`

export const metadata: Metadata = {
  title: { absolute: "SEO on-page y contenido que posiciona | ClicKonversion" },
  description:
    "Páginas y artículos optimizados para Google y ChatGPT. Contenido que responde lo que tu cliente busca y lleva a una acción.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO on-page: que tus páginas posicionen y conviertan",
    description:
      "Páginas y artículos optimizados para Google y ChatGPT. Contenido que responde lo que tu cliente busca y lleva a una acción.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const ON_PAGE_FAQ: FaqItem[] = [
  {
    q: "¿Tengo que abrir un blog?",
    a: "No siempre. A veces basta con mejorar las páginas de servicios y de categorías. El blog entra cuando hay preguntas que esas páginas no deben responder. Lo decide la investigación de búsquedas, no la costumbre de publicar por publicar.",
  },
  {
    q: "¿Esto hace que la marca aparezca en ChatGPT o en los AI Overviews?",
    a: "La base es la misma que usa Google: una página que responde con claridad, está enlazada desde el resto del sitio y el buscador ya entiende. No es un canal aparte y no es un resultado que se pueda prometer.",
  },
  {
    q: "¿En qué se diferencia del SEO técnico?",
    a: "El técnico revisa que Google pueda rastrear e indexar el sitio. El on-page revisa que cada página hable de la búsqueda correcta, con un título, un texto y unos enlaces que coinciden. Sin lo técnico, el contenido se publica a ciegas. Sin lo on-page, una web rápida puede no responder ninguna búsqueda.",
  },
  {
    q: "¿El texto se trabaja para Venezuela y para otros países?",
    a: "Sí. Miramos cómo se nombra el servicio en español de Venezuela, del resto de LATAM y de España. La misma oferta no se busca con la misma frase en todos los mercados, y mezclarlas en una sola página suele dejarla floja para todos.",
  },
  {
    q: "¿Garantizan la primera posición por una palabra?",
    a: "No. Las posiciones las decide Google. Entregamos el mapa de búsquedas, las páginas trabajadas y el criterio de qué mirar después: si la URL aparece para esa búsqueda y si recibe clics.",
  },
]

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "SEO", item: "/seo" }, { name: "On-page y contenido" }]} />
      <FaqJsonLd items={ON_PAGE_FAQ} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        / <Link href="/seo" style={{ color: "#FE5C02", textDecoration: "none" }}>SEO</Link>{" "}
        / On-page y contenido
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFDCC7", marginBottom: 20 }}>
            SEO on-page y contenido
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Que tus páginas posicionen y conviertan
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Optimizamos cada página para las búsquedas que hacen tus clientes. Y creamos artículos y guías que posicionan
            en Google y aparecen en las respuestas de ChatGPT — con CTAs que llevan a WhatsApp.
          </p>
          <a
            href={waLink("Hola, quiero mejorar el SEO on-page de mi web")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Ver cómo lo hacemos →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué incluye</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "Investigación de palabras clave", body: "Encontramos qué buscan exactamente tus clientes en LATAM y España, con volumen real y dificultad." },
              { title: "Optimización de páginas existentes", body: "Titles, H1, meta descriptions, contenido y enlazado interno ajustados para cada búsqueda objetivo." },
              { title: "Artículos y guías para el blog", body: "Contenido que responde las preguntas de tu cliente, posiciona en Google y aparece en AI Overviews." },
              { title: "Enlazado interno estratégico", body: "Conectamos tus páginas para que la autoridad fluya hacia las más importantes y el usuario navegue mejor." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#FFDCC7", borderRadius: 20, padding: "24px 20px" }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#010E25", marginBottom: 10 }}>{t.title}</h3>
                <p style={{ fontSize: 13, color: "#3A3B40", lineHeight: 1.6 }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SeoProse
        title="Para quién es"
        paragraphs={[
          "Es para negocios cuyas páginas de servicio, categorías o artículos no responden la búsqueda con la que quieren que los encuentren. La web existe, a veces hasta se ve bien, pero el título, el encabezado y el texto hablan de otra cosa, o hablan de todo a la vez.",
          "También encaja cuando se publica sin un mapa de temas y varias URLs compiten por la misma frase. En ese caso no hace falta más contenido: hace falta decidir qué página responde qué búsqueda y enlazar el resto hacia ella.",
        ]}
      />

      <SeoSteps
        title="Cómo es el proceso"
        intro="Partimos de lo que vendes y de las páginas que ya tienes. El texto nuevo solo aparece cuando ninguna URL actual responde esa búsqueda."
        steps={[
          { title: "Qué vendes y dónde", body: "Anotamos la oferta, las ciudades o países que atiendes y las páginas que hoy deberían traer esa visita: servicios, categorías, fichas o artículos." },
          { title: "Mapa de búsquedas", body: "Reunimos las frases con las que un cliente pediría el servicio en LATAM y en España, y las separamos por intención: informarse, comparar o pedir el trabajo." },
          { title: "Páginas que ya existen", body: "Ajustamos title, H1, descripción, encabezados y el cuerpo de las URLs prioritarias para que coincidan con una búsqueda, no con cinco." },
          { title: "Lo que falta", body: "Si el mapa muestra preguntas que ninguna página tuya responde, proponemos artículos o guías. Cada uno cierra con un paso claro, por ejemplo escribir por WhatsApp." },
          { title: "Enlaces internos", body: "Conectamos las páginas entre sí para que la más importante reciba enlaces del resto del sitio y la persona encuentre el siguiente paso sin perderse." },
        ]}
      />

      <SeoList
        title="Qué se entrega"
        intro="El entregable es un mapa y páginas que se pueden publicar, no una lista de palabras sueltas."
        tone="peach"
        items={[
          "Mapa de búsquedas cruzado con las URLs que ya tienes y con las que faltan.",
          "Páginas ajustadas, o el texto listo para que lo publique quien edita la web.",
          "Propuesta de artículos solo cuando el mapa lo pide, con el ángulo de cada uno.",
          "Esquema de enlaces internos: desde qué página hacia cuál, y con qué ancla.",
          "Recomendación de datos estructurados cuando la página es una guía con preguntas.",
        ]}
      />

      <SeoProse
        title="Qué hace falta antes"
        tone="white"
        paragraphs={[
          <>El on-page no arregla un sitio que Google no puede leer. Si hay páginas bloqueadas, canónicas mal puestas o una web que el buscador no rastrea, eso se ve primero en el <Link href="/seo/tecnico">SEO técnico</Link>. Publicar encima de ese problema es gastar el texto.</>,
          <>Si vendes en una ciudad y la visita llega por el mapa, el Perfil de Empresa se trabaja en el <Link href="/seo/local">SEO local</Link>. El on-page cubre la página del sitio que debe acompañar a ese perfil, no el perfil en sí. Puedes escribirnos desde <Link href="/about">la página del estudio</Link> o ver cómo se arma un plan en <Link href="/pricing">precios</Link>.</>,
        ]}
      />

      <SeoFaq title="Preguntas frecuentes" items={ON_PAGE_FAQ} />

      <SeoRelated
        title="Sigue por aquí"
        links={[
          { href: "/seo/tecnico", label: "SEO técnico y auditoría" },
          { href: "/seo/local", label: "SEO local y Google Maps" },
          { href: "/blog/seo-tecnico-errores", label: "Errores técnicos que frenan una web" },
          { href: "/blog/seo-local-google-maps-ia", label: "Cómo aparecer en Google Maps y en respuestas de IA" },
          { href: "/seo", label: "Los tres pilares del SEO" },
          { href: "/blog", label: "Blog" },
          { href: "/about", label: "El estudio" },
        ]}
      />

      <section style={{ background: "#010E25", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            ¿Tus páginas de servicio posicionan para lo que cobras?
          </h2>
          <a
            href={waLink("Hola, quiero revisar el SEO on-page de mis páginas")}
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
