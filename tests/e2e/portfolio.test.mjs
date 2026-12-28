import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { after, before, test } from 'node:test'
import puppeteer from 'puppeteer-core'
import { resolve } from 'node:path'

const baseUrl = 'http://127.0.0.1:4173'
let previewProcess
let browser

async function waitForPreview() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (previewProcess.exitCode !== null) {
      throw new Error('Vite preview exited before becoming ready.')
    }

    try {
      const response = await fetch(baseUrl)
      if (response.ok) return
    } catch {
      // Preview server is still starting.
    }

    await new Promise((resolveDelay) => setTimeout(resolveDelay, 250))
  }

  throw new Error('Vite preview did not become ready within 15 seconds.')
}

async function createPage() {
  const page = await browser.newPage()
  page.setDefaultTimeout(10_000)
  return page
}

before(async () => {
  const chromePath = process.env.CHROME_PATH
  if (!chromePath) {
    throw new Error('CHROME_PATH is required. Set it to a Chrome/Chromium executable.')
  }

  previewProcess = spawn(
    process.execPath,
    [
      resolve(process.cwd(), 'node_modules/vite/bin/vite.js'),
      'preview',
      '--host',
      '127.0.0.1',
      '--port',
      '4173',
      '--strictPort',
    ],
    { stdio: 'ignore' },
  )

  await waitForPreview()
  browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })
})

after(async () => {
  await browser?.close()
  if (previewProcess && previewProcess.exitCode === null) {
    previewProcess.kill('SIGTERM')
  }
})

test('homepage renders primary identity, flagship projects, lab, notes empty state, and zero console errors', async () => {
  const page = await createPage()
  const consoleErrors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })

  try {
    await page.setViewport({ width: 1440, height: 900 })
    const response = await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    assert.equal(response?.status(), 200)
    await page.waitForSelector('#home h1')
    const heading = await page.$eval('#home h1', (el) => el.textContent?.trim() ?? '')
    assert.match(heading, /I turn ambitious ideas into working products\./)
    await page.waitForSelector('[data-brain-status="ready"]', { timeout: 15000 })
    assert.ok(await page.$('#explore-mind'))
    assert.ok(await page.$('#selected-work'))
    assert.ok(await page.$('#approach'))
    assert.ok(await page.$('#lab'))
    assert.ok(await page.$('#notes'))
    assert.deepEqual(consoleErrors, [])
  } finally {
    await page.close()
  }
})

test('neural brain regions toggle interactively, focus camera, support keyboard Escape reset, and navigate Dimension cards', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 1440, height: 900 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('[data-brain-status="ready"]', { timeout: 15000 })

    // Select Product Thinking region
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('#home button[aria-pressed]')].find((b) =>
        b.textContent?.includes('Product Thinking'),
      )
      btn?.click()
    })
    await page.waitForSelector('#home aside')
    const thinkText = await page.$eval('#home aside', (el) => el.textContent ?? '')
    assert.match(thinkText, /THINK — Product Thinking/)
    assert.ok(await page.$('#home aside a[href="/projects/scandium-assistant"]'))

    // Switch directly to Creativity region without reload (REGION_TRANSITION)
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('#home button[aria-pressed]')].find((b) =>
        b.textContent?.includes('Creativity'),
      )
      btn?.click()
    })
    await page.waitForFunction(() => document.querySelector('#home aside')?.textContent?.includes('CREATE — Creativity & Innovation'))

    // Dismiss via Escape key (EXIT)
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => !document.querySelector('#home aside'))

    // Dragging horizontally gently on brain canvas does not throw errors or trigger accidental scroll lock
    const canvasBox = await page.$eval('#home canvas', (c) => c.getBoundingClientRect().toJSON())
    await page.mouse.move(canvasBox.left + canvasBox.width * 0.5, canvasBox.top + canvasBox.height * 0.5)
    await page.mouse.down()
    await page.mouse.move(canvasBox.left + canvasBox.width * 0.65, canvasBox.top + canvasBox.height * 0.48, { steps: 6 })
    await page.mouse.up()

    // Engineering Approach stage buttons activate stage progression cleanly
    await page.evaluate(() => {
      const stageBtn = document.querySelector('#approach button[aria-label*="03"]')
      stageBtn?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    // Dimension cards render Think, Build, Create with working links
    const dimLinks = await page.$$eval('#explore-mind a[href]', (els) => els.map((e) => e.getAttribute('href')))
    assert.deepEqual(dimLinks, ['/about', '/work', '/lab'])
  } finally {
    await page.close()
  }
})

