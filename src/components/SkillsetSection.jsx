import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { expertiseAreas, skillStackGroups, skillsetData } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

const SKILL_KEYS = Object.keys(skillsetData)

export default function SkillsetSection() {
  const [activeSkill, setActiveSkill] = useState(SKILL_KEYS[0])
  const sectionRef = useRef(null)
  const glowRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const glow = glowRef.current
    const section = sectionRef.current
    if (!glow || !section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const updateGlow = () => {
        const top = -section.getBoundingClientRect().top
        glow.style.setProperty('--glow-y', `${Math.max(694, 806 + 0.08 * top)}px`)
      }
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: updateGlow,
        onRefresh: updateGlow,
      })
      updateGlow()

      if (cardsRef.current) {
        gsap.from(cardsRef.current.querySelectorAll('.stack-card'), {
          opacity: 0,
          y: 28,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
            once: true,
          },
        })
      }
    }, section)

    return () => ctx.revert()
  }, [])

  const handlePointerMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (min-width: 1200px)').matches) return
    const btn = e.currentTarget
    const r = btn.getBoundingClientRect()
    btn.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`)
    btn.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 6}deg`)
  }

  const handlePointerLeave = (e) => {
    const btn = e.currentTarget
    btn.style.removeProperty('--rx')
    btn.style.removeProperty('--ry')
  }

  const words = (skillsetData[activeSkill] || '').split(/(?<= )/)

  return (
    <section ref={sectionRef} id="skillset" className="skills">
      <div ref={glowRef} className="skills__glow" aria-hidden="true" style={{ '--glow-y': '694px' }}>
        <div className="skills__blob" />
      </div>

      <div className="label-bar">
        <span data-scramble="">© Expertise · තාක්ෂණික නිපුණතා</span>
        <span data-scramble="">[Key*skills &amp; Interests®]</span>
        <span data-scramble="">Skillset</span>
      </div>

      <div className="skills__body">
        <h2 className="skills__title" data-blur-group="">
          <span className="blur-word">Skill</span>{' '}
          <span className="blur-word">{'{set}'}</span>
          <span className="skills__count">({SKILL_KEYS.length})</span>
        </h2>
        <p className="skills__sub reveal-up">&amp; engineering stack</p>

        <div className="skills__chips">
          <ul className="skills__row">
            {SKILL_KEYS.slice(0, 2).map((key) => (
              <li key={key} className="reveal-up">
                <button
                  className={`skills__pill ${activeSkill === key ? 'is-on' : ''}`}
                  type="button"
                  aria-controls="skills-desc"
                  aria-pressed={activeSkill === key}
                  onPointerEnter={() => setActiveSkill(key)}
                  onFocus={() => setActiveSkill(key)}
                  onClick={() => setActiveSkill(key)}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                >
                  {key}
                </button>
              </li>
            ))}
          </ul>

          <ul className="skills__row">
            {SKILL_KEYS.slice(2).map((key) => (
              <li key={key} className="reveal-up">
                <button
                  className={`skills__pill ${activeSkill === key ? 'is-on' : ''}`}
                  type="button"
                  aria-controls="skills-desc"
                  aria-pressed={activeSkill === key}
                  onPointerEnter={() => setActiveSkill(key)}
                  onFocus={() => setActiveSkill(key)}
                  onClick={() => setActiveSkill(key)}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                >
                  {key}
                </button>
              </li>
            ))}
          </ul>

          <p key={activeSkill} className="skills__desc" id="skills-desc" aria-live="polite">
            {words.map((word, idx) => (
              <span key={idx} style={{ '--i': idx }}>
                {word}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Areas of Expertise Cards */}
      <div className="expertise-band">
        <div className="expertise-band__head reveal-up">
          <span className="expertise-band__eyebrow">[ Areas of Expertise ]</span>
          <h3 className="expertise-band__title">Core Engineering Pillars</h3>
        </div>

        <div className="expertise-grid">
          {expertiseAreas.map((area) => (
            <article key={area.code} className="expertise-card reveal-up">
              <span className="expertise-card__num">{area.code}</span>
              <h4 className="expertise-card__title">{area.title}</h4>
              <p className="expertise-card__desc">{area.description}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Categorized Devicon Tech Stack Matrix */}
      <div className="stack-band">
        <div className="expertise-band__head reveal-up">
          <span className="expertise-band__eyebrow">[ Technical Matrix ]</span>
          <h3 className="expertise-band__title">Languages, Frameworks &amp; Tools</h3>
        </div>

        <div ref={cardsRef} className="stack-grid">
          {skillStackGroups.map((group) => (
            <div key={group.group} className="stack-card">
              <h4 className="stack-card__title">{group.group}</h4>
              <div className="stack-card__tags">
                {group.items.map((tech) => (
                  <span key={tech.name} className="stack-tag">
                    <i className={tech.icon} aria-hidden="true" />
                    <span>{tech.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
