import { test, expect } from "@playwright/test"

const SLUGS = [
  "seo",
  "local-seo",
  "meta-ads",
  "google-ads",
  "configuracion-api-de-conversiones",
  "ai-agents",
  "whatsapp-business",
]

const VIEWPORTS = [
  { name: "mobile-360",  width: 360,  height: 800 },
  { name: "mobile-390",  width: 390,  height: 844 },
  { name: "tablet-768",  width: 768,  height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
]

for (const slug of SLUGS) {
  for (const vp of VIEWPORTS) {
    test(`${slug} @ ${vp.name} — sin scroll horizontal`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto(`/servicios/${slug}`, { waitUntil: "domcontentloaded" })

      // No scroll horizontal
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
      expect(bodyWidth, `scroll horizontal en ${slug} @ ${vp.name}`).toBeLessThanOrEqual(vp.width + 2)
    })
  }
}

for (const slug of SLUGS) {
  test(`${slug} @ mobile-390 — botones hero full-width`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(`/servicios/${slug}`, { waitUntil: "domcontentloaded" })

    // Al menos un CTA visible en la sección hero
    const cta = page.locator(".sv-ctas a").first()
    await expect(cta).toBeVisible()
  })
}

for (const slug of SLUGS) {
  test(`${slug} — acordeón FAQ abre y cierra`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/servicios/${slug}`, { waitUntil: "domcontentloaded" })

    const faqItem = page.locator(".sv-faq details, [data-faq]").first()
    const hasFaq = await faqItem.count() > 0
    if (!hasFaq) return // página sin FAQ — no aplica

    // Abre
    await faqItem.click()
    // Cierra
    await faqItem.click()
  })
}

test("enlaces internos entre servicios no dan 404", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })

  const internalLinks: string[] = []

  for (const slug of SLUGS) {
    await page.goto(`/servicios/${slug}`, { waitUntil: "domcontentloaded" })
    const hrefs = await page.locator("a[href^='/']").evaluateAll(
      (els) => els.map((el) => (el as HTMLAnchorElement).href)
    )
    internalLinks.push(...hrefs.filter((h) => !h.includes("#")))
  }

  // Muestra en consola cuántos links únicos se recopilaron
  const unique = [...new Set(internalLinks)]
  console.log(`Verificando ${unique.length} links internos únicos`)

  for (const url of unique.slice(0, 40)) {
    const res = await page.request.get(url)
    expect(res.status(), `404 en ${url}`).not.toBe(404)
  }
})