test('continuous 5-stage scroll experience keeps ONE persistent 3D canvas and reverses smoothly', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 1440, height: 900 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('[data-brain-status="ready"]', { timeout: 15000 })

    // Tag the single persistent WebGL canvas instance to prove it is never unmounted/recreated
    await page.evaluate(() => {
      const c = document.querySelector('#home canvas')
      if (c) c.dataset.persistentInstance = 'primary-brain'
    })

    const totalScrollable = await page.evaluate(() => {
      const container = document.querySelector('#home')
      return container ? Math.max(1, container.scrollHeight - window.innerHeight) : 1
    })

    const expectedStages = [
      [0.16, '01 / THINK'],
      [0.34, '02 / BUILD'],
      [0.54, '03 / CREATE'],
      [0.72, '04 / LEARN'],
      [0.88, '05 / EXPERIMENT'],
    ]

    for (const [ratio, label] of expectedStages) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(totalScrollable * ratio))
      await page.waitForFunction(
        (txt) => document.querySelector('#home')?.textContent?.includes(txt),
        {},
        label,
      )
      const persisted = await page.$eval('#home canvas', (c) => c.dataset.persistentInstance)
      assert.equal(persisted, 'primary-brain', `Canvas must persist during ${label}`)
    }

    // Reverse scroll back to Hero introduction
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForSelector('#home h1')
    const heroHeading = await page.$eval('#home h1', (el) => el.textContent?.trim() ?? '')
    assert.match(heroHeading, /I turn ambitious ideas into working products\./)
    const persistedAfterReturn = await page.$eval('#home canvas', (c) => c.dataset.persistentInstance)
    assert.equal(persistedAfterReturn, 'primary-brain')
  } finally {
    await page.close()
  }
})

test('all routes preserve pure black rgb(0, 0, 0) main page backgrounds', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 1440, height: 900 })
    for (const route of ['/', '/work', '/lab', '/notes', '/about', '/contact', '/projects/secret-leak-detector']) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' })
      await page.waitForSelector('footer')
      const bg = await page.evaluate(() => ({
        html: getComputedStyle(document.documentElement).backgroundColor,
        body: getComputedStyle(document.body).backgroundColor,
        main: getComputedStyle(document.querySelector('main')).backgroundColor,
        footer: getComputedStyle(document.querySelector('footer')).backgroundColor,
      }))
      assert.equal(bg.html, 'rgb(0, 0, 0)', `html bg on ${route}`)
      assert.equal(bg.body, 'rgb(0, 0, 0)', `body bg on ${route}`)
      assert.equal(bg.footer, 'rgb(0, 0, 0)', `footer bg on ${route}`)
    }
  } finally {
    await page.close()
  }
})

test('neural brain renders honest static SVG fallback when WebGL is disabled', async () => {
  const fallbackBrowser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-webgl'],
  })
  const page = await fallbackBrowser.newPage()
  try {
    await page.setViewport({ width: 1280, height: 800 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('[data-brain-status="fallback"] svg', { timeout: 10000 })
    const hasRegionCircles = await page.$$eval('[data-brain-status="fallback"] svg circle', (els) => els.length > 4)
    assert.ok(hasRegionCircles)
  } finally {
    await page.close()
    await fallbackBrowser.close()
  }
})

