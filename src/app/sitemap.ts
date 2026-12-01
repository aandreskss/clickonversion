import type { MetadataRoute } from "next"
import { APPS } from "@/data/apps"
import { POSTS } from "@/data/blog"
import { PROJECTS } from "@/data/portfolio"
import { services } from "@/data/services"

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

  const PRIMARY_SLUGS = new Set([
    "seo", "local-seo", "technical-seo",
    "meta-ads", "google-ads", "tiktok-ads", "configuracion-api-de-conversiones",
    "ai-agents", "whatsapp-business",
  ])

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${siteUrl}/servicios/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: PRIMARY_SLUGS.has(s.slug) ? 0.9 : 0.6,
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
    { url: `${siteUrl}/casos`,                                        lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ]

  return [
    { url: siteUrl,               lastModified: new Date(), changeFrequency: "weekly",  priority: 1.0 },
    // Fase 2 pillar pages rank above legacy /servicios
    ...phase2,
    { url: `${siteUrl}/pricing`,  lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/casos`,    lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/apps`,     lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    ...appEntries,
    { url: `${siteUrl}/about`,    lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/about/arnaldo`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/about/yoli`,    lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/about/abisai`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/blog`,     lastModified: new Date(), changeFrequency: "weekly",  priority: 0.7 },
    ...POSTS.filter((p) => p.published).map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: new Date(p.updated ?? p.date), changeFrequency: "monthly" as const, priority: 0.7 })),
    // Legacy service pages (redirected, low priority)
    { url: `${siteUrl}/servicios`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    ...serviceEntries.map((e) => ({ ...e, priority: 0.3 })),
  ]
}
