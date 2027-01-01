import { useEffect, useRef, useState } from 'react'
import LiquidChrome from './LiquidChrome'
import ArrowUpRight from './ArrowUpRight'
import { profile } from '../data/portfolio'

export default function HeroSection({ onNavigate }) {
  const artRef = useRef(null)
  const tiltRafRef = useRef(0)
  const [roleIdx, setRoleIdx] = useState(0)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 809.98 : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 809.98px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % profile.roles.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => () => cancelAnimationFrame(tiltRafRef.current), [])

  const handlePointerMove = (e) => {
    if (isMobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = artRef.current
    if (!el) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    cancelAnimationFrame(tiltRafRef.current)
    tiltRafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--tilt-x', `${(-ny * 10).toFixed(2)}deg`)
      el.style.setProperty('--tilt-y', `${(nx * 12).toFixed(2)}deg`)
      el.style.setProperty('--shift-x', `${(nx * 14).toFixed(1)}px`)
      el.style.setProperty('--shift-y', `${(ny * 14).toFixed(1)}px`)
    })
  }

  const handlePointerLeave = () => {
    cancelAnimationFrame(tiltRafRef.current)
    const el = artRef.current
    if (!el) return
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
    el.style.setProperty('--shift-x', '0px')
    el.style.setProperty('--shift-y', '0px')
  }

  return (
    <section
      id="hero"
      className="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__chrome">
          <LiquidChrome
            color="#3b82f6"
            speed={0.2}
            amplitude={0.3}
            detail={isMobile ? 2 : 3}
            thickness={1}
            interactive={!isMobile}
            frequencyX={3}
            frequencyY={3}
            depth={1}
            roughness={0.3}
            exposure={1}
            rippleStrength={1}
            rippleSize={1}
            tilt={1}
            intro
            lightMode={false}
            maxDevicePixelRatio={isMobile ? 1.25 : 1.5}
          />
        </div>
        <div className="hero__chrome-veil" />
        <div className="hero__noise" />
      </div>

      <div className="hero__scene" aria-hidden="true">
        <div ref={artRef} className="hero__sculpture-wrap">
          <picture>
            <source srcSet="/assets/logo-landing.webp" type="image/webp" />
            <img
              className="hero__sculpture"
              src="/assets/logo-landing.png"
              alt="Bahasuru Nayanakantha blue chrome architectural BN emblem"
              fetchPriority="high"
            />
          </picture>
        </div>
      </div>

      <picture className="hero__still-picture">
        <source srcSet="/assets/logo-landing.webp" type="image/webp" />
        <img
          className="hero__still"
          src="/assets/logo-landing.png"
          fetchPriority="high"
          alt="Bahasuru Nayanakantha hero artwork, blue architectural BN emblem"
        />
      </picture>

      <div className="hero__content">
        <div className="hero__left hero__in">
          <div className="hero__eyebrow-row">
            <span className="hero__year">{profile.yearTag}</span>
            <div className="hero__role-pill" aria-live="polite">
              <span className="hero__role-prefix">I am a</span>
              <span key={roleIdx} className="hero__role-value">
                {profile.roles[roleIdx]}
              </span>
            </div>
          </div>

          <div className="hero__badges" aria-label="Verified highlights">
            {profile.heroBadges.map((badge) => (
              <span key={badge} className="hero__badge">
                {badge}
              </span>
            ))}
          </div>

          <div className="hero__quick-actions">
            <a
              className="hero__cv-btn"
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
              <ArrowUpRight size={13} />
            </a>
            <a
              className="hero__hire-btn"
              href="#footer"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('#footer')
                }
              }}
            >
              Hire / Contact
            </a>
            <div className="hero__socials">
              <a
                className="hero__soc"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.13-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
              <a
                className="hero__soc"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                  <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
                </svg>
              </a>
              <a
                className="hero__soc"
                href={profile.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="hero__right hero__in">
          <h1 className="hero__intro">
            <strong>{profile.name}</strong>{' '}
            <span>{profile.heroIntro}</span>
          </h1>
          <p className="hero__quote">{profile.alanKayQuote}</p>
        </div>
      </div>

    </section>
  )
}