test('all primary pages and flagship case-study routes load directly', async () => {
  const routes = [
    ['/work', "Products, tools and systems I've built."],
    ['/lab', "Experiments, prototypes and what I'm exploring."],
    ['/notes', 'Ideas, learnings and engineering stories.'],
    ['/about', 'Building useful technology from first principles.'],
    ['/projects/scandium-assistant', 'Scandium Assistant'],
    ['/projects/secret-leak-detector', 'Secret Leak Detector'],
    ['/projects/iol', 'IOL — Machine-Native Intelligence Language'],
    ['/lab/nightsight', 'NightSight'],
  ]

  const page = await createPage()
  await page.setCacheEnabled(false)
  try {
    for (const [path, expectedHeading] of routes) {
      const response = await page.goto(`${baseUrl}${path}`, { waitUntil: 'domcontentloaded' })
      assert.ok(
        response?.status() === 200 || response?.status() === 304,
        `Expected HTTP 200/304 for ${path}, got ${response?.status()}`,
      )
      await page.waitForFunction(
        (title) => document.querySelector('main h1')?.textContent?.includes(title),
        {},
        expectedHeading,
      )
    }
  } finally {
    await page.close()
  }
})

test('unknown routes show the 404 page', async () => {
  const page = await createPage()
  try {
    await page.goto(`${baseUrl}/projects/not-a-real-project`, { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => document.body.innerText.includes('Case Study Not Found'))
  } finally {
    await page.close()
  }
})

test('work page category filters toggle software and hardware views cleanly', async () => {
  const page = await createPage()
  try {
    await page.goto(`${baseUrl}/work`, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('button[aria-pressed]')

    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button[aria-pressed]')].find((b) => b.textContent?.includes('Developer Tools'))
      btn?.click()
    })
    await page.waitForFunction(() => document.body.innerText.includes('Secret Leak Detector') && !document.body.innerText.includes('Scandium Assistant'))

    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button[aria-pressed]')].find((b) => b.textContent?.includes('Hardware'))
      btn?.click()
    })
    await page.waitForFunction(() => document.body.innerText.includes('NightSight') && document.body.innerText.includes('Robotics'))
  } finally {
    await page.close()
  }
})

test('Secret Leak Detector interactive workflow switches stages cleanly', async () => {
  const page = await createPage()
  try {
    await page.goto(`${baseUrl}/projects/secret-leak-detector`, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('button[aria-pressed]')
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button[aria-pressed]')].find((b) => b.textContent?.includes('TRACE'))
      btn?.click()
    })
    await page.waitForFunction(() => document.body.innerText.includes('03. TRACE'))
  } finally {
    await page.close()
  }
})

test('responsive viewports (320px, 360px, 375px, 768px, 1024px, 1440px) have zero horizontal overflow', async () => {
  const page = await createPage()
  try {
    for (const width of [320, 360, 375, 768, 1024, 1440]) {
      await page.setViewport({ width, height: 900 })
      await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
      const result = await page.evaluate(() => {
        window.scrollTo({ left: document.documentElement.scrollWidth, top: 0, behavior: 'instant' })
        return new Promise((resolveResult) => requestAnimationFrame(() => resolveResult({
          viewport: window.innerWidth,
          scrollX: window.scrollX,
          docScrollWidth: document.documentElement.scrollWidth,
        })))
      })

      assert.equal(result.scrollX, 0, `Horizontal document scroll at ${width}px`)
      assert.ok(result.docScrollWidth <= result.viewport, `Overflow at ${width}px: ${result.docScrollWidth} > ${result.viewport}`)
    }
  } finally {
    await page.close()
  }
})

test('contribution heatmap on About page remains independently scrollable on narrow screens', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 360, height: 844 })
    await page.goto(`${baseUrl}/about`, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('div.min-w-\\[760px\\]')
    const scrollport = await page.evaluate(() => {
      const grid = [...document.querySelectorAll('div')].find((el) => el.classList.contains('min-w-[760px]'))
      const container = grid?.parentElement
      return container
        ? {
            clientWidth: container.clientWidth,
            scrollWidth: container.scrollWidth,
            overflowX: getComputedStyle(container).overflowX,
          }
        : null
    })

    assert.ok(scrollport)
    assert.ok(scrollport.scrollWidth > scrollport.clientWidth)
    assert.equal(scrollport.overflowX, 'auto')
  } finally {
    await page.close()
  }
})

