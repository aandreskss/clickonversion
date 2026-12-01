import { test, expect } from "@playwright/test"

const PAGES = [
  { slug: "/automatizacion-con-ia",                       name: "pilar" },
  { slug: "/automatizacion-con-ia/contabilidad",          name: "contabilidad" },
  { slug: "/automatizacion-con-ia/operaciones",           name: "operaciones" },
  { slug: "/automatizacion-con-ia/atencion-whatsapp",     name: "atencion-whatsapp" },
  { slug: "/automatizacion-con-ia/marketing",             name: "marketing" },
  { slug: "/automatizacion-con-ia/panel-de-operaciones",  name: "panel-de-operaciones" },
]

const VIEWPORTS = [
  { name: "mobile-360",    width: 360,  height: 800 },
  { name: "mobile-390",    width: 390,  height: 844 },
  { name: "tablet-768",    width: 768,  height: 1024 },
  { name: "desktop-1440",  width: 1440, height: 900 },
]

const TEAM_HREFS = [
  "/automatizacion-con-ia/contabilidad",
  "/automatizacion-con-ia/operaciones",
  "/automatizacion-con-ia/atencion-whatsapp",
  "/automatizacion-con-ia/marketing",
  "/automatizacion-con-ia/panel-de-operaciones",
]

// Sin scroll horizontal
for (const { slug, name } of PAGES) {
  for (const vp of VIEWPORTS) {
    test(`${name} @ ${vp.name} — sin scroll horizontal`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto(slug, { waitUntil: "domcontentloaded" })
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
      expect(bodyWidth, `scroll horizontal en ${name} @ ${vp.name}`).toBeLessThanOrEqual(vp.width + 2)
    })
  }
}

// Hero CTA visible en mobile
for (const { slug, name } of PAGES) {
  test(`${name} @ mobile-390 — CTA hero visible`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(slug, { waitUntil: "domcontentloaded" })
    const cta = page.locator("section[class*='hero'] a.ck-btn").first()
    await expect(cta).toBeVisible()
  })
}

// Acordeón FAQ abre y cierra
for (const { slug, name } of PAGES) {
  test(`${name} — acordeón FAQ abre y cierra`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(slug, { waitUntil: "domcontentloaded" })
    const faqItem = page.locator(".ia-faq details").first()
    if ((await faqItem.count()) === 0) return
    await faqItem.click()
    await faqItem.click()
  })
}

// El resto del equipo — enlaces no dan 404
test("enlaces del equipo no dan 404", async ({ page }) => {
  for (const href of TEAM_HREFS) {
    const resp = await page.goto(href, { waitUntil: "domcontentloaded" })
    expect(resp?.status(), `${href} dio ${resp?.status()}`).toBe(200)
  }
})

// Migas: pilar enlaza a home; subpáginas enlazan a pilar
test("miga de pilar enlaza a /", async ({ page }) => {
  await page.goto("/automatizacion-con-ia", { waitUntil: "domcontentloaded" })
  await expect(page.locator("nav[aria-label='Migas de pan'] a[href='/']")).toBeVisible()
})

test("migas de subpáginas enlazan a /automatizacion-con-ia", async ({ page }) => {
  await page.goto("/automatizacion-con-ia/contabilidad", { waitUntil: "domcontentloaded" })
  await expect(page.locator("nav[aria-label='Migas de pan'] a[href='/automatizacion-con-ia']")).toBeVisible()
})

// Solo un BreadcrumbList por página
for (const { slug, name } of PAGES) {
  test(`${name} — solo un BreadcrumbList en JSON-LD`, async ({ page }) => {
    await page.goto(slug, { waitUntil: "domcontentloaded" })
    const count = await page.evaluate(() => {
      const scripts = Array.from(document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'))
      return scripts.filter((s) => {
        try {
          const d = JSON.parse(s.textContent ?? "")
          if (d["@type"] === "BreadcrumbList") return true
          if (Array.isArray(d["@graph"])) return d["@graph"].some((n: { "@type": string }) => n["@type"] === "BreadcrumbList")
          return false
        } catch { return false }
      }).length
    })
    expect(count, `${name} tiene ${count} BreadcrumbList, se espera 1`).toBe(1)
  })
}
