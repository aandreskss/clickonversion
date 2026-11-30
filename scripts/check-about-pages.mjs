/**
 * Quick Playwright check: no horizontal scroll at 360/390/768/1440px
 * on /about/yoli and /about/abisai.
 */
import { chromium } from "@playwright/test"

const BASE = "http://localhost:3001"
const PAGES = ["/about/yoli", "/about/abisai"]
const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
]

const browser = await chromium.launch()
let pass = true

for (const path of PAGES) {
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage()
    await page.setViewportSize(vp)
    await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded", timeout: 15000 })
    await page.waitForTimeout(500)

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth)
    const hasHScroll = scrollWidth > clientWidth + 2

    const status = hasHScroll ? "FAIL" : "OK"
    if (hasHScroll) pass = false
    console.log(`[${status}] ${path} @ ${vp.width}px — scrollWidth=${scrollWidth} clientWidth=${clientWidth}`)

    await page.close()
  }
}

await browser.close()

if (!pass) {
  console.error("\n⚠ Horizontal scroll detected on some viewports.")
  process.exit(1)
} else {
  console.log("\n✓ All viewports pass — no horizontal scroll.")
}
