import { test, expect } from "@playwright/test"

const PAGES = [
  { slug: "callbell", prices: ["$199", "$399"] },
  { slug: "kommo",    prices: ["$249", "$500"] },
  { slug: "manychat", prices: ["$199", "$499"] },
]

const WIDTHS = [360, 390, 768, 1024, 1440]

for (const { slug, prices } of PAGES) {
  for (const w of WIDTHS) {
    test(`${slug} @ ${w}px — sin scroll horizontal`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 } })
      const page = await ctx.newPage()
      await page.goto(`/servicios/${slug}`)
      await page.waitForLoadState("load")
      const scrollW = await page.evaluate(() => document.documentElement.scrollWidth)
      expect(scrollW, `scrollWidth ${scrollW} > innerWidth ${w}`).toBeLessThanOrEqual(w + 2)
      await ctx.close()
    })

    test(`${slug} @ ${w}px — precios visibles`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 } })
      const page = await ctx.newPage()
      await page.goto(`/servicios/${slug}`)
      const body = await page.textContent("body")
      for (const p of prices) {
        expect(body ?? "", `precio ${p} no encontrado en ${slug}`).toContain(p)
      }
      await ctx.close()
    })
  }

  test(`${slug} — FAQ abre con click`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } })
    const page = await ctx.newPage()
    await page.goto(`/servicios/${slug}`)
    const details = page.locator("details").first()
    await details.click()
    const isOpen = await details.evaluate((el) => (el as HTMLDetailsElement).open)
    expect(isOpen).toBe(true)
    await ctx.close()
  })
}
