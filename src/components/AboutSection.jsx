import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, qualificationTabs, statsData } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

const QUAL_KEYS = Object.keys(qualificationTabs)

export default function AboutSection({ onNavigate }) {
  const sectionRef = useRef(null)
  const headRef = useRef(null)
  const copyRef = useRef(null)
  const photoRef = useRef(null)
  const quoteRef = useRef(null)
  const wordRefs = useRef([])
  const statsWrapRef = useRef(null)
  const counterRefs = useRef([])

  const [activeQual, setActiveQual] = useState('experience')

  const words = useMemo(() => profile.quote.split(' '), [])

  const [LanyardComponent, setLanyardComponent] = useState(null)
  const [lanyardReady, setLanyardReady] = useState(false)

  useEffect(() => {
    const photo = photoRef.current
    if (!photo) return undefined

    let cancelled = false
    // Prefetch Lanyard/Three chunk silently as user approaches About
    const prefetchObserver = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        prefetchObserver.disconnect()
        import('./Lanyard').then(({ default: Lanyard }) => {
          if (!cancelled) setLanyardComponent(() => Lanyard)
        })
      },
      { rootMargin: '420px 0px' },
    )
    prefetchObserver.observe(photo)

    // Only mount & trigger the drop physics once the ID card container itself is scrolled into view
    const mountObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.3)) {
          setLanyardReady(true)
          mountObserver.disconnect()
        }
      },
      { threshold: [0.3, 0.5], rootMargin: '-48px 0px -48px 0px' },
    )
    mountObserver.observe(photo)

    return () => {
      cancelled = true
      prefetchObserver.disconnect()
      mountObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.opacity = '1'
      })
      statsData.forEach((s, idx) => {
        if (counterRefs.current[idx]) {
          counterRefs.current[idx].textContent = `${s.target}${s.suffix}`
        }
      })
      return
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: quoteRef.current,
        start: 'top 80%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          const count = Math.round(self.progress * words.length)
          wordRefs.current.forEach((el, idx) => {
            if (el) el.style.opacity = idx < count ? '1' : '0.2'
          })
        },
      })

      if (statsWrapRef.current) {
        ScrollTrigger.create({
          trigger: statsWrapRef.current,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            statsData.forEach((item, idx) => {
              const el = counterRefs.current[idx]
              if (!el) return
              const proxy = { val: 0 }
              gsap.to(proxy, {
                val: item.target,
                duration: 1.25,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = `${Math.ceil(proxy.val)}${item.suffix}`
                },
              })
            })
          },
        })
      }

      const mm = gsap.matchMedia()

      mm.add('(min-width: 1200px)', () => {
        const updateDesktopParallax = () => {
          const section = sectionRef.current
          const head = headRef.current
          const copy = copyRef.current
          const photo = photoRef.current
          if (!section || !head || !copy || !photo) return

          const top = -section.getBoundingClientRect().top
          const textY = Math.max(-28, Math.min(24, -18 - 0.015 * top))
          const photoY = Math.max(-12, Math.min(42, 16 + 0.06 * top))

          head.style.transform = `translate3d(0, ${textY.toFixed(2)}px, 0)`
          copy.style.transform = `translate3d(0, ${textY.toFixed(2)}px, 0)`
          photo.style.transform = `translate3d(0, ${photoY.toFixed(2)}px, 0)`
        }

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: updateDesktopParallax,
          onRefresh: updateDesktopParallax,
        })

        updateDesktopParallax()

        return () => {
          ;[headRef.current, copyRef.current, photoRef.current].forEach((el) => {
            if (el) el.style.transform = ''
          })
        }
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [words.length])

  const activeTabData = qualificationTabs[activeQual]

  return (
    <section ref={sectionRef} id="about" className="about-wrap">
      <div className="about">
        <div ref={headRef} className="about__head">
          <p className="about__label reveal-up">[ About ]</p>
          <h2 className="about__title reveal-up">
            <span className="about__a">{profile.aboutTitleLead}</span>{' '}
            <span className="about__em">{profile.aboutTitleEm}</span> {profile.aboutTitleRest}
          </h2>
        </div>

        <div className="about__body">
          <div ref={photoRef} className="about__photo" aria-hidden="true">
            {lanyardReady && LanyardComponent ? (
              <LanyardComponent
                frontImage="/assets/myid1.png"
                backImage="/assets/myid2.png"
                imageFit="cover"
                cardColor="#101624"
                orientation="portrait"
                finish="glossy"
                cornerRadius={0.3}
                size={0.68}
                anchor="center"
                strapLength={0.5}
                strapColor="#101624"
                strapWidth={0.65}
                metal="silver"
                gravity={1}
                damping={0.58}
                elasticity={0.45}
                breeze={0.24}
                interactive
                intro
              />
            ) : (
              <div className="about__photo-placeholder" />
            )}
            <span className="about__photo-hint">3D Physics Pass · Drag or Click to Flip</span>
          </div>

          <div ref={copyRef} className="about__copy">
            <blockquote ref={quoteRef} className="about__quote">
              <span className="about__mark" aria-hidden="true">
                <svg viewBox="0 0 32 30" width="34" height="32">
                  <path
                    d="M 14.012 6.279 C 9.706 7.475 7.553 10.565 7.553 15.548 L 7.553 16.545 L 12.323 16.545 L 12.323 30 L 0 30 L 0 15.548 C 0 11.894 0.994 8.671 2.981 5.88 C 4.969 3.023 7.884 1.063 11.727 0 L 14.012 6.279 Z M 17.988 30 L 17.988 15.548 C 17.988 11.894 18.981 8.671 20.969 5.88 C 22.957 3.023 25.872 1.063 29.714 0 L 32 6.279 C 27.694 7.475 25.54 10.565 25.54 15.548 L 25.54 16.545 L 30.311 16.545 L 30.311 30 Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <p>
                {words.map((word, idx) => (
                  <span
                    key={idx}
                    ref={(el) => {
                      wordRefs.current[idx] = el
                    }}
                    className="about__w"
                  >
                    {word}{' '}
                  </span>
                ))}
              </p>
            </blockquote>

            <div className="about__pillars reveal-up">
              {profile.focusPillars.map((pillar) => (
                <span key={pillar} className="about__pillar">
                  {pillar}
                </span>
              ))}
            </div>

            <hr className="about__rule" />

            <div className="about__cols">
              {profile.bioCols.map((para, idx) => (
                <p key={idx} className="reveal-up">
                  {para}
                </p>
              ))}
            </div>

            <div className="about__actions reveal-up">
              <a
                className="about__pill-link"
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </a>
              <a
                className="about__pill-link about__pill-link--ghost"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="about__pill-link about__pill-link--ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Stats + Interactive Qualifications Tabs */}
      <div className="about-qual">
        <div ref={statsWrapRef} className="about-stats reveal-up">
          {statsData.map((stat, idx) => (
            <div key={stat.label} className="about-stat">
              <span
                ref={(el) => {
                  counterRefs.current[idx] = el
                }}
                className="about-stat__num"
              >
                0{stat.suffix}
              </span>
              <span className="about-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="qual-box reveal-up">
          <div className="recruiter-strip">
            <div className="recruiter-strip__meta">
              <span className="recruiter-strip__status">
                <span className="hero__status-dot" aria-hidden="true" />
                {profile.availabilityStatus}
              </span>
              <span className="recruiter-strip__loc">{profile.workModes}</span>
            </div>
            <div className="recruiter-strip__roles" aria-label="Target roles">
              {profile.targetRoles.map((role) => (
                <span key={role} className="recruiter-strip__role">
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="qual-box__tabs" role="tablist" aria-label="Qualifications">
            {QUAL_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeQual === key}
                className={`qual-box__tab ${activeQual === key ? 'is-active' : ''}`}
                onClick={() => setActiveQual(key)}
              >
                {qualificationTabs[key].label}
              </button>
            ))}
          </div>

          <div key={activeQual} className="qual-box__panel" role="tabpanel">
            <h3 className="qual-box__title">{activeTabData.title}</h3>
            <p className="qual-box__body">{activeTabData.body}</p>
            <ul className="qual-box__list">
              {activeTabData.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button
              type="button"
              className="qual-box__more"
              onClick={() =>
                onNavigate?.(
                  activeQual === 'certifications' ? '#certifications' : '#experience',
                )
              }
            >
              Explore Full {activeTabData.label} ↓
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
