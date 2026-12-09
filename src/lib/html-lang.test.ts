import { describe, expect, it } from "vitest"
import { getPost } from "@/data/blog"
import { htmlLangForPathname, languageAlternates, ptBlogInternalPath, publicPathForPtBlog } from "@/lib/html-lang"

const site = "https://www.clickonversion.com"

describe("article language", () => {
  it("uses the post lang field for the document language", () => {
    expect(htmlLangForPathname("/blog/api-de-conversoes-meta")).toBe("pt-BR")
    expect(htmlLangForPathname("/blog/api-de-conversiones-meta")).toBe("es")
    expect(htmlLangForPathname("/seo/tecnico")).toBe("es")
    expect(htmlLangForPathname("/blog/no-existe")).toBe("es")
  })

  it("rewrites only published Portuguese articles to the pt-BR root layout", () => {
    expect(ptBlogInternalPath("/blog/api-de-conversoes-meta")).toBe("/pt-br/blog/api-de-conversoes-meta")
    expect(ptBlogInternalPath("/blog/api-de-conversoes-meta/")).toBe("/pt-br/blog/api-de-conversoes-meta")
    expect(ptBlogInternalPath("/blog/api-de-conversiones-meta")).toBeNull()
    expect(publicPathForPtBlog("/pt-br/blog/api-de-conversoes-meta")).toBe("/blog/api-de-conversoes-meta")
  })

  it("keeps reciprocal hreflang with x-default on the Spanish article", () => {
    const es = getPost("api-de-conversiones-meta")
    const pt = getPost("api-de-conversoes-meta")
    expect(es).toBeDefined()
    expect(pt).toBeDefined()
    const esAlt = languageAlternates(es!)
    const ptAlt = languageAlternates(pt!)
    expect(esAlt).toEqual({
      es: `${site}/blog/api-de-conversiones-meta`,
      "pt-BR": `${site}/blog/api-de-conversoes-meta`,
      "x-default": `${site}/blog/api-de-conversiones-meta`,
    })
    expect(ptAlt).toEqual({
      "pt-BR": `${site}/blog/api-de-conversoes-meta`,
      es: `${site}/blog/api-de-conversiones-meta`,
      "x-default": `${site}/blog/api-de-conversiones-meta`,
    })
  })
})
