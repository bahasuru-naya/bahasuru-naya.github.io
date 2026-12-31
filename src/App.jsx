import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import HeroSection from './components/HeroSection'
import ReelsSection from './components/ReelsSection'
import AboutSection from './components/AboutSection'
import TickerSection from './components/TickerSection'
import WorkCarouselSection from './components/WorkCarouselSection'
import ProjectsGridSection from './components/ProjectsGridSection'
import SkillsetSection from './components/SkillsetSection'
import ExperienceSection from './components/ExperienceSection'
import CertificationsSection from './components/CertificationsSection'
import PublicationsSection from './components/PublicationsSection'
import BenchmarksSection from './components/BenchmarksSection'
import QuickFactsSection from './components/QuickFactsSection'
import ContactFooter from './components/ContactFooter'
import AboutChat from './components/AboutChat'

const ProjectModal = lazy(() => import('./components/ProjectModal'))

gsap.registerPlugin(ScrollTrigger)

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [showTop, setShowTop] = useState(false)
  const mainRef = useRef(null)
  const progressRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.__lenis = lenis

    const scrambleRafs = new Set()

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: mainRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        })
      }

      const revealTargets = gsap.utils
        .toArray('.reveal-up')
        .filter((el) => !el.matches('.expertise-card, .stack-card, .publication, .about-stat, .faq-item'))

      const revealBatch = (batch) => {
        const pending = batch.filter((el) => !el.classList.contains('is-revealed'))
        if (!pending.length) return
        gsap.to(pending, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.04,
          onComplete: () => {
            pending.forEach((el) => el.classList.add('is-revealed'))
            gsap.set(pending, { clearProps: 'transform,opacity' })
          },
        })
      }

      if (revealTargets.length) {
        ScrollTrigger.batch(revealTargets, {
          start: 'top 92%',
          once: true,
          onEnter: revealBatch,
          onEnterBack: revealBatch,
        })
      }

      const cardBatchReveal = (batch) => {
        const pending = batch.filter((el) => !el.dataset.revealed)
        if (!pending.length) return
        pending.forEach((el) => {
          el.dataset.revealed = '1'
        })
        gsap.fromTo(
          pending,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            ease: 'power3.out',
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
        )
      }

      ScrollTrigger.batch(
        '.expertise-card, .stack-card, .publication, .about-stat, .faq-item',
        {
          start: 'top 92%',
          once: true,
          onEnter: cardBatchReveal,
          onEnterBack: cardBatchReveal,
        },
      )

      gsap.utils.toArray('[data-blur-group]').forEach((group) => {
        const words = group.querySelectorAll('.blur-word')
        const revealBlur = () => {
          if (group.dataset.revealed) return
          group.dataset.revealed = '1'
          gsap.to(words, {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.78,
            ease: 'power3.out',
            stagger: 0.07,
            onComplete: () => {
              words.forEach((w) => w.classList.add('is-revealed'))
              gsap.set(words, { clearProps: 'filter,transform,opacity' })
            },
          })
        }
        ScrollTrigger.create({
          trigger: group,
          start: 'top 90%',
          once: true,
          onEnter: revealBlur,
          onEnterBack: revealBlur,
        })
      })

      const segmenter =
        typeof Intl !== 'undefined' && Intl.Segmenter
          ? new Intl.Segmenter('en', { granularity: 'grapheme' })
          : null

      document.querySelectorAll('[data-scramble]').forEach((el) => {
        const original = el.dataset.origText || el.textContent || ''
        el.dataset.origText = original
        const chars = segmenter
          ? Array.from(segmenter.segment(original), (s) => s.segment)
          : [...original]

        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () => {
            let frame = 0
            const step = () => {
              frame++
              el.textContent = chars
                .map((ch, idx) => {
                  if (ch === ' ' || idx < (frame / 22) * chars.length) return ch
                  // Preserve Sinhala/symbol clusters rather than corrupting Indic combining marks
                  return /[\u0D80-\u0DFF]/.test(ch)
                    ? ch
                    : SCRAMBLE_CHARS[(Math.random() * 52) | 0]
                })
                .join('')
              if (frame < 22) {
                const id = requestAnimationFrame(step)
                scrambleRafs.add(id)
              } else {
                el.textContent = original
              }
            }
            step()
          },
        })
      })
    }, mainRef)

    let active = true
    let resizeTimer = null
    const refreshScroll = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        if (!active) return
        lenis.resize()
        ScrollTrigger.refresh()
      }, 160)
    }
    const ro = new ResizeObserver(refreshScroll)
    if (mainRef.current) ro.observe(mainRef.current)
    document.fonts?.ready.then(refreshScroll).catch(() => {})

    return () => {
      active = false
      clearTimeout(resizeTimer)
      ro.disconnect()
      scrambleRafs.forEach((id) => cancelAnimationFrame(id))
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  const handleNavigate = (hash) => {
    if (window.__lenis) {
      window.__lenis.scrollTo(hash, { offset: 0, duration: 1.4 })
    } else {
      const target = document.querySelector(hash)
      target?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <Preloader />
      <div className="scroll-progress-wrap" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress" />
      </div>
      <div className="rails" aria-hidden="true" />
      <Navbar onNavigate={handleNavigate} />

      <main ref={mainRef} id="main">
        <div className="page-noise" aria-hidden="true">
          <div className="page-noise__grain" />
        </div>

        <HeroSection onNavigate={handleNavigate} />
        <ReelsSection onSelectProject={setSelectedProject} onNavigate={handleNavigate} />
        <AboutSection onNavigate={handleNavigate} />
        <TickerSection />
        <WorkCarouselSection onSelectProject={setSelectedProject} />
        <ProjectsGridSection onSelectProject={setSelectedProject} />
        <SkillsetSection />
        <ExperienceSection />
        <CertificationsSection />
        <PublicationsSection />
        <BenchmarksSection onSelectProject={setSelectedProject} />
        <QuickFactsSection />
        <ContactFooter />
      </main>

      <button
        type="button"
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        aria-label="Scroll back to top"
        onClick={() => handleNavigate('#hero')}
      >
        ▲
      </button>

      <AboutChat />

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onSelectProject={setSelectedProject}
          />
        </Suspense>
      )}
    </>
  )
}
