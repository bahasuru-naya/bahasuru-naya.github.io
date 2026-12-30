import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { allProjects } from '../data/projects'
import { reelNodes } from '../data/portfolio'
import GridMotion from './GridMotion'

const TechText = lazy(() => import('./TechText'))

gsap.registerPlugin(ScrollTrigger)

const clamp01 = (v, min, max) => Math.min(1, Math.max(0, (v - min) / (max - min)))
const smoothstep = (t) => t * t * (3 - 2 * t)

export default function ReelsSection({ onSelectProject, onNavigate }) {
  const sectionRef = useRef(null)
  const wrapRef = useRef(null)
  const itemRefs = useRef([])
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const featureRef = useRef(null)
  const techWrapRef = useRef(null)
  const [techActive, setTechActive] = useState(false)

  const featuredProject = allProjects[0]

  useEffect(() => {
    const section = sectionRef.current
    const wrap = wrapRef.current
    if (!section || !wrap) return

    const updateScale = () => {
      const mobile = window.innerWidth <= 809.98
      const scale = mobile
        ? Math.min(1, Math.max(0.44, window.innerWidth / 860))
        : Math.min(1, window.innerWidth / 1300)
      wrap.style.setProperty('--reel-scale', scale.toFixed(3))
    }
    updateScale()
    window.addEventListener('resize', updateScale)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTechActive(true)
      return () => window.removeEventListener('resize', updateScale)
    }

    const renderScroll = (rawOffset) => {
      const e = Math.max(0, rawOffset)

      reelNodes.forEach((node, idx) => {
        const el = itemRefs.current[idx]
        if (!el) return
        const z = Math.min(1040, Math.max(0, e - 40) * node.k * 1.32)
        const fadeOut = z < 680 ? 1 : Math.max(0, 1 - (z - 680) / 320)
        el.style.transform = `translate3d(0, 0, ${z.toFixed(1)}px)`
        el.style.opacity = fadeOut.toFixed(3)
        el.style.visibility = z >= 1010 ? 'hidden' : 'visible'
      })

      if (line1Ref.current) {
        line1Ref.current.style.opacity = String(1 - clamp01(e, 30, 175))
      }
      if (line2Ref.current) {
        line2Ref.current.style.opacity = String(1 - clamp01(e, 120, 270))
      }

      const splitX = Math.min(window.innerWidth / 1512, 1) * 1000 * clamp01(e, 280, 1120)
      if (leftRef.current) leftRef.current.style.transform = `translate3d(${-splitX}px, 0, 0)`
      if (rightRef.current) rightRef.current.style.transform = `translate3d(${splitX}px, 0, 0)`

      const featIn = clamp01(e, 320, 1240)
      const transitionT = smoothstep(clamp01(e, 1480, 1980))

      if (featureRef.current) {
        const featOpacity = (featIn > 0.01 ? 1 : 0) * (1 - transitionT)
        const featScale = featIn * (1 + transitionT * 0.08)
        const featY = 85 * (1 - featIn) - 36 * transitionT
        const rotZ = -43 * (1 - featIn)
        const rotY = -21 * (1 - featIn)
        featureRef.current.style.opacity = featOpacity.toFixed(3)
        featureRef.current.style.pointerEvents = featOpacity > 0.2 ? 'auto' : 'none'
        featureRef.current.style.transform = `translate3d(0, ${featY.toFixed(1)}px, 0) scale(${featScale.toFixed(4)}) rotate(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`
      }

      if (techWrapRef.current) {
        const techOpacity = smoothstep(clamp01(e, 1580, 2040))
        const techScale = 0.94 + 0.06 * techOpacity
        const techY = 32 * (1 - techOpacity)
        techWrapRef.current.style.opacity = techOpacity.toFixed(3)
        techWrapRef.current.style.pointerEvents = techOpacity > 0.35 ? 'auto' : 'none'
        techWrapRef.current.style.transform = `translate3d(0, ${techY.toFixed(1)}px, 0) scale(${techScale.toFixed(4)})`
        if (techOpacity > 0.12) setTechActive(true)
      }
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const offset = window.innerWidth <= 809.98 ? self.progress * 2188 : self.scroll() - self.start
          renderScroll(offset)
        },
        onRefresh: (self) => {
          const offset = window.innerWidth <= 809.98 ? self.progress * 2188 : self.scroll() - self.start
          renderScroll(offset)
        },
      })
    }, section)

    renderScroll(0)

    return () => {
      ctx.revert()
      window.removeEventListener('resize', updateScale)
    }
  }, [])

  return (
    <section ref={sectionRef} className="reels" aria-label="Selected engineering showcase">
      <div className="reels__sticky">
        <div ref={wrapRef} className="reels__wrap">
          {reelNodes.map((node, idx) => {
            const proj = allProjects.find((p) => p.id === node.projectId)
            if (!proj) return null
            return (
              <button
                key={proj.id}
                ref={(el) => {
                  itemRefs.current[idx] = el
                }}
                type="button"
                className="reels__item"
                style={{
                  left: `${node.left}px`,
                  top: `${node.top}px`,
                  width: `${node.width}px`,
                  height: `${node.height}px`,
                  transform: 'translate3d(0, 0, 0)',
                }}
                onClick={() => onSelectProject(proj)}
                aria-label={`Inspect ${proj.title}`}
              >
                <img src={proj.image} alt={proj.title} loading="lazy" />
                <span className="reels__item-tag">{proj.title.split(' - ')[0].split(' – ')[0]}</span>
              </button>
            )
          })}
        </div>

        <p ref={line1Ref} className="reels__line reels__line--1" aria-hidden="true">
          Models learn.
        </p>
        <p ref={line2Ref} className="reels__line reels__line--2" aria-hidden="true">
          Systems scale.
        </p>
        <div className="reels__split" aria-hidden="true">
          <span ref={leftRef} className="reels__left">
            Products
          </span>
          <span ref={rightRef} className="reels__right">
            ship.
          </span>
        </div>
        <p className="visually-hidden">Models learn. Systems scale. Products ship.</p>

        <button
          ref={featureRef}
          type="button"
          className="reels__feature"
          onClick={() => (onNavigate ? onNavigate('#work') : onSelectProject(featuredProject))}
          aria-label="Explore featured engineering projects"
        >
          <GridMotion
            items={Array.from({ length: 8 }, (_, idx) => `/assets/${idx + 1}.jpeg`)}
            rows={4}
            aspectRatio={1.33}
            gap={16}
            radius={14}
            angle={-12}
            tilt={0}
            speed={24}
            direction="alternate"
            parallax={0.5}
            spotlight={0.6}
            dim={0.35}
            fade={0.5}
            grayscale={false}
          />
        </button>

        <div ref={techWrapRef} className="reels__techtext" style={{ opacity: 0, pointerEvents: 'none' }}>
          <div className="reels__techtext-stage">
            {techActive && (
              <Suspense fallback={null}>
                <TechText
                  text="BUILT TO SHIP"
                  fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                  fontWeight={700}
                  fontSize={140}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="metrics"
                  introDuration={1.6}
                  clickKick
                  guides
                  letterSpacing={-0.04}
                  color="#eef4ff"
                  accentColor="#3b82f6"
                  reach={200}
                  softness={0.7}
                  lineStyle="dashed"
                  strokeWidth={1.5}
                  speed={1}
                  bounce={0.4}
                  selection
                  labels
                  align="center"
                  draggable
                  sweep
                />
              </Suspense>
            )}
          </div>
          <p className="reels__techtext-sub">
            AI · Full-Stack Web · Embedded TinyML — hover, click, or drag any letter
          </p>
        </div>
      </div>
    </section>
  )
}
