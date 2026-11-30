import type { MetadataRoute } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/servicios",
          "/servicios/",
          "/pricing",
          "/projects",
          "/projects/",
          "/apps",
          "/apps/synclead",
          "/about",
          "/about/arnaldo",
          "/blog",
          "/blog/",
          "/audit",
          "/resources",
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
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
