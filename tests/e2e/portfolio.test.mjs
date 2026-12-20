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

test('homepage renders its primary portfolio content', async () => {
  const page = await createPage()
  try {
    const response = await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    assert.equal(response?.status(), 200)
    await page.waitForSelector('#home h1')
    await page.waitForSelector('#projects')
    const heading = await page.$eval(
      '#home h1',
      (element) => (element.textContent ?? '').replace(/\s+/g, '').toUpperCase(),
    )
    assert.match(heading, /LAKSHITHREDDY/i)
  } finally {
    await page.close()
  }
})

test('featured case-study routes load directly', async () => {
  const projects = [
    ['secret-leak-detector', 'Secret Leak Detector'],
    ['scandium-assistant', 'Scandium Assistant'],
    ['campus-connect', 'CampusConnect'],
    ['local-ai-execution-agent', 'Local AI Execution Agent'],
    ['thinkmate', 'ThinkMate'],
    ['cluely-copilot', 'Cluely Copilot'],
    ['autonomous-ai-coding-orchestrator', 'Autonomous AI Coding Orchestrator'],
    ['bluecarbon-registry', 'BlueCarbon Registry'],
  ]

  const page = await createPage()
  try {
    for (const [slug, expectedTitle] of projects) {
      const response = await page.goto(`${baseUrl}/projects/${slug}`, { waitUntil: 'domcontentloaded' })
      assert.equal(response?.status(), 200, `Expected HTTP 200 for ${slug}`)
      await page.waitForFunction(
        (title) => document.querySelector('main h1')?.textContent?.includes(title),
        {},
        expectedTitle,
      )
    }
  } finally {
    await page.close()
  }
})

test('unknown project slugs show the not-found page', async () => {
  const page = await createPage()
  try {
    await page.goto(`${baseUrl}/projects/not-a-real-project`, { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => document.body.innerText.includes('Case Study Not Found'))
  } finally {
    await page.close()
  }
})

test('phone layouts do not allow the document to scroll horizontally', async () => {
  const page = await createPage()
  try {
    for (const width of [320, 360, 375, 390, 430]) {
      await page.setViewport({ width, height: 844 })
      await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
      const result = await page.evaluate(() => {
        window.scrollTo({ left: document.documentElement.scrollWidth, top: 0, behavior: 'instant' })
        return new Promise((resolveResult) => requestAnimationFrame(() => resolveResult({
          viewport: window.innerWidth,
          scrollX: window.scrollX,
          rootOverflowX: getComputedStyle(document.documentElement).overflowX,
        })))
      })

      assert.equal(result.scrollX, 0, `Horizontal document scroll at ${width}px`)
      assert.equal(result.rootOverflowX, 'clip')
    }
  } finally {
    await page.close()
  }
})

test('the contribution heatmap remains independently scrollable', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 320, height: 844 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const scrollport = await page.evaluate(() => {
      const grid = document.querySelector('[data-testid="contribution-grid"]')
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

test('navigation opens at compact and desktop widths', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 390, height: 844 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const menuButton = await page.$('button[aria-controls="mobile-navigation"]')
    assert.ok(menuButton)
    assert.ok(await menuButton.boundingBox())

    await page.setViewport({ width: 1440, height: 900 })
    await page.reload({ waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.studio-nav')
    await page.click('button[aria-controls="mobile-navigation"]')
    await page.waitForSelector('#mobile-navigation')
    const projectLink = await page.$('nav a[href="#projects"]')
    assert.ok(projectLink)
    assert.ok(await projectLink.boundingBox())
    const desktopMenuButton = await page.$('button[aria-controls="mobile-navigation"]')
    assert.ok(desktopMenuButton)
    assert.ok(await desktopMenuButton.boundingBox())
  } finally {
    await page.close()
  }
})

test('mobile navigation opens and closes through keyboard and pointer controls', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 390, height: 844 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const menuButton = await page.$('button[aria-controls="mobile-navigation"]')
    assert.ok(menuButton)
    await menuButton.click()
    await page.waitForSelector('#mobile-navigation')
    assert.ok(await page.$('#mobile-navigation a[href="#contact"]'))
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => !document.querySelector('#mobile-navigation'))
  } finally {
    await page.close()
  }
})

test('avatar wordmark displays the identity and links to the homepage', async () => {
  const page = await createPage()
  try {
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const brand = await page.$('a[aria-label="Lakshith Reddy — go to homepage"]')
    assert.ok(brand)
    assert.equal(await brand.evaluate((element) => element.getAttribute('href')), '#home')
    assert.equal(await page.$eval('.wordmark', (element) => element.textContent?.trim()), 'lakshith.dev')
  } finally {
    await page.close()
  }
})

test('contact section renders the original message form and direct channels without availability copy', async () => {
  const page = await createPage()
  try {
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const contact = await page.$eval('#contact', element => element.innerText)
    const linkedIn = await page.$('#contact a[href="https://www.linkedin.com/in/lakshith-reddy/"]')
    const github = await page.$('#contact a[href="https://github.com/MokuLakshithReddy"]')
    assert.ok(linkedIn, 'Expected a working LinkedIn contact route')
    assert.ok(github, 'Expected a working GitHub profile route')
    for (const fieldId of ['contact-name', 'contact-email', 'contact-message']) {
      assert.ok(await page.$(`#${fieldId}`), `Missing form field ${fieldId}`)
      assert.ok(await page.$(`label[for="${fieldId}"]`), `Missing accessible label for ${fieldId}`)
    }
    assert.ok(await page.$('#contact button[type="submit"]'), 'Expected a message submit button')
    assert.doesNotMatch(contact, /availability|15–20|part-time|remote/i)
    assert.doesNotMatch(contact, /contact@lakshithreddy\.dev/i)
  } finally {
    await page.close()
  }
})

test('brand link is keyboard accessible and stays inside the mobile viewport', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 320, height: 844 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const brand = await page.$('a[aria-label="Lakshith Reddy — go to homepage"]')
    assert.ok(brand)
    await brand.focus()
    assert.equal(
      await page.evaluate(() => document.activeElement?.getAttribute('aria-label')),
      'Lakshith Reddy — go to homepage',
    )
    const bounds = await brand.boundingBox()
    assert.ok(bounds)
    assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 320)
  } finally {
    await page.close()
  }
})

