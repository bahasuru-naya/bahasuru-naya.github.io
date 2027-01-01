import { useEffect, useMemo, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { allProjects, categories } from '../data/projects'

const ASPECT_CYCLE = ['380/242', '380/268', '380/228', '380/258', '380/242', '380/268']
const INITIAL_GRID_COUNT = 6

export default function ProjectsGridSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [colCount, setColCount] = useState(() => {
    if (typeof window === 'undefined') return 3
    if (window.innerWidth <= 809.98) return 1
    if (window.innerWidth <= 1199.98) return 2
    return 3
  })

  useEffect(() => {
    const mqSingle = window.matchMedia('(max-width: 809.98px)')
    const mqTwo = window.matchMedia('(min-width: 810px) and (max-width: 1199.98px)')
    const sync = () => setColCount(mqSingle.matches ? 1 : mqTwo.matches ? 2 : 3)
    sync()
    mqSingle.addEventListener('change', sync)
    mqTwo.addEventListener('change', sync)
    return () => {
      mqSingle.removeEventListener('change', sync)
      mqTwo.removeEventListener('change', sync)
    }
  }, [])

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allProjects.filter((p) => {
      const catMatch =
        activeCategory === 'all' ||
        (Array.isArray(p.category) ? p.category.includes(activeCategory) : p.category === activeCategory)
      if (!catMatch) return false
      if (!q) return true
      const haystack = `${p.title} ${p.description} ${p.badge || ''} ${p.type} ${p.technologies.join(' ')}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [activeCategory, searchQuery])

  const visible = useMemo(() => {
    if (activeCategory !== 'all' || searchQuery.trim() !== '' || showAll) return filtered
    return filtered.slice(0, INITIAL_GRID_COUNT)
  }, [activeCategory, filtered, searchQuery, showAll])

  const columns = useMemo(() => {
    const cols = Array.from({ length: colCount }, () => [])
    visible.forEach((proj, idx) => {
      cols[idx % colCount].push({ proj, globalIdx: idx })
    })
    return cols
  }, [visible, colCount])

  const categoryCounts = useMemo(() => {
    const map = { all: allProjects.length }
    for (const cat of categories) {
      if (cat.id !== 'all') {
        map[cat.id] = allProjects.filter((p) =>
          Array.isArray(p.category) ? p.category.includes(cat.id) : p.category === cat.id,
        ).length
      }
    }
    return map
  }, [])

  const handleCategoryChange = (id) => {
    setActiveCategory(id)
    setShowAll(false)
  }

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      window.__lenis?.resize()
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(raf)
  }, [activeCategory, searchQuery, showAll, colCount])

  return (
    <section id="otherprojects" className="op">
      <header className="op__head">
        <h2 className="op__title" data-blur-group="">
          <span className="blur-word">All*Projects</span>
        </h2>
        <p className="op__sub reveal-up">
          Every build across AI &amp; ML, full-stack web, 3D WebGL, embedded TinyML, and mobile.
        </p>
        <p className="op__hint reveal-up">Click any project tile for architecture, features, and source links.</p>

        <div className="op__controls reveal-up">
          <div className="op__filters" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`op__filter ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="op__filter-count">{categoryCounts[cat.id]}</span>
              </button>
            ))}
          </div>

          <div className="op__search-row">
            <label className="op__search" aria-label="Search projects">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, stack (LangGraph, ESP32, React, FastAPI)..."
              />
              {searchQuery && (
                <button
                  type="button"
                  className="op__search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </label>
            <span className="op__result-meta">
              Showing {visible.length} of {filtered.length}
            </span>
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="op__empty">
          <p>No projects match “{searchQuery}” in this category.</p>
          <button
            type="button"
            className="op__load"
            onClick={() => {
              setSearchQuery('')
              setActiveCategory('all')
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="op__grid">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="op__col">
              {col.map(({ proj, globalIdx }) => (
                <button
                  key={proj.id}
                  type="button"
                  className="op__item"
                  style={{
                    aspectRatio: ASPECT_CYCLE[globalIdx % ASPECT_CYCLE.length],
                    '--card-delay': `${Math.min(globalIdx, 11) * 32}ms`,
                  }}
                  onClick={() => onSelectProject(proj)}
                  aria-label={`Open details for ${proj.title}`}
                >
                  <img src={proj.image} alt={proj.title} loading="lazy" decoding="async" />
                  <div className="op__overlay" aria-hidden="true">
                    <div className="op__overlay-top">
                      <span className="op__pill">{proj.badge || proj.type}</span>
                      {proj.demo && <span className="op__pill op__pill--accent">Live</span>}
                    </div>
                    <div className="op__overlay-bottom">
                      <h3 className="op__overlay-title">{proj.title}</h3>
                      <p className="op__overlay-tech">{proj.technologies.slice(0, 3).join(' · ')}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      {activeCategory === 'all' && searchQuery.trim() === '' && filtered.length > INITIAL_GRID_COUNT && (
        <div className="op__more">
          <button
            className="op__load"
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'Show Compact (6)' : `Load All (${filtered.length})`}
          </button>
        </div>
      )}
    </section>
  )
}
