import { getPost, type BlogPost } from "@/data/blog"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.clickonversion.com"

/** Languages the document shell can render. New article languages need a root layout. */
export type HtmlLang = NonNullable<BlogPost["lang"]>

export const PT_BLOG_REWRITE_HEADER = "x-ck-pt-blog"

const PUBLIC_BLOG_POST = /^\/blog\/([^/]+)\/?$/
const INTERNAL_PT_BLOG_POST = /^\/pt-br\/blog\/([^/]+)\/?$/

function decodeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

/** Public `/blog/:slug` when the path is one, otherwise null. */
export function blogSlugFromPath(pathname: string): string | null {
  const match = pathname.match(PUBLIC_BLOG_POST)
  return match ? decodeSlug(match[1]) : null
}

/**
 * Internal path rendered by the pt-BR root layout.
 * Null for Spanish articles and for every other route, so the public URL stays `/blog/:slug`.
 */
export function ptBlogInternalPath(pathname: string): string | null {
  const slug = blogSlugFromPath(pathname)
  if (!slug) return null
  const post = getPost(slug)
  if (post?.lang !== "pt-BR") return null
  return `/pt-br/blog/${slug}`
}

/** Public article URL for a direct hit on the internal pt-BR path. */
export function publicPathForPtBlog(pathname: string): string | null {
  const match = pathname.match(INTERNAL_PT_BLOG_POST)
  if (!match) return null
  return `/blog/${decodeSlug(match[1])}`
}

/** Document language for a public pathname, taken from the article's `lang` field. */
export function htmlLangForPathname(pathname: string): HtmlLang {
  const slug = blogSlugFromPath(pathname)
  if (!slug) return "es"
  return getPost(slug)?.lang ?? "es"
}

/**
 * hreflang map for an article. Includes the article itself, its translations,
 * and x-default pointing at the Spanish URL when one exists.
 */
export function languageAlternates(post: BlogPost): Record<string, string> | undefined {
  if (!post.translations) return undefined
  const lang = post.lang ?? "es"
  const map: Record<string, string> = { [lang]: `${siteUrl}/blog/${post.slug}` }
  for (const [l, slug] of Object.entries(post.translations)) if (slug) map[l] = `${siteUrl}/blog/${slug}`
  map["x-default"] = map.es ?? map[lang]
  return map
}