test('hero keeps its identity, project navigation and action links', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 1440, height: 960 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('#home h1')
    const heading = await page.$eval('#home h1', element => (element.textContent ?? '').replace(/\s+/g, ''))
    assert.match(heading, /LAKSHITHREDDY/i)
    assert.ok(await page.$('#home a[href="#projects"]'))
    assert.ok(await page.$('#home a[href="https://github.com/MokuLakshithReddy"]'))
    assert.ok(await page.$('#home [aria-label="Areas of focus"]'))
    assert.equal(await page.$('#home img[src="/images/hero-orbit-globe.webp"]'), null)
    assert.equal(await page.evaluate(() => document.querySelectorAll('#home canvas').length), 0)
  } finally {
    await page.close()
  }
})

test('command palette filters and opens a project using keyboard navigation', async () => {
  const page = await createPage()
  try {
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const paletteTrigger = await page.$('button[aria-label="Open portfolio command palette (Alt K or Control or Command K)"]')
    assert.ok(paletteTrigger)
    await paletteTrigger.click()
    await page.waitForSelector('[role="dialog"][aria-label="Portfolio command palette"]')

    const search = await page.$('input[aria-label="Search portfolio commands"]')
    assert.ok(search)
    await search.type('secret leak detector')
    const result = await page.waitForSelector('button[data-command-id="project-secret-leak-detector"]')
    assert.ok(result)
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')

    await page.waitForFunction(() =>
      document.querySelector('main h1')?.textContent?.includes('Secret Leak Detector'),
    )
  } finally {
    await page.close()
  }
})


test('GitHub contribution panel uses compact spacing while preserving key controls', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 1440, height: 900 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })

    const measurements = await page.$eval('[data-testid="github-contributions-card"]', (card) => {
      const styles = getComputedStyle(card)
      const day = card.querySelector('button[id^="contribution-day-"]')
      const dayBounds = day?.getBoundingClientRect()
      return {
        paddingTop: Number.parseFloat(styles.paddingTop),
        dayWidth: dayBounds?.width ?? 0,
        dayHeight: dayBounds?.height ?? 0,
        hasRefresh: [...card.querySelectorAll('button')].some((button) => button.textContent?.includes('Refresh Activity')),
        hasThemeToggle: [...card.querySelectorAll('button')].some((button) => button.textContent?.includes('Paper Theme')),
        hasProfileLink: [...card.querySelectorAll('a')].some((link) => link.textContent?.includes('View Profile')),
        hasCalendar: Boolean(day),
      }
    })

    assert.ok(measurements.paddingTop <= 20, 'Expected compact card padding')
    assert.ok(measurements.dayWidth <= 9 && measurements.dayHeight <= 9, 'Expected smaller contribution cells')
    assert.ok(measurements.hasRefresh)
    assert.ok(measurements.hasThemeToggle)
    assert.ok(measurements.hasProfileLink)
    assert.ok(measurements.hasCalendar)
  } finally {
    await page.close()
  }
})

