import type { MetadataRoute } from "next"
import { APPS } from "@/data/apps"
import { POSTS } from "@/data/blog"
import { REDIRECTED_SERVICE_SLUGS, services } from "@/data/services"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const appEntries: MetadataRoute.Sitemap = APPS
    .filter((app) => app.status === "live" || app.status === "beta" || app.status === "waitlist")
    .map((app) => ({
      url: `${siteUrl}/apps/${app.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))

  // Pillar pages already listed below replace these /servicios/* URLs (they 308).
  const serviceEntries: MetadataRoute.Sitemap = services
    .filter((s) => !REDIRECTED_SERVICE_SLUGS.has(s.slug))
    .map((s) => ({
      url: `${siteUrl}/servicios/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    }))

  // Fase 2 pillar pages
  const phase2: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/automatizacion-con-ia`,                        lastModified: new Date(), changeFrequency: "monthly", priority: 1.0 },
    { url: `${siteUrl}/automatizacion-con-ia/trabajadores-de-ia`,     lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/automatizacion-con-ia/panel-de-operaciones`,   lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/automatizacion-con-ia/contabilidad`,           lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/automatizacion-con-ia/operaciones`,            lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/automatizacion-con-ia/atencion-whatsapp`,      lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/automatizacion-con-ia/marketing`,              lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/seo`,                                          lastModified: new Date(), changeFrequency: "monthly", priority: 1.0 },
    { url: `${siteUrl}/seo/tecnico`,                                  lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/seo/local`,                                    lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/seo/on-page`,                                  lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/publicidad/meta-ads`,                          lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/publicidad/google-ads`,                        lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/publicidad/api-de-conversiones`,               lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/projects`,                                     lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ]

  return [
    { url: siteUrl,               lastModified: new Date(), changeFrequency: "weekly",  priority: 1.0 },
    // Fase 2 pillar pages rank above legacy /servicios
    ...phase2,
    { url: `${siteUrl}/pricing`,  lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/apps`,     lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    ...appEntries,
    { url: `${siteUrl}/about`,    lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/about/arnaldo`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/about/yoli`,    lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/about/abisai`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/blog`,     lastModified: new Date(), changeFrequency: "weekly",  priority: 0.7 },
    ...POSTS.filter((p) => p.published).map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: new Date(p.updated ?? p.date), changeFrequency: "monthly" as const, priority: 0.7 })),
    // Service pages that still respond 200. Redirected slugs are omitted.
    { url: `${siteUrl}/servicios`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    ...serviceEntries,
  ]
}
