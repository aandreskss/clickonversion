import type { Metadata } from "next"
import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { waLink } from "@/lib/whatsapp"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import { FaqJsonLd, SeoFaq, SeoList, SeoProse, SeoRelated, SeoSteps, type FaqItem } from "@/components/seo/landing-sections"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"
const url = `${siteUrl}/seo/tecnico`

export const metadata: Metadata = {
  title: { absolute: "SEO técnico y auditoría web | ClicKonversion" },
  description:
    "Velocidad, rastreo, Core Web Vitals, schema markup y estructura. La base técnica que Google necesita para indexarte y posicionarte.",
  alternates: { canonical: url },
  openGraph: {
    title: "SEO técnico: que Google pueda leer, rastrear e indexar tu web",
    description:
      "Velocidad, rastreo, Core Web Vitals, schema markup y estructura. La base técnica que Google necesita para indexarte y posicionarte.",
    url,
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const TECNICO_FAQ: FaqItem[] = [
  {
    q: "¿El SEO técnico reemplaza al contenido?",
    a: "No. Deja el sitio en condiciones de ser rastreado e indexado. Las páginas que responden lo que busca tu cliente se trabajan en el SEO on-page. Si la base técnica está mal, una página nueva tarda más en aparecer o no aparece.",
  },
  {
    q: "¿Es un trabajo de una vez o un seguimiento?",
    a: "La auditoría y las correcciones de ese momento son un trabajo puntual. La salud técnica cambia cuando publicas páginas, cambias de tema o instalas plugins, así que el seguimiento continuo forma parte de un plan mensual, no de la auditoría sola.",
  },
  {
    q: "¿Pueden garantizar la primera posición?",
    a: "No. Las posiciones las decide Google. Lo que queda por escrito es qué estaba impidiendo el rastreo o la indexación, qué se corrigió y cómo comprobarlo en Search Console.",
  },
  {
    q: "¿Sirve si la web está en WordPress, Shopify o Next.js?",
    a: "Sí. Revisamos WordPress, Webflow, Shopify, Next.js y sitios a medida. En sitios construidos con JavaScript nos fijamos en que el contenido que ve la persona también lo pueda leer el buscador.",
  },
  {
    q: "¿Qué relación tiene con el SEO local?",
    a: "El SEO local trabaja el Perfil de Empresa y las búsquedas de tu ciudad. El SEO técnico trabaja el sitio web. Un perfil completo y una web que Google no puede indexar no se ayudan. Muchos negocios necesitan los dos, y el texto de cada página se cubre en el on-page.",
  },
]

export default function Page() {
  return (
    <MarketingLayout active="seo-ads">
      <BreadcrumbJsonLd crumbs={[{ name: "Inicio", item: "/" }, { name: "SEO", item: "/seo" }, { name: "SEO técnico" }]} />
      <FaqJsonLd items={TECNICO_FAQ} />
      <nav aria-label="Ruta" style={{ padding: "16px 24px", fontSize: 13, color: "#666" }}>
        <Link href="/" style={{ color: "#FE5C02", textDecoration: "none" }}>Inicio</Link>{" "}
        / <Link href="/seo" style={{ color: "#FE5C02", textDecoration: "none" }}>SEO</Link>{" "}
        / SEO técnico
      </nav>

      <section style={{ background: "#010E25", padding: "80px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--ck-mono, monospace)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#D6EBFF", marginBottom: 20 }}>
            SEO técnico
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, color: "#FFF8F0", lineHeight: 1.15, marginBottom: 24 }}>
            Que Google pueda leer, rastrear e indexar tu web
          </h1>
          <p style={{ fontSize: 17, color: "#C8C5BF", lineHeight: 1.7, maxWidth: 560, marginBottom: 40 }}>
            Sin una base técnica correcta, el mejor contenido no posiciona. Auditamos tu sitio y corregimos todo lo
            que bloquea a Google para mostrarte.
          </p>
          <a
            href={waLink("Hola, quiero una auditoría SEO técnica de mi web")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#FE5C02", color: "#fff", padding: "14px 28px", borderRadius: 999, fontSize: 15, fontWeight: 700, textDecoration: "none" }}
          >
            Auditoría gratis →
          </a>
        </div>
      </section>

      <section style={{ background: "#FFF8F0", padding: "72px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#010E25", marginBottom: 32 }}>Qué revisamos y corregimos</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
            {[
              { title: "Velocidad y Core Web Vitals", body: "LCP, CLS, INP. Los indicadores que Google usa para saber si tu web le da buena experiencia al usuario." },
              { title: "Rastreo e indexación", body: "Robots.txt, sitemap, páginas bloqueadas, canónicas mal configuradas y errores de crawl." },
              { title: "Estructura y arquitectura", body: "URLs limpias, jerarquía de headings, enlaces internos y profundidad de navegación." },
              { title: "Schema markup y datos estructurados", body: "JSON-LD para que Google y ChatGPT entiendan quién eres, qué ofreces y dónde estás." },
            ].map((t) => (
              <div key={t.title} style={{ background: "#D6EBFF", borderRadius: 20, padding: "24px 20px" }}>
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
          "Es para negocios que ya tienen web y no aparecen como esperan, aunque hayan publicado páginas o artículos. Si Google no puede rastrear el sitio, leer el contenido o entender de qué trata cada URL, el resto del trabajo se queda corto.",
          "También encaja cuando la web creció sin orden (una tienda, varias secciones o un blog largo), cuando cambiaste de dominio o de plataforma, o cuando Search Console muestra páginas excluidas, errores de rastreo o canónicas que no reconoces.",
          "Si el arreglo lo tiene que hacer quien mantiene la web, entregamos la indicación lista para implementarla: qué archivo o ajuste, en qué URL y por qué. Si el cambio cabe en el alcance que acordamos, lo hacemos nosotros.",
        ]}
      />

      <SeoSteps
        title="Cómo es el proceso"
        intro="El orden importa: no tiene sentido redactar páginas nuevas encima de un sitio que Google no puede recorrer."
        steps={[
          { title: "Rastreo", body: "Recorremos el sitio como lo haría un buscador: URLs, códigos de respuesta, directivas, enlaces rotos y versiones duplicadas de la misma página." },
          { title: "Prioridad", body: "Ordenamos lo encontrado por impacto. Primero lo que impide indexar, después lo que confunde a Google (canónicas, duplicados, arquitectura) y al final lo que solo conviene mejorar." },
          { title: "Corrección", body: "Aplicamos los cambios o dejamos especificaciones concretas. Cubrimos velocidad y Core Web Vitals, rastreo, estructura de URLs y encabezados, y datos estructurados." },
          { title: "Validación", body: "Volvemos a revisar el sitio y miramos Search Console para comprobar que las correcciones quedaron hechas y que las páginas que deben indexarse están en el índice." },
        ]}
      />

      <SeoList
        title="Qué se entrega"
        intro="No es un informe genérico. Sales con una lista que se puede ejecutar, en el orden en que conviene hacerlo."
        items={[
          "Lista de problemas priorizada, con la URL y el motivo de cada uno.",
          "Indicaciones de corrección para velocidad, indexación, arquitectura y enlazado interno.",
          "Revisión de sitemap, robots.txt y canónicas, para que exista una sola versión de cada página.",
          "Revisión de datos estructurados (JSON-LD) para que el sitio explique quién eres, qué ofreces y dónde estás.",
          "Un plan de qué hacer primero y qué puede esperar, separado de la redacción de artículos.",
        ]}
      />

      <SeoProse
        title="Qué queda fuera"
        tone="white"
        paragraphs={[
          "La auditoría técnica no incluye escribir el blog ni las páginas de servicio. Ese trabajo es el SEO on-page: investigación de búsquedas, títulos, textos y enlaces entre páginas. Si lo necesitas, se cotiza aparte o dentro de un plan mensual.",
          <>El seguimiento mes a mes (volver a mirar Search Console, regresiones de velocidad, páginas nuevas bloqueadas) tampoco entra en la auditoría puntual. Si quieres mantener el sitio sano después de corregirlo, lo hablamos como acompañamiento. Los paquetes están en <Link href="/pricing">precios</Link> y el equipo, en <Link href="/about">la página del estudio</Link>.</>,
        ]}
      />

      <SeoFaq title="Preguntas frecuentes" items={TECNICO_FAQ} />

      <SeoRelated
        title="Sigue por aquí"
        links={[
          { href: "/seo/on-page", label: "SEO on-page y contenido" },
          { href: "/seo/local", label: "SEO local y Perfil de Empresa" },
          { href: "/blog/seo-tecnico-errores", label: "Los errores de SEO técnico más comunes" },
          { href: "/seo", label: "Los tres pilares del SEO" },
          { href: "/pricing", label: "Precios" },
          { href: "/about", label: "El estudio" },
        ]}
      />

      <section style={{ background: "#010E25", padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#FFF8F0", marginBottom: 16 }}>
            ¿Sabes qué está bloqueando tu indexación?
          </h2>
          <a
            href={waLink("Hola, quiero una auditoría SEO técnica")}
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
