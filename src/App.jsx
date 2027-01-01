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
    let revealObserver = null
    let onWindowScroll = null
    let scrollSyncRaf = 0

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
        .filter((el) => !el.matches('.publication, .about-stat'))

      const revealBatch = (batch, immediate = false) => {
        const pending = immediate
          ? batch.filter((el) => el.dataset.revealed !== '1')
          : batch.filter(
              (el) => el.dataset.revealed !== '1' && el.dataset.revealing !== '1',
            )
        if (!pending.length) return
        if (immediate) {
          gsap.killTweensOf(pending)
          pending.forEach((el) => {
            el.dataset.revealed = '1'
            el.dataset.revealing = '0'
          })
          gsap.set(pending, { opacity: 1, y: 0, clearProps: 'transform,opacity' })
          return
        }
        pending.forEach((el) => {
          el.dataset.revealing = '1'
        })
        gsap.to(pending, {
          opacity: 1,
          y: 0,
          duration: 0.48,
          ease: 'power3.out',
          stagger: 0.03,
          onComplete: () => {
            pending.forEach((el) => {
              el.dataset.revealed = '1'
              el.dataset.revealing = '0'
            })
            gsap.set(pending, { clearProps: 'transform,opacity' })
          },
        })
      }

      if (revealTargets.length) {
        ScrollTrigger.batch(revealTargets, {
          start: 'top 95%',
          once: true,
          onEnter: (batch) => {
            const passed = batch.filter((el) => el.getBoundingClientRect().bottom < 0)
            const inView = batch.filter((el) => el.getBoundingClientRect().bottom >= 0)
            if (passed.length) revealBatch(passed, true)
            if (inView.length) revealBatch(inView, false)
          },
          onEnterBack: (batch) => revealBatch(batch, true),
        })
      }

      const cardSelector = '.publication, .about-stat'
      const cardTargets = gsap.utils.toArray(cardSelector)
      const cardBatchReveal = (batch, immediate = false) => {
        const pending = immediate
          ? batch.filter((el) => el.dataset.revealed !== '1' || parseFloat(getComputedStyle(el).opacity) < 0.99)
          : batch.filter((el) => el.dataset.revealed !== '1')
        if (!pending.length) return
        pending.forEach((el) => {
          el.dataset.revealed = '1'
        })
        if (immediate) {
          gsap.killTweensOf(pending)
          gsap.set(pending, { y: 0, opacity: 1, clearProps: 'transform,opacity' })
          return
        }
        gsap.fromTo(
          pending,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.out',
            stagger: 0.04,
            clearProps: 'transform,opacity',
          },
        )
      }

      ScrollTrigger.batch(cardSelector, {
        start: 'top 95%',
        once: true,
        onEnter: (batch) => {
          const passed = batch.filter((el) => el.getBoundingClientRect().bottom < 0)
          const inView = batch.filter((el) => el.getBoundingClientRect().bottom >= 0)
          if (passed.length) cardBatchReveal(passed, true)
          if (inView.length) cardBatchReveal(inView, false)
        },
        onEnterBack: (batch) => cardBatchReveal(batch, true),
      })

      const blurGroups = gsap.utils.toArray('[data-blur-group]')
      const revealBlurGroup = (group, immediate = false) => {
        if (group.dataset.revealed === '1') return
        if (!immediate && group.dataset.revealing === '1') return
        const words = group.querySelectorAll('.blur-word')
        if (immediate) {
          gsap.killTweensOf(words)
          group.dataset.revealed = '1'
          group.dataset.revealing = '0'
          words.forEach((w) => {
            w.dataset.revealed = '1'
          })
          gsap.set(words, { opacity: 1, filter: 'blur(0px)', y: 0, clearProps: 'filter,transform,opacity' })
          return
        }
        group.dataset.revealing = '1'
        gsap.to(words, {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          stagger: 0.04,
          onComplete: () => {
            group.dataset.revealed = '1'
            group.dataset.revealing = '0'
            words.forEach((w) => {
              w.dataset.revealed = '1'
            })
            gsap.set(words, { clearProps: 'filter,transform,opacity' })
          },
        })
      }

      blurGroups.forEach((group) => {
        ScrollTrigger.create({
          trigger: group,
          start: 'top 95%',
          once: true,
          onEnter: () => revealBlurGroup(group, group.getBoundingClientRect().bottom < 0),
          onEnterBack: () => revealBlurGroup(group, true),
        })
      })

      const segmenter =
        typeof Intl !== 'undefined' && Intl.Segmenter
          ? new Intl.Segmenter('en', { granularity: 'grapheme' })
          : null

      const scrambleNodes = [...document.querySelectorAll('[data-scramble]')]
      scrambleNodes.forEach((el) => {
        const original = el.dataset.origText || el.textContent || ''
        el.dataset.origText = original
        const chars = segmenter
          ? Array.from(segmenter.segment(original), (s) => s.segment)
          : [...original]

        const runScramble = (immediate = false) => {
          if (el.dataset.scrambled === '1') return
          if (immediate) {
            el.dataset.scrambled = '1'
            el.textContent = original
            return
          }
          el.dataset.scrambled = '1'
          const startedAt = performance.now()
          const duration = 140
          const step = (now) => {
            const progress = Math.min(1, (now - startedAt) / duration)
            if (progress >= 1) {
              el.textContent = original
              return
            }
            const revealedCount = Math.floor(progress * chars.length)
            el.textContent = chars
              .map((ch, idx) => {
                if (ch === ' ' || idx <= revealedCount) return ch
                return /[\u0D80-\u0DFF]/.test(ch)
                  ? ch
                  : SCRAMBLE_CHARS[(Math.random() * 52) | 0]
              })
              .join('')
            const id = requestAnimationFrame(step)
            scrambleRafs.add(id)
          }
          const id = requestAnimationFrame(step)
          scrambleRafs.add(id)
        }

        el.__runScramble = runScramble
        ScrollTrigger.create({
          trigger: el,
          start: 'top 95%',
          once: true,
          onEnter: () => runScramble(false),
          onEnterBack: () => runScramble(true),
        })
      })

      const syncVisibleReveals = () => {
        const threshold = window.innerHeight * 0.98
        const passedReveal = []
        const inViewReveal = []
        revealTargets.forEach((el) => {
          const r = el.getBoundingClientRect()
          if (r.height === 0 && r.width === 0) return
          if (r.bottom < 0) {
            if (el.dataset.revealed !== '1' || parseFloat(getComputedStyle(el).opacity) < 0.99) {
              passedReveal.push(el)
            }
          } else if (el.dataset.revealed !== '1' && el.dataset.revealing !== '1' && r.top <= threshold) {
            inViewReveal.push(el)
          }
        })
        if (passedReveal.length) revealBatch(passedReveal, true)
        if (inViewReveal.length) revealBatch(inViewReveal, false)

        const passedCards = []
        const inViewCards = []
        cardTargets.forEach((el) => {
          const r = el.getBoundingClientRect()
          if (r.height === 0 && r.width === 0) return
          if (r.bottom < 0) {
            if (parseFloat(getComputedStyle(el).opacity) < 0.99) passedCards.push(el)
          } else if (el.dataset.revealed !== '1' && r.top <= threshold) {
            inViewCards.push(el)
          }
        })
        if (passedCards.length) cardBatchReveal(passedCards, true)
        if (inViewCards.length) cardBatchReveal(inViewCards, false)

        blurGroups.forEach((group) => {
          const r = group.getBoundingClientRect()
          if (r.height === 0 && r.width === 0) return
          if (r.bottom < 0) {
            if (group.dataset.revealed !== '1' || group.dataset.revealing === '1') {
              revealBlurGroup(group, true)
            }
          } else if (group.dataset.revealed !== '1' && group.dataset.revealing !== '1' && r.top <= threshold) {
            revealBlurGroup(group, false)
          }
        })

        scrambleNodes.forEach((el) => {
          if (el.dataset.scrambled === '1') return
          const r = el.getBoundingClientRect()
          if (r.height === 0 && r.width === 0) return
          if (r.bottom < 0) el.__runScramble?.(true)
          else if (r.top <= threshold) el.__runScramble?.(false)
        })
      }

      if (typeof IntersectionObserver !== 'undefined') {
        revealObserver = new IntersectionObserver(
          (entries) => {
            const enterReveal = []
            const enterCards = []
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return
              const target = entry.target
              revealObserver?.unobserve(target)
              if (target.matches('.publication, .about-stat')) enterCards.push(target)
              else if (target.hasAttribute('data-blur-group')) revealBlurGroup(target, false)
              else if (target.hasAttribute('data-scramble')) target.__runScramble?.(false)
              else enterReveal.push(target)
            })
            if (enterReveal.length) revealBatch(enterReveal, false)
            if (enterCards.length) cardBatchReveal(enterCards, false)
          },
          { rootMargin: '80px 0px 80px 0px' },
        )
        ;[...revealTargets, ...cardTargets, ...blurGroups, ...scrambleNodes].forEach((el) =>
          revealObserver.observe(el),
        )
      }

      onWindowScroll = () => {
        if (scrollSyncRaf) return
        scrollSyncRaf = requestAnimationFrame(() => {
          scrollSyncRaf = 0
          syncVisibleReveals()
        })
      }
      window.addEventListener('scroll', onWindowScroll, { passive: true })
      ScrollTrigger.addEventListener('refresh', syncVisibleReveals)

      window.__syncReveals = syncVisibleReveals
      requestAnimationFrame(syncVisibleReveals)
    }, mainRef)

    let active = true
    let resizeTimer = null
    const refreshScroll = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        if (!active) return
        lenis.resize()
        ScrollTrigger.refresh()
        window.__syncReveals?.()
      }, 160)
    }
    const ro = new ResizeObserver(refreshScroll)
    if (mainRef.current) ro.observe(mainRef.current)
    document.fonts?.ready.then(refreshScroll).catch(() => {})

    return () => {
      active = false
      delete window.__syncReveals
      clearTimeout(resizeTimer)
      cancelAnimationFrame(scrollSyncRaf)
      if (onWindowScroll) window.removeEventListener('scroll', onWindowScroll)
      revealObserver?.disconnect()
      ro.disconnect()
      scrambleRafs.forEach((id) => cancelAnimationFrame(id))
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  const handleNavigate = (hash) => {
    const offset = hash === '#hero' ? 0 : -64
    if (window.__lenis) {
      window.__lenis.scrollTo(hash, { offset, duration: 1.25 })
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
