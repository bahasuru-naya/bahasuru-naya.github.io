import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'
import BnLogo from './BnLogo'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Case Studies' },
  { id: 'otherprojects', label: 'All Projects' },
  { id: 'skillset', label: 'Skillset' },
  { id: 'experience', label: 'Journey' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'publications', label: 'Publications' },
  { id: 'benchmarks', label: 'Benchmarks' },
  { id: 'quickfacts', label: 'Quick Facts' },
  { id: 'footer', label: 'Contact' },
]

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

export default function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSec, setActiveSec] = useState('about')
  const [btnRect, setBtnRect] = useState({ left: 0, top: 0, width: 44, height: 44 })
  const [pillRect, setPillRect] = useState({ left: 0, top: 0, width: 0, height: 0 })
  const btnRef = useRef(null)
  const pillRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const syncGlass = () => {
      if (btnRef.current) {
        const r = btnRef.current.getBoundingClientRect()
        setBtnRect({ left: r.left, top: r.top, width: r.width, height: r.height })
      }
      if (pillRef.current) {
        const r = pillRef.current.getBoundingClientRect()
        setPillRect({ left: r.left, top: r.top, width: r.width, height: r.height })
      }
    }
    syncGlass()
    window.addEventListener('resize', syncGlass)
    document.fonts?.ready.then(syncGlass)
    const ro = new ResizeObserver(syncGlass)
    const navEl = btnRef.current?.closest('header')
    if (navEl) ro.observe(navEl)
    return () => {
      window.removeEventListener('resize', syncGlass)
      ro.disconnect()
    }
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (!sections.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSec(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onPointerDown = (e) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  const scrambleLabel = (el, original) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    const step = (now) => {
      const progress = Math.min(1, (now - start) / 420)
      const revealed = Math.floor(progress * original.length)
      el.textContent =
        progress < 0.08
          ? ' '
          : [...original]
              .map((ch, idx) =>
                ch === ' ' || idx < revealed
                  ? ch
                  : Math.random() < 0.3
                    ? ' '
                    : SCRAMBLE_CHARS[(Math.random() * 52) | 0],
              )
              .join('')
      if (progress < 1) {
        el.__raf = requestAnimationFrame(step)
      } else {
        el.textContent = original
      }
    }
    if (el.__raf) cancelAnimationFrame(el.__raf)
    el.__raf = requestAnimationFrame(step)
  }

  const resetLabel = (el, original) => {
    if (el.__raf) cancelAnimationFrame(el.__raf)
    el.textContent = original
  }

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(`#${id}`)
  }

  return (
    <>
      <header className="nav">
        <a
          className="nav__logo"
          href="#hero"
          aria-label={`${profile.name} home`}
          onClick={(e) => handleLinkClick(e, 'hero')}
        >
          <span className="logo" style={{ width: 38, height: 38 }}>
            <BnLogo width={38} height={38} />
          </span>
        </a>

        <div className="nav__center">
          <span className="nav__loc">{profile.location}</span>
          <nav ref={pillRef} className="nav__sections" aria-label="Section quick navigation">
            {NAV_ITEMS.slice(0, 6).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSec === item.id ? 'is-active' : ''}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                <span className="nav__roll" data-text={item.label}>
                  <span>{item.label}</span>
                </span>
              </a>
            ))}
          </nav>
        </div>

        <button
          ref={btnRef}
          className="nav__btn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="nav__bar nav__bar--top" />
          <span className="nav__bar nav__bar--bottom" />
        </button>
      </header>

      <div className="nav-glass" aria-hidden="true">
        {pillRect.width > 0 && (
          <span
            className="nav-glass__pill"
            style={{
              left: `${pillRect.left}px`,
              top: `${pillRect.top}px`,
              width: `${pillRect.width}px`,
              height: `${pillRect.height}px`,
              display: 'block',
            }}
          />
        )}
        <span
          className="nav-glass__btn"
          style={{
            left: `${btnRect.left}px`,
            top: `${btnRect.top}px`,
            width: `${btnRect.width}px`,
            height: `${btnRect.height}px`,
            display: btnRect.width ? 'block' : 'none',
          }}
        />
      </div>

      <div
        className="menu-scrim"
        hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />

      <nav
        ref={menuRef}
        id="site-menu"
        className="menu"
        aria-label="Main"
        data-lenis-prevent=""
        hidden={!menuOpen}
      >
        <ul>
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id} style={{ '--i': idx }}>
              <a
                href={`#${item.id}`}
                aria-label={item.label}
                onClick={(e) => handleLinkClick(e, item.id)}
                onMouseEnter={(e) => {
                  const span = e.currentTarget.querySelector('.menu__label')
                  if (span) scrambleLabel(span, item.label)
                }}
                onMouseLeave={(e) => {
                  const span = e.currentTarget.querySelector('.menu__label')
                  if (span) resetLabel(span, item.label)
                }}
              >
                <span className="menu__label">{item.label}</span>
                <svg
                  className="menu__arrow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <div className="menu__socials">
          <a
            className="menu__social"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.13-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <a
            className="menu__social"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
              <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
            </svg>
          </a>
          <a
            className="menu__social menu__social--cv"
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Resume / CV"
          >
            CV
          </a>
        </div>
      </nav>
    </>
  )
}
