// @vitest-environment node
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  allProjects,
  categories,
  featuredIds,
} from '../../src/data/projects.js'
import {
  certificationsData,
  expertiseAreas,
  journeyRows,
  profile,
  publicationsData,
  qualificationTabs,
  quickFacts,
  reelNodes,
  skillStackGroups,
  skillsetData,
  statsData,
  technicalBenchmarks,
  tickerItems,
} from '../../src/data/portfolio.js'
import viteConfig from '../../vite.config.js'

const ROOT = path.resolve(import.meta.dirname, '..', '..')
const PUBLIC_DIR = path.join(ROOT, 'public')
const SRC_DIR = path.join(ROOT, 'src')

function readAllFiles(dir, exts = ['.js', '.jsx', '.css']) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...readAllFiles(full, exts))
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push({ path: full, content: fs.readFileSync(full, 'utf8') })
    }
  }
  return out
}

describe('Portfolio & Project Data Integrity', () => {
  it('contains 30 uniquely identified projects with valid categories and local images', () => {
    expect(allProjects).toHaveLength(30)
    const ids = new Set(allProjects.map((p) => p.id))
    expect(ids.size).toBe(30)

    const validCategories = new Set(
      categories.map((c) => c.id).filter((id) => id !== 'all'),
    )

    for (const project of allProjects) {
      expect(project.title).toBeTruthy()
      expect(Array.isArray(project.category)).toBe(true)
      expect(project.category.length).toBeGreaterThan(0)
      expect(project.category.every((c) => validCategories.has(c))).toBe(true)
      expect(project.description).toBeTruthy()
      expect(Array.isArray(project.technologies)).toBe(true)
      expect(project.technologies.length).toBeGreaterThan(0)
      expect(project.image).toMatch(/^\/image\//)
      const assetPath = path.join(PUBLIC_DIR, project.image.replace(/^\//, ''))
      expect(fs.existsSync(assetPath)).toBe(true)
    }
  })

  it('resolves every featured project and reel node image cleanly', () => {
    const byId = new Map(allProjects.map((p) => [p.id, p]))
    expect(featuredIds).toHaveLength(6)
    for (const fid of featuredIds) {
      expect(byId.has(fid)).toBe(true)
    }

    expect(reelNodes).toHaveLength(23)
    for (const node of reelNodes) {
      expect(byId.has(node.projectId)).toBe(true)
      const linked = byId.get(node.projectId)
      expect(fs.existsSync(path.join(PUBLIC_DIR, linked.image.replace(/^\//, '')))).toBe(true)
    }
  })

  it('has complete profile, skillset, experience, publication, certification, benchmark, and FAQ datasets', () => {
    expect(profile.name).toBe('Bahasuru Nayanakantha')
    expect(profile.email).toContain('@')
    expect(profile.cvUrl).toMatch(/^https:\/\//)

    expect(statsData).toHaveLength(4)
    expect(Object.keys(qualificationTabs)).toHaveLength(3)
    expect(tickerItems).toHaveLength(12)
    expect(Object.keys(skillsetData)).toHaveLength(5)
    expect(expertiseAreas).toHaveLength(3)
    expect(skillStackGroups).toHaveLength(6)
    expect(journeyRows).toHaveLength(6)
    expect(publicationsData.items).toHaveLength(2)
    expect(certificationsData.items).toHaveLength(10)
    expect(technicalBenchmarks).toHaveLength(6)
    expect(quickFacts).toHaveLength(6)

    const byId = new Map(allProjects.map((p) => [p.id, p]))
    for (const bench of technicalBenchmarks) {
      expect(byId.has(bench.projectId)).toBe(true)
    }
  })
})

describe('SEO, AI Search (GEO), Deployment & UI Guardrails', () => {
  it('provides GitHub Pages deployment files and valid root Vite configuration', () => {
    expect(viteConfig.base).toBe('/')
    expect(typeof viteConfig.build?.rollupOptions?.output?.manualChunks).toBe('function')
    expect(fs.existsSync(path.join(PUBLIC_DIR, '.nojekyll'))).toBe(true)
  })

  it('ships robots.txt, sitemap.xml, llms.txt, and llms-full.txt with canonical URLs', () => {
    const expectedFiles = ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']
    for (const name of expectedFiles) {
      const fullPath = path.join(PUBLIC_DIR, name)
      expect(fs.existsSync(fullPath)).toBe(true)
      const content = fs.readFileSync(fullPath, 'utf8')
      expect(content.length).toBeGreaterThan(80)
      expect(content).toContain('bahasuru-naya.github.io')
    }
  })

  it('contains valid JSON-LD schema and reachable OG/Twitter image in index.html', () => {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
    expect(html).toContain('https://bahasuru-naya.github.io/image/dp.jpg')
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'image/dp.jpg'))).toBe(true)

    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    expect(ldMatch).not.toBeNull()
    const parsed = JSON.parse(ldMatch[1])
    expect(Array.isArray(parsed['@graph'])).toBe(true)
    const types = parsed['@graph'].map((item) => item['@type'])
    expect(types).toEqual(expect.arrayContaining(['Person', 'WebSite', 'ProfilePage', 'FAQPage']))
  })

  it('removes legacy Unicode ↗ symbols, open-to-work banners, 3D flip hints, and countdown markup', () => {
    const sourceFiles = readAllFiles(SRC_DIR, ['.js', '.jsx', '.css'])
    for (const file of sourceFiles) {
      expect(file.content, `${file.path} should not contain Unicode ↗`).not.toContain('↗')
      expect(file.content, `${file.path} should not contain 3D Physics Pass`).not.toContain('3D Physics Pass')
      expect(file.content, `${file.path} should not contain grad-countdown`).not.toContain('grad-countdown')
      expect(file.content, `${file.path} should not contain hero__availability`).not.toContain('hero__availability')
      expect(file.content, `${file.path} should not contain recruiter-strip`).not.toContain('recruiter-strip')
    }
  })
})
