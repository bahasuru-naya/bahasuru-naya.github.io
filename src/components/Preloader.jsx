import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BnLogo from './BnLogo'
import { warmAllPortfolioAssets } from '../utils/preloadAssets'

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const assetsReady = warmAllPortfolioAssets()

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setDone(true)
      onComplete?.()
      return
    }

    document.documentElement.classList.add('is-preloading')
    window.__lenis?.stop()

    let rafId = 0
    let pageReady = false
    let assetsDone = false
    let windowLoaded = document.readyState === 'complete'
    const start = performance.now()
    const minDuration = 520

    const tryMarkReady = () => {
      if (windowLoaded && assetsDone) pageReady = true
    }

    assetsReady.then(() => {
      assetsDone = true
      tryMarkReady()
    })

    if (!windowLoaded) {
      window.addEventListener(
        'load',
        () => {
          windowLoaded = true
          tryMarkReady()
        },
        { once: true },
      )
    }
    document.fonts?.ready.catch(() => {})

    // Fallback ceiling so slow external CDNs never stall preloader
    const safetyTimer = window.setTimeout(() => {
      pageReady = true
    }, 1500)

    const tick = (now) => {
      const elapsed = now - start
      const timeProgress = Math.min(1, elapsed / minDuration)
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - timeProgress, 3)

      let target = Math.floor(eased * 94)
      if (pageReady && timeProgress >= 1) {
        target = 100
      } else if (pageReady) {
        target = Math.min(99, Math.floor(eased * 99))
      }

      setProgress((prev) => (target > prev ? target : prev))

      if (target >= 100) {
        window.setTimeout(() => {
          setExiting(true)
          window.setTimeout(() => {
            document.documentElement.classList.remove('is-preloading')
            window.__lenis?.start()
            ScrollTrigger.refresh()
            window.__syncReveals?.()
            setDone(true)
            onComplete?.()
          }, 480)
        }, 80)
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(safetyTimer)
      document.documentElement.classList.remove('is-preloading')
      window.__lenis?.start()
    }
  }, [onComplete])

  if (done) return null

  const statusText =
    progress < 35
      ? 'INITIALIZING SYSTEMS'
      : progress < 80
        ? 'LOADING ENGINEERING MODULES'
        : progress < 100
          ? 'CALIBRATING SHADERS'
          : 'READY'

  return (
    <div
      className={`preloader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${progress}%`}
      style={{ '--p': `${progress}%` }}
    >
      <div className="preloader__glow" aria-hidden="true" />

      <div className="preloader__center">
        <div className="preloader__emblem">
          <div className="preloader__ring" aria-hidden="true" />
          <div className="preloader__logo-base" aria-hidden="true">
            <BnLogo width={92} height={92} />
          </div>
          <div className="preloader__logo-fill" aria-hidden="true">
            <BnLogo width={92} height={92} />
          </div>
        </div>

        <div className="preloader__counter">
          <span className="preloader__num">{String(progress).padStart(2, '0')}</span>
          <span className="preloader__pct">%</span>
        </div>

        <div className="preloader__bar" aria-hidden="true">
          <span
            className="preloader__bar-fill"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <p className="preloader__status">{statusText}</p>
      </div>
    </div>
  )
}
