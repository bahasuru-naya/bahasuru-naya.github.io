import { useEffect, useRef } from 'react'
import { allProjects } from '../data/projects'
import { technicalBenchmarks } from '../data/portfolio'

export default function BenchmarksSection({ onSelectProject }) {
  const slidesRef = useRef(null)
  const trackRef = useRef(null)
  const viewportRef = useRef(null)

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

    const isDesktop = () => window.innerWidth >= 1200

    const applyTransform = (animate) => {
      track.classList.toggle('is-anim', animate)
      track.style.transform = isDesktop() ? `translateX(${-currentIdx * 370 + dragOffset}px)` : ''
    }

    const stepBy = (delta) => {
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

    const onResize = () => applyTransform(false)

    track.addEventListener('transitionend', onTransitionEnd)
    track.addEventListener('pointerdown', onPointerDown)
    track.addEventListener('pointermove', onPointerMove)
    track.addEventListener('pointerup', onPointerUp)
    track.addEventListener('pointercancel', onPointerUp)
    window.addEventListener('resize', onResize)

    const prevBtn = slides.querySelector('.tm__arrow--prev')
    const nextBtn = slides.querySelector('.tm__arrow--next')
    const onPrev = () => stepBy(-1)
    const onNext = () => stepBy(1)
    prevBtn?.addEventListener('click', onPrev)
    nextBtn?.addEventListener('click', onNext)

    applyTransform(false)

    let mobileTimer = null
    if (viewport && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let paused = false
      const pause = () => {
        paused = true
      }
      const resume = () => {
        setTimeout(() => {
          paused = false
        }, 4000)
      }
      viewport.addEventListener('touchstart', pause, { passive: true })
      viewport.addEventListener('touchend', resume, { passive: true })
      mobileTimer = window.setInterval(() => {
        if (paused || isDesktop()) return
        const card = viewport.querySelector('.tm__card:not([aria-hidden="true"])')
        if (!card) return
        const step = card.offsetWidth + 4
        const maxLeft = viewport.scrollWidth - viewport.clientWidth - 2
        viewport.scrollTo({
          left: viewport.scrollLeft >= maxLeft ? 0 : viewport.scrollLeft + step,
          behavior: 'smooth',
        })
      }, 5000)
    }

    return () => {
      if (mobileTimer) clearInterval(mobileTimer)
      track.removeEventListener('transitionend', onTransitionEnd)
      track.removeEventListener('pointerdown', onPointerDown)
      track.removeEventListener('pointermove', onPointerMove)
      track.removeEventListener('pointerup', onPointerUp)
      track.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('resize', onResize)
      prevBtn?.removeEventListener('click', onPrev)
      nextBtn?.removeEventListener('click', onNext)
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
                    Inspect Project ↗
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
      </div>
    </section>
  )
}
