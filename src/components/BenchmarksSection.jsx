import { useEffect, useRef, useState } from 'react'
import ArrowUpRight from './ArrowUpRight'
import { allProjects } from '../data/projects'
import { technicalBenchmarks } from '../data/portfolio'

export default function BenchmarksSection({ onSelectProject }) {
  const slidesRef = useRef(null)
  const trackRef = useRef(null)
  const viewportRef = useRef(null)
  const [mobileIdx, setMobileIdx] = useState(0)

  const repeatedBenchmarks = [...technicalBenchmarks, ...technicalBenchmarks, ...technicalBenchmarks]
  const n = technicalBenchmarks.length

  useEffect(() => {
    const slides = slidesRef.current
    const track = trackRef.current
    const viewport = viewportRef.current
    if (!slides || !track) return

    let currentIdx = n
    let startX = null
    let dragOffset = 0
    let wasDragged = false
    let pauseTimer = null
    let sectionVisible = false
    let targetMobileIdx = 0

    const isDesktop = () => window.innerWidth >= 1200

    const applyTransform = (animate) => {
      track.classList.toggle('is-anim', animate)
      track.style.transform = isDesktop() ? `translateX(${-currentIdx * 370 + dragOffset}px)` : ''
    }

    const getMobileStep = () => {
      const card = viewport?.querySelector('.tm__card:not([aria-hidden="true"])')
      if (!card || !track) return 312
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '12') || 12
      return card.offsetWidth + gap
    }

    const scrollMobileBy = (delta) => {
      if (!viewport) return
      const step = getMobileStep()
      const current =
        Math.abs(targetMobileIdx * step - viewport.scrollLeft) > step * 0.45
          ? Math.max(0, Math.min(n - 1, Math.round(viewport.scrollLeft / step)))
          : targetMobileIdx
      const nextIdx = ((current + delta) % n + n) % n
      targetMobileIdx = nextIdx
      setMobileIdx(nextIdx)
      const maxLeft = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
      const targetLeft = Math.min(maxLeft, nextIdx * step)
      viewport.scrollTo({ left: targetLeft, behavior: 'smooth' })
    }

    const stepBy = (delta) => {
      if (!isDesktop()) {
        scrollMobileBy(delta)
        return
      }
      currentIdx += delta
      dragOffset = 0
      applyTransform(true)
    }

    const onTransitionEnd = (e) => {
      if (e.target !== track) return
      if (currentIdx < n || currentIdx >= 2 * n) {
        currentIdx = ((currentIdx % n) + n) % n + n
        applyTransform(false)
      }
    }

    const onPointerDown = (e) => {
      if (!isDesktop() || e.button !== 0 || e.target.closest('button')) return
      startX = e.clientX
      dragOffset = 0
      wasDragged = false
      track.setPointerCapture(e.pointerId)
      track.style.cursor = 'grabbing'
    }

    const onPointerMove = (e) => {
      if (startX === null) return
      dragOffset = e.clientX - startX
      if (Math.abs(dragOffset) > 6) wasDragged = true
      applyTransform(false)
    }

    const onPointerUp = () => {
      if (startX === null) return
      startX = null
      track.style.cursor = ''
      const delta = wasDragged ? Math.round(-dragOffset / 370) : 0
      dragOffset = 0
      stepBy(delta)
    }

    const onViewportScroll = () => {
      if (!viewport || isDesktop()) return
      const step = getMobileStep()
      const idx = Math.max(0, Math.min(n - 1, Math.round(viewport.scrollLeft / step)))
      targetMobileIdx = idx
      setMobileIdx(idx)
    }

    const onResize = () => applyTransform(false)

    track.addEventListener('transitionend', onTransitionEnd)
    track.addEventListener('pointerdown', onPointerDown)
    track.addEventListener('pointermove', onPointerMove)
    track.addEventListener('pointerup', onPointerUp)
    track.addEventListener('pointercancel', onPointerUp)
    viewport?.addEventListener('scroll', onViewportScroll, { passive: true })
    window.addEventListener('resize', onResize)

    const prevBtns = slides.querySelectorAll('.tm__arrow--prev, .bench-nav__btn--prev')
    const nextBtns = slides.querySelectorAll('.tm__arrow--next, .bench-nav__btn--next')
    const onPrev = () => stepBy(-1)
    const onNext = () => stepBy(1)
    prevBtns.forEach((btn) => btn.addEventListener('click', onPrev))
    nextBtns.forEach((btn) => btn.addEventListener('click', onNext))

    applyTransform(false)

    let mobileTimer = null
    let sectionObserver = null
    if (viewport && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let paused = false
      const pause = () => {
        paused = true
        if (pauseTimer) clearTimeout(pauseTimer)
      }
      const resume = () => {
        if (pauseTimer) clearTimeout(pauseTimer)
        pauseTimer = setTimeout(() => {
          paused = false
        }, 5000)
      }
      sectionObserver = new IntersectionObserver(
        ([entry]) => {
          sectionVisible = entry.isIntersecting
        },
        { threshold: 0.25 },
      )
      sectionObserver.observe(slides)
      viewport.addEventListener('touchstart', pause, { passive: true })
      viewport.addEventListener('touchend', resume, { passive: true })
      viewport.addEventListener('pointerdown', pause, { passive: true })
      mobileTimer = window.setInterval(() => {
        if (paused || !sectionVisible || isDesktop()) return
        scrollMobileBy(1)
      }, 6000)

      return () => {
        if (mobileTimer) clearInterval(mobileTimer)
        if (pauseTimer) clearTimeout(pauseTimer)
        sectionObserver?.disconnect()
        viewport.removeEventListener('touchstart', pause)
        viewport.removeEventListener('touchend', resume)
        viewport.removeEventListener('pointerdown', pause)
        track.removeEventListener('transitionend', onTransitionEnd)
        track.removeEventListener('pointerdown', onPointerDown)
        track.removeEventListener('pointermove', onPointerMove)
        track.removeEventListener('pointerup', onPointerUp)
        track.removeEventListener('pointercancel', onPointerUp)
        viewport.removeEventListener('scroll', onViewportScroll)
        window.removeEventListener('resize', onResize)
        prevBtns.forEach((btn) => btn.removeEventListener('click', onPrev))
        nextBtns.forEach((btn) => btn.removeEventListener('click', onNext))
      }
    }

    return () => {
      track.removeEventListener('transitionend', onTransitionEnd)
      track.removeEventListener('pointerdown', onPointerDown)
      track.removeEventListener('pointermove', onPointerMove)
      track.removeEventListener('pointerup', onPointerUp)
      track.removeEventListener('pointercancel', onPointerUp)
      viewport?.removeEventListener('scroll', onViewportScroll)
      window.removeEventListener('resize', onResize)
      prevBtns.forEach((btn) => btn.removeEventListener('click', onPrev))
      nextBtns.forEach((btn) => btn.removeEventListener('click', onNext))
    }
  }, [n])

  const openProjectById = (projectId) => {
    const project = allProjects.find((p) => p.id === projectId)
    if (project && onSelectProject) onSelectProject(project)
  }

  return (
    <section id="benchmarks" className="benchmarks">
      <div className="label-bar">
        <span data-scramble="">© Engineering Impact · ඉංජිනේරු මිනුම්</span>
        <span data-scramble="">[Impact_Metrics©]</span>
        <span data-scramble="">Verified Benchmarks</span>
      </div>

      <div className="benchmarks__head">
        <span className="expertise-band__eyebrow reveal-up">[ Measurable Outcomes ]</span>
        <h2 className="tm__title benchmarks__title" data-blur-group="">
          <span className="blur-word">Verified</span>{' '}
          <span className="blur-word">Engineering</span>{' '}
          <span className="blur-word">Benchmarks</span>
        </h2>
      </div>

      <div ref={slidesRef} className="tm__slides">
        <div ref={viewportRef} className="tm__viewport">
          <ul ref={trackRef} className="tm__track">
            {repeatedBenchmarks.map((item, idx) => {
              const isClone = idx < n || idx >= 2 * n
              return (
                <li key={idx} className="tm__card bench-card" aria-hidden={isClone ? 'true' : undefined}>
                  <div className="bench-card__top">
                    <span className="bench-card__metric">{item.metric}</span>
                    <span className="bench-card__unit">{item.unit}</span>
                  </div>
                  <h3 className="bench-card__title">{item.title}</h3>
                  <p className="tm__text">{item.summary}</p>
                  <div className="bench-card__tags">
                    {item.stack.map((tech) => (
                      <span key={tech} className="bench-card__tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="bench-card__btn"
                    tabIndex={isClone ? -1 : undefined}
                    onClick={() => openProjectById(item.projectId)}
                  >
                    Inspect Project
                    <ArrowUpRight size={13} />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <button className="tm__arrow tm__arrow--prev" type="button" aria-label="Previous benchmark">
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <path
              fill="none"
              stroke="#fff"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M22.5 12.5 15 20l7.5 7.5"
            />
          </svg>
        </button>

        <button className="tm__arrow tm__arrow--next" type="button" aria-label="Next benchmark">
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <path
              fill="none"
              stroke="#fff"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17.5 12.5 25 20l-7.5 7.5"
            />
          </svg>
        </button>

        <div className="bench-nav">
          <button
            className="bench-nav__btn bench-nav__btn--prev"
            type="button"
            aria-label="Previous benchmark"
          >
            ←
          </button>
          <span className="bench-nav__meta">
            Swipe · {String(mobileIdx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          <button
            className="bench-nav__btn bench-nav__btn--next"
            type="button"
            aria-label="Next benchmark"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
