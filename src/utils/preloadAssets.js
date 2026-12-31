import { allProjects, featuredIds } from '../data/projects'
import { reelNodes } from '../data/portfolio'

const GRID_MOTION_IMAGES = Array.from({ length: 8 }, (_, idx) => `/assets/${idx + 1}.jpeg`)
const STATIC_IMAGES = [
  '/assets/logo-landing.webp',
  '/assets/myid1.png',
  '/assets/myid2.png',
  '/image/quick_facts.jpg',
]

let started = false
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

  if (!started) {
    started = true
    // Warm remaining project gallery images immediately after critical batch queues
    Promise.resolve().then(() => {
      remainingImages.forEach((src) => {
        preloadImage(src)
      })
    })
  }

  return criticalPromise
}