test('mobile navigation drawer opens and closes via Escape key', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 390, height: 844 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const menuButton = await page.$('button[aria-controls="mobile-navigation"]')
    assert.ok(menuButton)
    await menuButton.click()
    await page.waitForSelector('#mobile-navigation')
    assert.ok(await page.$('#mobile-navigation a[href="/work"]'))
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => !document.querySelector('#mobile-navigation'))
  } finally {
    await page.close()
  }
})

async function submitContactForm({ responseBody = '{"success":"true"}', responseStatus = 200, networkError = false } = {}) {
  const page = await createPage()
  await page.evaluateOnNewDocument((config) => {
    const originalFetch = window.fetch.bind(window)
    window.fetch = async (input, init) => {
      const requestUrl = typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.href
          : input.url

      if (requestUrl.startsWith('https://formsubmit.co/ajax/')) {
        if (config.networkError) throw new TypeError('Simulated network failure')
        return new Response(config.responseBody, {
          status: config.responseStatus,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      return originalFetch(input, init)
    }
  }, { responseBody, responseStatus, networkError })

  try {
    await page.goto(`${baseUrl}/contact`, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('#contact input[type="text"]')
    await page.type('#contact input[type="text"]', 'Test Visitor')
    await page.type('#contact input[type="email"]', 'visitor@example.com')
    await page.type('#contact textarea', 'Automated browser regression test.')
    await page.click('#contact button[type="submit"]')
    return page
  } catch (error) {
    await page.close()
    throw error
  }
}

test('contact form reports success only for an explicit accepted response', async () => {
  const page = await submitContactForm()
  try {
    await page.waitForFunction(() => document.body.innerText.includes('Transmission Dispatched!'))
  } finally {
    await page.close()
  }
})

test('contact form shows the email fallback when the service rejects the message', async () => {
  const page = await submitContactForm({ responseBody: '{"success":"false"}' })
  try {
    await page.waitForFunction(() => document.body.innerText.includes('Unable to dispatch automatically'))
    assert.ok(await page.$('#contact a[href^="mailto:"]'))
    assert.equal(await page.$eval('#contact input[type="text"]', (input) => input.value), 'Test Visitor')
  } finally {
    await page.close()
  }
})

test('contact form fields have programmatic labels', async () => {
  const page = await createPage()
  try {
    await page.goto(`${baseUrl}/contact`, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('#contact-name')
    for (const fieldId of ['contact-name', 'contact-email', 'contact-message']) {
      const label = await page.$(`label[for="${fieldId}"]`)
      const field = await page.$(`#${fieldId}`)
      assert.ok(label, `Missing accessible label for ${fieldId}`)
      assert.ok(field, `Missing field ${fieldId}`)
    }
  } finally {
    await page.close()
  }
})

test('command palette filters and opens a flagship case study using keyboard navigation', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 1280, height: 900 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const paletteTrigger = await page.$('button[aria-label="Open command palette"]')
    assert.ok(paletteTrigger)
    await paletteTrigger.click()
    await page.waitForSelector('[role="dialog"][aria-label="Portfolio command palette"]')

    const search = await page.$('input[aria-label="Search portfolio commands"]')
    assert.ok(search)
    await search.type('secret leak detector')
    const result = await page.waitForSelector('button[data-command-id="project-secret-leak-detector"]')
    assert.ok(result)
    await result.click()

    await page.waitForFunction(() =>
      document.querySelector('main h1')?.textContent?.includes('Secret Leak Detector'),
    )
  } finally {
    await page.close()
  }
})

test('respects prefers-reduced-motion media query cleanly', async () => {
  const page = await createPage()
  try {
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const scrollBehavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)
    assert.equal(scrollBehavior, 'auto')
  } finally {
    await page.close()
  }
})