test('sticky navbar uses the page background instead of a separate cream fill', async () => {
  const page = await createPage()
  try {
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const backgroundColor = await page.$eval(
      'nav[aria-label="Primary navigation"]',
      (element) => getComputedStyle(element).backgroundColor,
    )
    assert.equal(backgroundColor, 'rgba(0, 0, 0, 0)')
  } finally {
    await page.close()
  }
})

test('contribution calendar supports keyboard navigation and accessible day labels', async () => {
  const page = await createPage()
  try {
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const firstDay = await page.$('button[id^="contribution-day-"][tabindex="0"]')
    assert.ok(firstDay, 'Expected one keyboard entry point in the contribution calendar')
    const firstId = await firstDay.evaluate((element) => element.id)
    const firstLabel = await firstDay.evaluate((element) => element.getAttribute('aria-label'))
    assert.match(firstLabel ?? '', /contributions? on /)

    await firstDay.focus()
    await page.keyboard.press('ArrowRight')
    const nextId = await page.evaluate(() => document.activeElement?.id)
    assert.match(nextId ?? '', /^contribution-day-\d{4}-\d{2}-\d{2}$/)
    assert.notEqual(nextId, firstId)
  } finally {
    await page.close()
  }
})

test('theme persists, project previews respond and portfolio search stays local', async () => {
  const page = await createPage()
  try {
    await page.setViewport({ width: 390, height: 844 })
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.studio-nav')
    const theme = await page.$eval('html', el => el.dataset.theme)
    await page.click('button[aria-label="Dark mode"]')
    await page.reload({ waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.work-grid')
    assert.equal(await page.$eval('html', el => el.dataset.theme), theme === 'dark' ? 'light' : 'dark')
    await page.click('button[aria-label="Dark mode"]')
    await page.click('.secret-leak-detector button')
    await page.waitForFunction(() => document.querySelector('.editor mark')?.textContent === 'process.env.TOKEN')
    await page.click('.filters button:nth-child(3)')
    await page.waitForFunction(() => document.querySelectorAll('.work-card').length === 2)
    await page.click('.work-actions button')
    await page.waitForSelector('.stages')
    await page.type('#about input', 'scandium')
    await page.keyboard.press('Enter')
    await page.waitForSelector('output a[href="/projects/scandium-assistant"]')
  } finally {
    await page.close()
  }
})

test('showcase controls fit phones and desktop in both themes', async () => {
  const page = await createPage()
  try {
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.work-card')
    for (const width of [320, 390, 768, 1051, 1440]) {
      await page.setViewport({ width, height: 900 })
      for (let i = 0; i < 2; i++) {
        await page.click('button[aria-label="Dark mode"]')
        const clipped = await page.evaluate(() => {
          const items = document.querySelectorAll('.studio-nav a, .nav-tools button, .work-actions a, .work-actions button, .filters button, .console-panel form, .editor button')
          return Array.from(items).filter(item => {
            const box = item.getBoundingClientRect()
            return box.width && (box.left < -1 || box.right > window.innerWidth + 1)
          }).map(item => item.textContent || item.getAttribute('aria-label'))
        })
        assert.deepEqual(clipped, [], 'Controls outside ' + width + 'px viewport: ' + clipped)
      }
    }
  } finally {
    await page.close()
  }
})

test('hero artwork stays separate from the headline and actions', async () => {
  const page = await createPage()
  try {
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.character img')
    await page.evaluate(async () => {
      await document.querySelector('.character img').decode()
      await document.fonts.ready
    })
    for (const width of [320, 390, 768, 801, 1024, 1440]) {
      await page.setViewport({ width, height: 900 })
      // Container-relative type is recalculated during the resize layout pass.
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
      const layout = await page.evaluate(() => {
        const art = document.querySelector('.character').getBoundingClientRect()
        const parts = document.querySelectorAll('.intro-copy h1, .big-type div, .intro-links a, .intro-copy p')
        const clipped = Array.from(parts).filter(el => {
          const rect = el.getBoundingClientRect()
          return rect.left < 0 || el.scrollWidth > el.clientWidth + 2 ||
            (rect.right > art.left && rect.bottom > art.top)
        }).map(el => [el.textContent, el.scrollWidth, el.clientWidth, el.getBoundingClientRect().toJSON()])
        return { art: art.toJSON(), clipped }
      })
      assert.ok(layout.art.width > 0 && layout.art.right <= width)
      assert.deepEqual(layout.clipped, [], 'Intro layout at ' + width + JSON.stringify(layout))
    }
    await page.click('.character')
    await page.waitForFunction(() => location.hash === '#about')
  } finally {
    await page.close()
  }
})

test('contact character waves without submitting the form or covering the links', async () => {
  const page = await createPage()
  try {
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const button = await page.waitForSelector('#contact .contact-hello')
    await button.evaluate(node => node.scrollIntoView({ block: 'center' }))
    await button.evaluate(node => Promise.all([...node.querySelectorAll('img')].map(img => img.decode())))
    assert.equal(await button.evaluate(node => node.type), 'button')
    assert.equal(await page.$eval('.hello-hand', el => getComputedStyle(el).animationName), 'none')
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewport({ width, height: 900 })
      await button.evaluate(node => node.scrollIntoView({ block: 'center' }))
      await button.focus()
      const seen = new Set()
      for (let i = 0; i < 6; i++) {
        const before = await page.$eval('.hello-bubble', el => el.textContent)
        seen.add(before)
        await page.keyboard.press('Enter')
        await page.waitForSelector('.contact-hello[data-winking="true"]')
        assert.notEqual(await page.$eval('.hello-bubble', el => el.textContent), before)
        const boxes = await button.evaluate(node => {
          const card = node.getBoundingClientRect()
          const bubble = node.querySelector('.hello-bubble').getBoundingClientRect()
          const pose = node.querySelector('.hello-pose').getBoundingClientRect()
          const links = node.nextElementSibling.getBoundingClientRect()
          const form = document.querySelector('#contact form').getBoundingClientRect()
          return [card, bubble, pose, links, form].map(rect => rect.toJSON())
        })
        const [card, bubble, pose, links, form] = boxes
        assert.ok(card.width > 0 && card.left >= 0 && card.right <= width &&
          bubble.left >= card.left && bubble.right <= card.right && bubble.bottom <= pose.top &&
          card.bottom <= links.top && (card.right <= form.left || card.bottom <= form.top),
          'Contact layout at ' + width + JSON.stringify(boxes))
      }
      assert.equal(seen.size, 6)
      await page.waitForSelector('.contact-hello[data-winking="false"]')
    }
    await button.click()
    await page.waitForSelector('.contact-hello[data-winking="true"]')
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }])
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.hello-hand')).animationName === 'wave-hello')
  } finally {
    await page.close()
  }
})

