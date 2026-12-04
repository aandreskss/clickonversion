export type BlogCategory = "SEO" | "ADS" | "IA" | "CHAT" | "DEV" | "TRACKING"

export interface BlogPost {
  slug: string
  cat: BlogCategory
  title: string
  excerpt: string
  readMin: number
  author: string
  /** ISO yyyy-mm-dd. Solo los posts con `published: true` tienen página propia. */
  date: string
  /** ISO yyyy-mm-dd of the last substantial update (dateModified / sitemap lastmod). */
  updated?: string
  /** Content language. Defaults to Spanish; non-Spanish posts are hidden from the Spanish blog list. */
  lang?: "es" | "pt-BR"
  /** Slug of the same article in other languages, for hreflang. */
  translations?: Partial<Record<"es" | "pt-BR", string>>
  published: boolean
  cover: { bg: string; fg: string; glyph: string }
  /** `href` overrides `servicePublicPath(slug)` (e.g. a hub anchor when there is no dedicated page). */
  relatedService: { slug: string; name: string; desc: string; href?: string }
}

export const POSTS: BlogPost[] = [
  {
    slug: "api-de-conversiones-meta",
    cat: "TRACKING",
    title: "API de conversiones de Meta (CAPI): qué es y cómo configurarla",
    excerpt: "Por qué el píxel solo ya no alcanza, las 3 formas de instalar la Conversions API (CAPI) en Meta Ads, cómo evitar eventos duplicados y cómo comprobar que el píxel y la API de conversiones llegan bien.",
    readMin: 11,
    author: "Arnaldo Casadiego",
    date: "2026-11-04",
    updated: "2026-12-04",
    published: true,
    translations: { "pt-BR": "api-de-conversoes-meta" },
    cover: { bg: "#010E25", fg: "#FFFFFF", glyph: "[CAPI]" },
    relatedService: { slug: "configuracion-api-de-conversiones", name: "API de conversiones y medición", desc: "Instalamos la API de conversiones, deduplicamos eventos y verificamos que todo llega correctamente a Meta." },
  },
  {
    slug: "conversiones-offline-meta",
    cat: "TRACKING",
    title: "Conversiones offline en Meta: cómo enviar las ventas de WhatsApp, tienda o CRM",
    excerpt: "La antigua API offline ya no existe. Cómo enviar hoy las ventas que cierras por WhatsApp, en tu local o en el CRM para que tus anuncios aprendan de compras reales.",
    readMin: 8,
    author: "Arnaldo Casadiego",
    date: "2026-11-30",
    published: true,
    cover: { bg: "#D3F2E3", fg: "#010E25", glyph: "[OFFLINE]" },
    relatedService: { slug: "configuracion-api-de-conversiones", name: "API de conversiones y medición", desc: "Conectamos tu CRM o tu WhatsApp con Meta para que tus campañas optimicen con ventas reales." },
  },
  {
    slug: "api-conversiones-shopify-woocommerce",
    cat: "TRACKING",
    title: "API de conversiones en Shopify y WooCommerce: cómo activarla sin duplicar eventos",
    excerpt: "Paso a paso para activar la API de conversiones de Meta en Shopify y en WooCommerce, y cómo evitar el error más común: el doble píxel.",
    readMin: 7,
    author: "Arnaldo Casadiego",
    date: "2026-11-30",
    published: true,
    cover: { bg: "#FFDCC7", fg: "#010E25", glyph: "[TIENDA]" },
    relatedService: { slug: "configuracion-api-de-conversiones", name: "API de conversiones y medición", desc: "Revisamos tu tienda, limpiamos píxeles duplicados y dejamos la API de conversiones bien conectada." },
  },
  {
    slug: "conversiones-mejoradas-google-ads",
    cat: "TRACKING",
    title: "Conversiones mejoradas de Google Ads: qué son y cómo activarlas",
    excerpt: "Cómo recuperar las conversiones que pierde la etiqueta de Google, qué cambió con la unificación para web y leads, y cómo importar ventas cerradas con Data Manager.",
    readMin: 7,
    author: "Arnaldo Casadiego",
    date: "2026-11-30",
    published: true,
    cover: { bg: "#D6EBFF", fg: "#010E25", glyph: "[GADS]" },
    relatedService: { slug: "configuracion-api-de-conversiones", name: "API de conversiones y medición", desc: "Configuramos conversiones, conversiones mejoradas y GA4 para que Google Ads optimice con datos reales." },
  },
  {
    slug: "meta-no-registra-conversiones",
    cat: "TRACKING",
    title: "Por qué Meta no registra mis conversiones (y cómo arreglarlo)",
    excerpt: "Las 8 causas más comunes por las que tus ventas no aparecen en Meta Ads, o aparecen duplicadas, y cómo revisarlas en el Administrador de eventos.",
    readMin: 7,
    author: "Arnaldo Casadiego",
    date: "2026-11-30",
    published: true,
    cover: { bg: "#010E25", fg: "#FFFFFF", glyph: "[?!]" },
    relatedService: { slug: "configuracion-api-de-conversiones", name: "API de conversiones y medición", desc: "Revisamos tu píxel, tu API de conversiones y tus campañas, y te decimos exactamente qué falla." },
  },
  {
    slug: "seo-local-google-maps-ia",
    cat: "SEO",
    title: "SEO local: cómo aparecer en Google Maps y en las respuestas de IA",
    excerpt: "Google Business, reseñas, citas locales y contenido que los asistentes de IA pueden citar.",
    readMin: 8,
    author: "Arnaldo Casadiego",
    date: "2026-11-05",
    published: true,
    cover: { bg: "#D6EBFF", fg: "#010E25", glyph: "[MAPS]" },
    relatedService: { slug: "local-seo", name: "SEO local y Google Maps", desc: "Posicionamos tu negocio en Google Maps y en las búsquedas locales de tu ciudad o región." },
  },
  {
    slug: "cuanto-invertir-meta-ads",
    cat: "ADS",
    title: "Cuánto invertir en Meta Ads si estás empezando (y cómo saber si funciona)",
    excerpt: "Cómo definir un presupuesto de prueba, qué medir la primera semana y cuándo escalar.",
    readMin: 7,
    author: "ClicKonversion",
    date: "2026-11-06",
    published: true,
    cover: { bg: "#FFDCC7", fg: "#010E25", glyph: "[$/DÍA]" },
    relatedService: { slug: "meta-ads", name: "Meta Ads", desc: "Gestionamos tus campañas de Meta Ads con reporte semanal y creativos que convierten." },
  },
  {
    slug: "agentes-ia-whatsapp",
    cat: "IA",
    title: "Agentes de IA para WhatsApp: qué pueden hacer por tu negocio",
    excerpt: "Qué preguntas puede responder un agente, cuándo debe pasar a una persona y cómo empezar.",
    readMin: 6,
    author: "ClicKonversion",
    date: "2026-11-10",
    published: true,
    cover: { bg: "#E4DEFF", fg: "#010E25", glyph: "[24/7]" },
    relatedService: { slug: "ai-agents", name: "Agentes de IA para WhatsApp", desc: "Activamos un agente que responde 24/7, califica leads y te pasa el cliente listo para cerrar." },
  },
  {
    slug: "landing-page-o-pagina-web",
    cat: "DEV",
    title: "Landing page o página web: cuál necesitas para vender más",
    excerpt: "Las diferencias reales, cuándo conviene cada una y qué debe tener una landing que convierte.",
    readMin: 6,
    author: "ClicKonversion",
    date: "2026-11-11",
    published: true,
    cover: { bg: "#FFF8F0", fg: "#010E25", glyph: "[LANDING]" },
    relatedService: { slug: "web-development", href: "/servicios#dev", name: "Desarrollo web", desc: "Diseñamos y desarrollamos tu web o landing optimizada para convertir visitas en clientes." },
  },
  {
    slug: "pixel-de-tiktok",
    cat: "TRACKING",
    title: "Píxel de TikTok: cómo instalarlo y qué eventos medir",
    excerpt: "Instalación, eventos estándar recomendados y cómo comprobar que llegan bien.",
    readMin: 7,
    author: "ClicKonversion",
    date: "2026-11-12",
    published: true,
    cover: { bg: "#FE5C02", fg: "#010E25", glyph: "[PIXEL]" },
    relatedService: { slug: "configuracion-api-de-conversiones", name: "API de conversiones y medición", desc: "Instalamos el píxel de TikTok, configuramos los eventos clave y verificamos que llegan correctamente." },
  },
  {
    slug: "seo-tecnico-errores",
    cat: "SEO",
    title: "SEO técnico: los errores más comunes que frenan tu web",
    excerpt: "Velocidad, indexación, enlaces rotos y datos estructurados: qué revisar primero.",
    readMin: 9,
    author: "Arnaldo Casadiego",
    date: "2026-11-13",
    published: true,
    cover: { bg: "#D6EBFF", fg: "#010E25", glyph: "[404]" },
    relatedService: { slug: "technical-seo", name: "SEO técnico", desc: "Auditamos y corregimos los errores técnicos que frenan tu posicionamiento en Google." },
  },
  {
    slug: "whatsapp-business-crm",
    cat: "CHAT",
    title: "WhatsApp Business y CRM: cómo no perder ni un cliente",
    excerpt: "Etiquetas, respuestas rápidas y etapas de venta para que ningún mensaje se quede sin respuesta.",
    readMin: 5,
    author: "ClicKonversion",
    date: "2026-11-14",
    published: true,
    cover: { bg: "#D3F2E3", fg: "#010E25", glyph: "[CRM]" },
    relatedService: { slug: "whatsapp-business", name: "WhatsApp Business y CRM", desc: "Montamos tu sistema de atención: WhatsApp Business API, etiquetas, respuestas automáticas y CRM." },
  },
  {
    slug: "api-de-conversoes-meta",
    lang: "pt-BR",
    translations: { es: "api-de-conversiones-meta" },
    cat: "TRACKING",
    title: "API de Conversões da Meta: o que é e como configurar passo a passo",
    excerpt: "Por que só o pixel não basta, as 3 formas de instalar a API de Conversões, como evitar eventos duplicados, quais dados enviar e como verificar se tudo chega bem.",
    readMin: 11,
    author: "Arnaldo Casadiego",
    date: "2026-11-30",
    published: true,
    cover: { bg: "#010E25", fg: "#FFFFFF", glyph: "[CAPI]" },
    relatedService: { slug: "configuracion-api-de-conversiones", name: "API de Conversões e mensuração", desc: "Instalamos a API de Conversões, desduplicamos eventos e verificamos que tudo chega corretamente à Meta." },
  },
]

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug && p.published)
}

export function formatDate(iso: string, lang: "es" | "pt-BR" = "es") {
  if (!iso) return lang === "pt-BR" ? "Em breve" : "Próximamente"
  return new Date(iso + "T12:00:00Z").toLocaleDateString(lang, { day: "numeric", month: "short", year: "numeric" })
}

/** Posts shown in the Spanish blog index and related lists. */
export function isSpanish(post: BlogPost) {
  return (post.lang ?? "es") === "es"
}
