import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..', '..')
const DIST_DIR = path.join(ROOT, 'dist')
const PORT = Number(process.env.E2E_PORT || 4179)
const BASE_URL = `http://127.0.0.1:${PORT}`
const SCREENSHOT_DIR =
  process.env.E2E_SCREENSHOT_DIR ||
  'C:/Users/bahas/.gemini/antigravity/brain/d7e1a08a-5027-47ad-895b-4bd0b226c547/scratch/e2e-current'

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_BIN,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ].filter(Boolean)

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate
  }
  throw new Error('Could not find Chrome or Edge executable for E2E tests.')
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    const ok = await new Promise((resolve) => {
      const req = http.get(url, (res) => {
        res.resume()
        resolve(res.statusCode >= 200 && res.statusCode < 500)
      })
      req.on('error', () => resolve(false))
    })
    if (ok) return
    await new Promise((r) => setTimeout(r, 200))
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms at ${url}`)
}

function startPreviewServer() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error('dist/index.html missing — run `npm run build` before `npm run test:e2e`.')
  }
  const child = spawn(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
    {
      cwd: ROOT,
      stdio: 'pipe',
      shell: process.platform === 'win32',
    },
  )
  return child
}

async function waitPreloaderDone(page) {
  await page.waitForFunction(
    () => !document.documentElement.classList.contains('is-preloading'),
    null,
    { timeout: 10000 },
  )
  await page.waitForTimeout(300)
}

async function measureScrollSmoothness(page, targetY) {
  return page.evaluate(async (yTarget) => {
    const startY = window.scrollY
    const frames = []
    let last = performance.now()
    let rafId = 0

    const track = (now) => {
      frames.push(now - last)
      last = now
      rafId = requestAnimationFrame(track)
    }
    rafId = requestAnimationFrame(track)

    // Stop Lenis briefly or scroll cleanly to exact coordinates
    window.scrollTo({ top: yTarget, behavior: 'instant' })
    const steps = 18
    for (let i = 1; i <= steps; i++) {
      const nextY = startY + ((yTarget - startY) * i) / steps
      window.scrollTo(0, nextY)
      await new Promise((r) => requestAnimationFrame(r))
    }

    cancelAnimationFrame(rafId)
    const deltas = frames.slice(2)
    if (!deltas.length) return { avgMs: 16.7, p95Ms: 16.7, jankFrames: 0 }
    const sorted = [...deltas].sort((a, b) => a - b)
    const avgMs = deltas.reduce((s, v) => s + v, 0) / deltas.length
    const p95Ms = sorted[Math.floor(sorted.length * 0.95)]
    const jankFrames = deltas.filter((d) => d > 50).length
    return {
      avgMs: Number(avgMs.toFixed(1)),
      p95Ms: Number(p95Ms.toFixed(1)),
      jankFrames,
    }
  }, targetY)
}

async function auditLayout(page, label) {
  return page.evaluate((vpLabel) => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const overflowPx = document.documentElement.scrollWidth - vw

    const imgs = [...document.querySelectorAll('img')]
    const brokenImages = imgs
      .filter((img) => {
        const style = getComputedStyle(img)
        if (style.display === 'none') return false
        return img.complete && img.naturalWidth === 0
      })
      .map((img) => img.getAttribute('src'))

    const hero = document.querySelector('#hero')
    const heroRect = hero?.getBoundingClientRect()
    const heroLeft = document.querySelector('.hero__left')?.getBoundingClientRect()
    const heroRight = document.querySelector('.hero__right')?.getBoundingClientRect()
    const heroContent = document.querySelector('.hero__content')?.getBoundingClientRect()
    const heroQuote = document.querySelector('.hero__quote')?.getBoundingClientRect()
    const heroBottomMeasured =
      heroContent && heroContent.height > 0
        ? Math.round(heroContent.bottom)
        : Math.max(
            heroQuote ? Math.round(heroQuote.bottom) : 0,
            heroLeft ? Math.round(heroLeft.bottom) : 0,
          )
    const heroVisual = (vw < 810
      ? document.querySelector('.hero__still')
      : document.querySelector('.hero__sculpture'))?.getBoundingClientRect()

    const overlapHeroText =
      heroLeft &&
      heroRight &&
      heroLeft.width > 0 &&
      heroRight.width > 0 &&
      !(
        heroLeft.right <= heroRight.left + 2 ||
        heroRight.right <= heroLeft.left + 2 ||
        heroLeft.bottom <= heroRight.top + 2 ||
        heroRight.bottom <= heroLeft.top + 2
      )

    const aboutTitle = document.querySelector('.about__title')?.getBoundingClientRect()
    const aboutQuote = document.querySelector('.about__quote')?.getBoundingClientRect()
    const overlapAboutTitleQuote =
      aboutTitle &&
      aboutQuote &&
      aboutTitle.bottom > aboutQuote.top + 4 &&
      aboutTitle.left < aboutQuote.right

    const searchInput = document.querySelector('.op__search input')
    const chatInput = document.querySelector('.about-chat__composer input')
    const searchFontPx = searchInput ? parseFloat(getComputedStyle(searchInput).fontSize) : null
    const chatFontPx = chatInput ? parseFloat(getComputedStyle(chatInput).fontSize) : null

    const projectBtns = [...document.querySelectorAll('#otherprojects .op__item')]
    const projectOrder = projectBtns.map((btn) => ({
      title: btn.getAttribute('aria-label')?.replace('Open details for ', ''),
      top: Math.round(btn.getBoundingClientRect().top),
    }))

    return {
      label: vpLabel,
      viewport: `${vw}x${vh}`,
      overflowPx,
      brokenImages,
      heroHeight: heroRect ? Math.round(heroRect.height) : 0,
      heroContentBottom: heroBottomMeasured,
      heroGapBottom: heroRect ? Math.round(heroRect.bottom - heroBottomMeasured) : 0,
      heroVisualBottom: heroVisual ? Math.round(heroVisual.bottom) : 0,
      overlapHeroText: Boolean(overlapHeroText),
      overlapAboutTitleQuote: Boolean(overlapAboutTitleQuote),
      searchFontPx,
      chatFontPx,
      projectOrder,
    }
  }, label)
}

async function run() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true })
  const server = startPreviewServer()
  let browser

  try {
    await waitForServer(BASE_URL)
    const executablePath = findBrowserExecutable()
    browser = await chromium.launch({
      executablePath,
      headless: true,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl'],
    })

    const issues = []
    const viewports = [
      { name: 'desktop', width: 1440, height: 900, mobile: false },
      { name: 'tablet', width: 1024, height: 1366, mobile: false },
      { name: 'mobile-375', width: 375, height: 812, mobile: true },
      { name: 'mobile-360', width: 360, height: 740, mobile: true },
    ]

    for (const vp of viewports) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
        isMobile: vp.mobile,
        hasTouch: vp.mobile,
      })

      const pageErrors = []
      const consoleErrors = []
      const localHttpErrors = []

      const page = await context.newPage()
      page.on('pageerror', (err) => pageErrors.push(err.message))
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const text = msg.text()
          if (!text.includes('VITE_CHAT_API_URL') && !text.includes('ERR_NAME_NOT_RESOLVED')) {
            consoleErrors.push(text)
          }
        }
      })
      page.on('response', (res) => {
        const reqUrl = res.url()
        if (reqUrl.startsWith(BASE_URL) && res.status() >= 400) {
          localHttpErrors.push(`${res.status()} ${reqUrl}`)
        }
      })

      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' })
      await waitPreloaderDone(page)

      const initialAudit = await auditLayout(page, vp.name)
      console.log(`[AUDIT ${vp.name}]`, JSON.stringify({
        viewport: initialAudit.viewport,
        overflowPx: initialAudit.overflowPx,
        brokenImagesCount: initialAudit.brokenImages.length,
        heroHeight: initialAudit.heroHeight,
        heroContentBottom: initialAudit.heroContentBottom,
        heroGapBottom: initialAudit.heroGapBottom,
        overlapHeroText: initialAudit.overlapHeroText,
        overlapAboutTitleQuote: initialAudit.overlapAboutTitleQuote,
        searchFontPx: initialAudit.searchFontPx,
        chatFontPx: initialAudit.chatFontPx,
      }))

      if (initialAudit.overflowPx > 0) {
        issues.push(`[${vp.name}] Horizontal overflow of ${initialAudit.overflowPx}px`)
      }
      if (initialAudit.brokenImages.length > 0) {
        issues.push(`[${vp.name}] Broken images: ${initialAudit.brokenImages.join(', ')}`)
      }
      if (initialAudit.overlapHeroText) {
        issues.push(`[${vp.name}] Hero left & right text overlap`)
      }
      if (initialAudit.overlapAboutTitleQuote) {
        issues.push(`[${vp.name}] About title overlaps quote`)
      }
      if (vp.mobile && initialAudit.heroContentBottom > vp.height + 2) {
        issues.push(`[${vp.name}] Hero content overflows initial mobile viewport (${initialAudit.heroContentBottom}px > ${vp.height}px)`)
      }
      if (vp.mobile && initialAudit.searchFontPx && initialAudit.searchFontPx < 16) {
        issues.push(`[${vp.name}] Search input font-size ${initialAudit.searchFontPx}px < 16px triggers iOS auto-zoom`)
      }
      if (vp.mobile && initialAudit.chatFontPx && initialAudit.chatFontPx < 16) {
        issues.push(`[${vp.name}] Chat input font-size ${initialAudit.chatFontPx}px < 16px triggers iOS auto-zoom`)
      }

      if (vp.name === 'mobile-375') {
        const expectedFirstTitle = 'Advanced Audio Denoising System with CNN'
        const expectedSecondTitle = 'Sinhala Chatbot for Sri Lanka Department of Pensions'
        const sortedByTop = [...initialAudit.projectOrder].sort((a, b) => a.top - b.top)
        if (sortedByTop[0]?.title !== expectedFirstTitle || sortedByTop[1]?.title !== expectedSecondTitle) {
          issues.push(
            `[${vp.name}] Mobile 1-col project order scrambled: got [${sortedByTop.slice(0, 3).map((p) => p.title).join(' -> ')}]`,
          )
        }
      }

      if (vp.name === 'mobile-360') {
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'mobile-360-hero.png') })
      }

      if (vp.name === 'desktop' || vp.name === 'mobile-375') {
        const prefix = vp.name === 'desktop' ? 'desktop' : 'mobile'
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${prefix}-hero.png`) })

        const downPerf = await measureScrollSmoothness(page, 6500)
        const upPerf = await measureScrollSmoothness(page, 0)
        console.log(`[PERF ${vp.name}] scroll-down=${JSON.stringify(downPerf)} scroll-up=${JSON.stringify(upPerf)}`)

        const sections = [
          ['reels', '.reels'],
          ['about', '#about'],
          ['work', '#work'],
          ['projects', '#otherprojects'],
          ['skills', '#skillset'],
          ['experience', '#experience'],
          ['certifications', '#certifications'],
          ['publications', '#publications'],
          ['benchmarks', '#benchmarks'],
          ['quickfacts', '#quickfacts'],
          ['footer', '#footer'],
        ]

        const scrollToSelector = async (sel, offsetPx = -68) => {
          const y = await page.evaluate(
            ({ selector, extra }) => {
              const el = document.querySelector(selector)
              if (!el) throw new Error(`Missing section selector: ${selector}`)
              return Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY + extra))
            },
            { selector: sel, extra: offsetPx },
          )
          await page.evaluate((top) => window.scrollTo(0, top), y)
          await page.waitForTimeout(520)
        }

        for (const [slug, sel] of sections) {
          await scrollToSelector(sel)
          await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${prefix}-${slug}.png`) })
          if (slug === 'reels') {
            // Also inspect the Snowflake + Models learn / Built-to-Ship stage partway down .reels
            const midOffset = vp.mobile ? 1150 : 1450
            await scrollToSelector(sel, midOffset)
            await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${prefix}-reels-stage.png`) })
          }
        }

        // Verify zero garbled label-bars settled in view
        const garbledLabels = await page.evaluate(() => {
          return [...document.querySelectorAll('[data-scramble]')]
            .filter((el) => el.dataset.origText && el.textContent !== el.dataset.origText && el.getBoundingClientRect().top < window.innerHeight)
            .map((el) => `${el.textContent} != ${el.dataset.origText}`)
        })
        if (garbledLabels.length > 0) {
          issues.push(`[${vp.name}] Unsettled scramble label-bars: ${garbledLabels.join(' | ')}`)
        }

        // Verify zero stuck reveals after scrolling entire page
        const stuckAfterDown = await page.evaluate(() => {
          const selectors = '.reveal-up, [data-blur-group], .publication, .about-stat, .expertise-grid, .stack-grid, .faq-list'
          return [...document.querySelectorAll(selectors)]
            .filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.85)
            .map((el) => el.className)
        })
        if (stuckAfterDown.length > 0) {
          issues.push(`[${vp.name}] Elements stuck at low opacity after full scroll: ${stuckAfterDown.join(', ')}`)
        }

        // Scroll back up to top and verify reveals stay visible (no disappearing when scrolling up!)
        await scrollToSelector('#about')
        const stuckAfterUp = await page.evaluate(() => {
          const els = [...document.querySelectorAll('#about .reveal-up, #about .about-stat, #skills .expertise-grid, #skills .stack-grid, #quickfacts .faq-list')]
          return els
            .filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.85)
            .map((el) => el.className)
        })
        if (stuckAfterUp.length > 0) {
          issues.push(`[${vp.name}] Elements disappeared after scrolling back up: ${stuckAfterUp.join(', ')}`)
        }

        // Mid-page reload resilience check: reload scrolled down at #skillset
        const skillsTop = await page.evaluate(() => {
          const el = document.querySelector('#skillset')
          return el ? el.getBoundingClientRect().top + window.scrollY : 0
        })
        await page.evaluate((y) => window.scrollTo(0, y), skillsTop)
        await page.reload({ waitUntil: 'domcontentloaded' })
        await waitPreloaderDone(page)
        await page.evaluate((y) => window.scrollTo(0, y), skillsTop)
        await page.waitForTimeout(1050)
        const stuckAfterReload = await page.evaluate(() => {
          const els = [...document.querySelectorAll('#about .reveal-up, #about .about-stat, #skillset .reveal-up, #experience .reveal-up')]
          return els
            .filter((el) => {
              const r = el.getBoundingClientRect()
              if (r.top > window.innerHeight * 0.92) return false
              return parseFloat(getComputedStyle(el).opacity) < 0.85
            })
            .map((el) => `${el.className}(op=${getComputedStyle(el).opacity},top=${Math.round(el.getBoundingClientRect().top)},rev=${el.dataset.revealed})`)
        })
        if (stuckAfterReload.length > 0) {
          issues.push(`[${vp.name}] Visible/passed components disappeared after mid-page refresh: ${stuckAfterReload.join(', ')}`)
        }
        // Also scroll down to #experience after reload to ensure downstream triggers work too
        await scrollToSelector('#experience')
        await page.waitForTimeout(1050)
        const stuckDownstreamAfterReload = await page.evaluate(() => {
          const els = [...document.querySelectorAll('#skillset .reveal-up, #experience .reveal-up')]
          return els
            .filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.92 && parseFloat(getComputedStyle(el).opacity) < 0.85)
            .map((el) => `${el.className}(op=${getComputedStyle(el).opacity},top=${Math.round(el.getBoundingClientRect().top)},rev=${el.dataset.revealed})`)
        })
        if (stuckDownstreamAfterReload.length > 0) {
          issues.push(`[${vp.name}] Downstream components failed to reveal after mid-page refresh: ${stuckDownstreamAfterReload.join(', ')}`)
        }

      // Core interactive end-to-end flows (collect failures across viewports without aborting screenshots)
      try {
        await page.evaluate(() => window.scrollTo(0, 0))
        await page.waitForTimeout(250)

        // 1) Navbar drawer toggle + Escape close
        await page.click('.nav__btn')
        assert.equal(await page.getAttribute('#site-menu', 'hidden'), null)
        await page.keyboard.press('Escape')
        assert.notEqual(await page.getAttribute('#site-menu', 'hidden'), null)

        // 2) Qualification tabs
        await scrollToSelector('#about')
        await page.getByRole('tab', { name: 'Education' }).click()
        assert.equal(await page.getByRole('tab', { name: 'Education' }).getAttribute('aria-selected'), 'true')

        // 3) Projects filter + search + empty reset + modal
        await scrollToSelector('#otherprojects')
        await page.getByRole('button', { name: /Load All/i }).click()
        assert.equal(await page.locator('#otherprojects .op__item').count(), 30)
        await page.locator('#otherprojects input[type="search"]').fill('ESP32')
        assert.ok((await page.locator('#otherprojects .op__item').count()) >= 1)
        await page.locator('#otherprojects .op__item').first().click()
        await page.waitForSelector('dialog.opm[open]')
        await page.locator('dialog.opm .opm__arrow--next').click()
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${prefix}-modal.png`) })
        await page.keyboard.press('Escape')
        await page.locator('#otherprojects .op__search-clear').click()

        // 3b) Skillset interactive category pills & Certifications filter tabs
        await scrollToSelector('#skillset')
        await page.getByRole('button', { name: 'NLP & RAG' }).click()
        assert.equal(
          await page.getByRole('button', { name: 'NLP & RAG' }).getAttribute('aria-pressed'),
          'true',
        )

        await scrollToSelector('#certifications')
        await page.locator('#certifications .certs__filter').nth(1).click()
        assert.ok((await page.locator('#certifications .certs__card:not(.certs__card--cta)').count()) < 10)
        await page.locator('#certifications .certs__filter').first().click()

        // 4) Benchmarks controls
        await scrollToSelector('#benchmarks')
        if (vp.mobile) {
          await page.waitForTimeout(250)
          await page.click('.bench-nav__btn--next')
          await page.waitForTimeout(450)
          const metaText = await page.locator('.bench-nav__meta').textContent()
          if (!/02 \/ 06/.test(metaText || '')) {
            issues.push(`[${vp.name}] Benchmark mobile nav mismatch: expected 02 / 06, got "${metaText}"`)
          }
        } else {
          await page.click('.tm__arrow--next')
          await page.waitForTimeout(350)
        }

        // 5) Quick Facts accordion + Footer copy + AboutChat drawer
        await scrollToSelector('#quickfacts')
        await page.locator('.faq-item__btn').nth(1).click()
        assert.equal(await page.locator('.faq-item__btn').nth(1).getAttribute('aria-expanded'), 'true')

        await scrollToSelector('#footer')
        await page.click('.contact__copy-btn')
        await page.waitForTimeout(150)
        const copyLabel = (await page.locator('.contact__copy-btn').textContent()) || ''
        if (!/Copied/i.test(copyLabel)) {
          issues.push(`[${vp.name}] Footer copy button failed without clipboard permission override: got "${copyLabel}"`)
        }

        await page.route('**/api/chat', async (route) => {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ reply: 'Mocked verified response: NotePilot uses LangGraph and pgvector.' }),
          })
        })
        await page.click('.about-chat__launcher')
        assert.equal(await page.getAttribute('#about-chat-panel', 'hidden'), null)
        await page.waitForTimeout(260)
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${prefix}-chat.png`) })
        await page.fill('#about-chat-input', 'What has he built with LangGraph?')
        await page.click('.about-chat__composer button[type="submit"]')
        await page.waitForTimeout(250)
        assert.match(
          (await page.locator('.about-chat__transcript').textContent()) || '',
          /LangGraph|not connected/i,
        )
        await page.click('button[aria-label="Start a new conversation"]')
        await page.keyboard.press('Escape')
        assert.notEqual(await page.getAttribute('#about-chat-panel', 'hidden'), null)
      } catch (flowErr) {
        issues.push(`[${vp.name}] Interactive flow error: ${flowErr.message}`)
      }
      }

      assert.deepEqual(pageErrors, [], `[${vp.name}] Uncaught pageerror: ${pageErrors.join(' | ')}`)
      assert.deepEqual(consoleErrors, [], `[${vp.name}] Console error: ${consoleErrors.join(' | ')}`)
      assert.deepEqual(localHttpErrors, [], `[${vp.name}] Local HTTP error: ${localHttpErrors.join(' | ')}`)

      await context.close()
    }

    if (issues.length > 0) {
      console.error('\n[E2E AUDIT ISSUES DETECTED]\n- ' + issues.join('\n- '))
      process.exitCode = 1
    } else {
      console.log('\n[E2E SUITE PASSED] All viewports, flows, reveals, and layout invariants verified cleanly.')
    }
  } finally {
    await browser?.close()
    if (server?.pid) {
      if (process.platform === 'win32') {
        spawn('taskkill', ['/pid', String(server.pid), '/t', '/f'], { stdio: 'ignore' })
      } else {
        server.kill('SIGTERM')
      }
    }
  }
}

run()
  .then(() => {
    process.exit(process.exitCode || 0)
  })
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