test('wave keeps its wrist position and continues smoothly on repeated taps', async () => {
  const page = await createPage()
  try {
    await page.setViewport({width: 390, height: 844, hasTouch: true, isMobile: true})
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    const button = await page.waitForSelector('.contact-hello')
    await button.evaluate(el => el.scrollIntoView({block: 'center', behavior: 'instant'}))
    await button.evaluate(el => Promise.all([...el.querySelectorAll('img')].map(img => img.decode())))
    await page.waitForFunction(() => document.querySelector('.hello-hand').getAnimations().length > 0)
    await button.evaluate(el => {
      const idle = el.querySelector('.hello-hand').getAnimations()[0]
      idle.pause()
      idle.currentTime = 756
    })
    const pose = () => button.evaluate(el => {
      const style = selector => getComputedStyle(el.querySelector(selector))
      const matrix = new DOMMatrix(style('.hello-palm').transform)
      return {
        angle: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI,
        origin: style('.hello-palm').transformOrigin,
        idle: style('.hello-hand').transform,
        body: style('.hello-body img').transform,
        hand: style('.hello-palm img').transform,
      }
    })
    const seek = ms => button.evaluate((el, time) => {
      const animation = el.querySelector('.hello-palm').getAnimations()[0]
      animation.pause()
      animation.currentTime = time
    }, ms)
    async function sample(label) {
      const jpeg = await button.screenshot({type:'jpeg',quality:84,encoding:'base64'})
      for (const chunk of jpeg.match(/.{1,2000}/g)) console.log(label + '=' + chunk)
    }
    await sample('BEFORE')
    const initial = await pose()
    await button.tap()
    await seek(207)
    const right = await pose()
    await sample('RIGHT')
    assert.ok(right.angle > 13)
    await button.tap()
    await seek(0)
    const restart = await pose()
    assert.ok(Math.abs(restart.angle - right.angle) < 0.1)
    await seek(442)
    const left = await pose()
    await sample('LEFT')
    assert.ok(left.angle < -4)
    for (const frame of [right, restart, left]) {
      assert.equal(frame.body, initial.body)
      assert.equal(frame.hand, initial.hand)
      assert.equal(frame.origin, initial.origin)
      assert.equal(frame.idle, initial.idle)
    }
    await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}])
    await page.waitForFunction(() => !document.querySelector('.hello-palm').getAnimations().length)
    await button.tap()
    assert.equal((await pose()).angle, 0)
  } finally {
    await page.close()
  }
})
