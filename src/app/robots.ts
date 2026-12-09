import type { MetadataRoute } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          // Fase 2 pillar pages
          "/automatizacion-con-ia",
          "/automatizacion-con-ia/",
          "/seo",
          "/seo/",
          "/publicidad",
          "/publicidad/",
          "/projects",
          // Legacy
          "/servicios",
          "/servicios/",
          "/pricing",
          "/apps",
          "/apps/synclead",
          "/about",
          "/about/arnaldo",
          "/blog",
          "/blog/",
        ],
        // /app, /admin, /portal and /login are NOT disallowed on purpose: they send
        // noindex (metadata + X-Robots-Tag). A robots.txt block would stop Google from
        // seeing that noindex and keep already-discovered URLs in the index.
        disallow: [
          "/api/",
          "/thank-you",
          "/cleaning",
          "/onboarding/",
          "/checkout/",
          "/book/",
          "/catalog/",
          // Internal render path for Portuguese articles. The public URL is /blog/:slug.
          "/pt-br/",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
