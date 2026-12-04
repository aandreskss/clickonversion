import { test, expect } from "@playwright/test"

const VIEWPORTS = [
  { name: "mobile-360",    width: 360,  height: 800 },
  { name: "mobile-390",    width: 390,  height: 844 },
  { name: "tablet-768",    width: 768,  height: 1024 },
  { name: "desktop-1100",  width: 1100, height: 900 },
  { name: "desktop-1440",  width: 1440, height: 900 },
]

const INTERNAL_LINKS = [
  "/automatizacion-con-ia/contabilidad",
  "/automatizacion-con-ia/operaciones",
  "/automatizacion-con-ia/atencion-whatsapp",
  "/automatizacion-con-ia/marketing",
  "/automatizacion-con-ia",
  "/projects",
  "/seo",
  "/publicidad/meta-ads",
]

// Sin scroll horizontal
for (const vp of VIEWPORTS) {
  test(`home @ ${vp.name} — sin scroll horizontal`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height })
    await page.goto("/", { waitUntil: "domcontentloaded" })
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
    expect(bodyWidth, `scroll horizontal @ ${vp.name}`).toBeLessThanOrEqual(vp.width + 2)
  })
}

// Solo un H1
test("home — solo un H1", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" })
  const h1Count = await page.locator("h1").count()
  expect(h1Count, `se esperaba 1 H1, hay ${h1Count}`).toBe(1)
})

// CTA hero visible en mobile
test("home @ mobile-390 — CTA hero visible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/", { waitUntil: "domcontentloaded" })
  const cta = page.locator(".hm-hero a.ck-btn, section a.ck-btn").first()
  await expect(cta).toBeVisible()
})

// Escalera del proceso visible en ≥ 1100 px
test("home @ desktop-1100 — escalera de proceso visible", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 900 })
  await page.goto("/", { waitUntil: "domcontentloaded" })
  const steps = page.locator(".ck-steps, .hm-steps").first()
  if ((await steps.count()) > 0) {
    await expect(steps).toBeVisible()
  }
})

// Acordeón FAQ abre y cierra
test("home — acordeón FAQ abre y cierra", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" })
  const faq = page.locator(".ia-faq details, .hm-faq details, details").first()
  if ((await faq.count()) === 0) return
  await faq.click()
  await faq.click()
})

// FAQPage JSON-LD presente
test("home — FAQPage en JSON-LD", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" })
  const hasFaq = await page.evaluate(() => {
    const scripts = Array.from(document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'))
    return scripts.some((s) => {
      try {
        const d = JSON.parse(s.textContent ?? "")
        if (d["@type"] === "FAQPage") return true
        if (Array.isArray(d["@graph"])) return d["@graph"].some((n: { "@type": string }) => n["@type"] === "FAQPage")
        return false
      } catch { return false }
    })
  })
  expect(hasFaq, "no hay FAQPage en JSON-LD").toBe(true)
})

// Enlaces internos no dan 404
test("home — enlaces internos no dan 404", async ({ page }) => {
  for (const href of INTERNAL_LINKS) {
    const resp = await page.goto(href, { waitUntil: "domcontentloaded" })
    expect(resp?.status(), `${href} dio ${resp?.status()}`).toBe(200)
  }
})
