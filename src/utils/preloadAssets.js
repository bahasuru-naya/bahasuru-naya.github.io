import { allProjects, featuredIds } from '../data/projects'
import { reelNodes } from '../data/portfolio'

const GRID_MOTION_IMAGES = Array.from({ length: 8 }, (_, idx) => `/assets/${idx + 1}.jpeg`)
const STATIC_IMAGES = [
  '/assets/logo-landing.webp',
  '/assets/myid1.png',
  '/assets/myid2.png',
  '/image/quick_facts.jpg',
]

let backgroundStarted = false
let criticalPromise = null

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.decoding = 'async'
    const done = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(resolve)
      } else {
        resolve()
      }
    }
    img.onload = done
    img.onerror = resolve
    img.src = src
    if (img.complete) done()
  })
}

function warmInBatches(urls, concurrency = 4) {
  let cursor = 0
  const next = () => {
    if (cursor >= urls.length) return Promise.resolve()
    const url = urls[cursor++]
    return preloadImage(url).then(next)
  }
  return Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, next))
}

export function warmAllPortfolioAssets() {
  if (criticalPromise) return criticalPromise

  const reelAndFeaturedIds = new Set([
    ...reelNodes.map((n) => n.projectId),
    ...featuredIds,
  ])

  const criticalImages = new Set([
    ...STATIC_IMAGES,
    ...GRID_MOTION_IMAGES,
  ])

  for (const proj of allProjects) {
    if (reelAndFeaturedIds.has(proj.id) && proj.image) {
      criticalImages.add(proj.image)
    }
  }

  const remainingImages = allProjects
    .map((p) => p.image)
    .filter((src) => src && !criticalImages.has(src))

  const chunkWarmups = [
    import('../components/ProjectModal'),
    import('../components/ChatMarkdown'),
  ].map((p) => p.catch(() => {}))

  criticalPromise = Promise.all([
    ...chunkWarmups,
    ...[...criticalImages].map(preloadImage),
  ])

  if (!backgroundStarted) {
    backgroundStarted = true
    criticalPromise.then(() => {
      const schedule =
        typeof window !== 'undefined' && 'requestIdleCallback' in window
          ? (fn) => window.requestIdleCallback(fn, { timeout: 1200 })
          : (fn) => window.setTimeout(fn, 180)
      schedule(() => {
        import('../components/Lanyard').catch(() => {})
        warmInBatches(remainingImages, 4)
      })
    })
  }

  return criticalPromise
}
