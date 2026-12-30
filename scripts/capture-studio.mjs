// Takes the site's pictures of the Studio: the real Studio, from its own source, on the made-up
// project in studio-sample.mjs. No Gears server is needed or contacted.
//
//   npm run shots                 # the Studio at ../../Gears/src/Studio, with its packages installed
//   STUDIO_DIR=... npm run shots
//
// Playwright and Vite come from the Studio's own packages.
import { spawn } from "node:child_process"
import { mkdirSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { createServer } from "./studio-sample.mjs"

const here = path.dirname(fileURLToPath(import.meta.url))
const studio = path.resolve(
  process.env.STUDIO_DIR ?? path.join(here, "../../../Gears/src/Studio")
)
const out = path.join(here, "../public/studio")
const port = 5186
const base = `http://localhost:${port}`

const { chromium } = createRequire(path.join(studio, "package.json"))(
  "@playwright/test"
)

const shots = [
  {
    name: "model",
    path: "/projects/p1/model",
    async before(page) {
      await page.getByText("Job", { exact: true }).first().click()
      await page.getByText("Estimate", { exact: true }).first().click()
    },
  },
  {
    name: "page-builder",
    path: "/projects/p1/pages",
    ready: ".page-sheet [_echarts_instance_]",
    async before(page) {
      await page.getByLabel("Zoom").first().click()
      await page.getByRole("option", { name: "75%" }).click()
    },
  },
  {
    name: "app",
    path: "/projects/p1/app/development/Dispatch",
    ready: "[_echarts_instance_]",
  },
  {
    name: "pipeline",
    path: "/projects/p1/pipelines",
    async before(page) {
      await page.getByRole("button", { name: "ImportOldJobs" }).first().click()
      await page.locator(".vue-flow__node").first().waitFor()
    },
  },
]
const only = process.argv.slice(2)
const failed = []

mkdirSync(out, { recursive: true })
const vite = spawn(
  process.execPath,
  [
    path.join(studio, "node_modules/vite/bin/vite.js"),
    "--port",
    String(port),
    "--strictPort",
  ],
  { cwd: studio, stdio: "ignore" }
)
const stop = () => vite.kill()
process.on("exit", stop)

for (let i = 0; ; i++) {
  if (
    await fetch(base).then(
      (r) => r.ok,
      () => false
    )
  )
    break
  if (i > 60 || vite.exitCode !== null)
    throw new Error(`The Studio's dev server didn't start on port ${port}.`)
  await new Promise((r) => setTimeout(r, 500))
}

const answer = createServer(studio)
const browser = await chromium.launch()
try {
  // Both modes at once: each has a browser context of its own.
  const take = async (mode) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
      serviceWorkers: "block",
      colorScheme: mode,
      timezoneId: "America/New_York",
    })
    await context.addInitScript(
      (m) => localStorage.setItem("gears-color-mode", m),
      mode
    )
    await context.route(
      (url) => url.pathname.startsWith("/api/"),
      async (route) => {
        const request = route.request()
        const { pathname } = new URL(request.url())
        const body = answer(request.method(), pathname, request.postDataJSON())
        if (body === undefined)
          console.warn(`  not in the sample: ${request.method()} ${pathname}`)
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(body ?? []),
        })
      }
    )
    const page = await context.newPage()
    page.setDefaultTimeout(10_000)
    // The dev server compiles a page the first time it is opened.
    page.setDefaultNavigationTimeout(45_000)
    page.on("pageerror", (e) => console.warn(`  page error: ${e.message}`))
    for (const shot of shots) {
      if (only.length && !only.includes(shot.name)) continue
      await page.goto(base + shot.path)
      try {
        if (shot.ready) await page.locator(shot.ready).first().waitFor()
        await shot.before?.(page)
      } catch (e) {
        failed.push(`${shot.name}-${mode}: ${e.message.split("\n")[0]}`)
        continue
      }
      await page.evaluate(() => document.activeElement?.blur())
      await page.mouse.move(0, 0)
      await page.waitForTimeout(1500)
      await page.screenshot({
        path: path.join(out, `${shot.name}-${mode}.png`),
      })
      console.log(`${shot.name}-${mode}.png`)
    }
    await context.close()
  }
  await Promise.all(["light", "dark"].map(take))
} finally {
  await browser.close()
  stop()
}
if (failed.length) {
  console.error(`Not taken:\n  ${failed.join("\n  ")}`)
  process.exitCode = 1
}
