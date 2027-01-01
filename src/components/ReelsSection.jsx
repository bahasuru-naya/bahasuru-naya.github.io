import { memo, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { allProjects } from '../data/projects'
import { reelNodes } from '../data/portfolio'
import GridMotion from './GridMotion'
import TechText from './TechText'

gsap.registerPlugin(ScrollTrigger)

const clamp01 = (v, min, max) => Math.min(1, Math.max(0, (v - min) / (max - min)))
const smoothstep = (t) => t * t * (3 - 2 * t)
const SNOWFLAKE_ANGLES = [0, 60, 120, 180, 240, 300]
const GRID_MOTION_ITEMS = Array.from({ length: 8 }, (_, idx) => `/assets/${idx + 1}.jpeg`)
const TILE_CRYSTALS = [
  { x: 0, y: 0, scale: 1, rot: 0, opacity: 0.7 },
  { x: 240, y: 0, scale: 1, rot: 0, opacity: 0.7 },
  { x: 0, y: 208, scale: 1, rot: 0, opacity: 0.7 },
  { x: 240, y: 208, scale: 1, rot: 0, opacity: 0.7 },
  { x: 120, y: 104, scale: 0.92, rot: 30, opacity: 0.85 },
  { x: 120, y: 0, scale: 0.44, rot: 15, opacity: 0.48 },
  { x: 120, y: 208, scale: 0.44, rot: 15, opacity: 0.48 },
  { x: 0, y: 104, scale: 0.44, rot: 15, opacity: 0.48 },
  { x: 240, y: 104, scale: 0.44, rot: 15, opacity: 0.48 },
]

const SnowflakeBackground = memo(function SnowflakeBackground() {
  return (
    <svg
      className="reels__bg-svg"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <g id="tileSnowflake">
          <polygon
            points="0,-13 11.3,-6.5 11.3,6.5 0,13 -11.3,6.5 -11.3,-6.5"
            strokeOpacity="0.45"
          />
          {SNOWFLAKE_ANGLES.map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <line x1="0" y1="-6" x2="0" y2="-56" />
              <path d="M0 -21 L-8 -29 M0 -21 L8 -29" />
              <path d="M0 -34 L-14 -48 M0 -34 L14 -48" />
              <path d="M0 -46 L-7 -53 M0 -46 L7 -53" />
              <circle cx="0" cy="-58" r="1.4" fill="#9ee4ff" fillOpacity="0.6" stroke="none" />
            </g>
          ))}
        </g>

        <pattern
          id="reelsSnowTile"
          width="240"
          height="208"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(0.85)"
        >
          <g
            fill="none"
            stroke="#4d94ff"
            strokeOpacity="0.1"
            strokeWidth="0.7"
            strokeDasharray="3 6"
          >
            <line x1="0" y1="0" x2="240" y2="208" />
            <line x1="240" y1="0" x2="0" y2="208" />
            <line x1="0" y1="104" x2="240" y2="104" />
          </g>
          <g
            fill="none"
            stroke="#6ec6ff"
            strokeOpacity="0.34"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {TILE_CRYSTALS.map((c, idx) => (
              <use
                key={idx}
                href="#tileSnowflake"
                transform={`translate(${c.x} ${c.y}) rotate(${c.rot}) scale(${c.scale})`}
                opacity={c.opacity}
              />
            ))}
          </g>
        </pattern>

        <radialGradient id="reelsPortalGlow" cx="50%" cy="50%" r="62%">
          <stop offset="0%" stopColor="#00b4ff" stopOpacity="0.22" />
          <stop offset="34%" stopColor="#1677ff" stopOpacity="0.2" />
          <stop offset="72%" stopColor="#0b152b" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0b0f17" stopOpacity="0.88" />
        </radialGradient>

        <radialGradient id="reelsCenterReadability" cx="50%" cy="50%" r="36%">
          <stop offset="0%" stopColor="#0b0f17" stopOpacity="0.52" />
          <stop offset="65%" stopColor="#0b0f17" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0b0f17" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="900" fill="#0b0f17" />
      <rect width="1440" height="900" fill="url(#reelsSnowTile)" />
      <rect width="1440" height="900" fill="url(#reelsPortalGlow)" />
      <rect width="1440" height="900" fill="url(#reelsCenterReadability)" />
    </svg>
  )
})

const BuiltToShipStage = memo(function BuiltToShipStage({ techActive, techPlaying }) {
  return (
    <div className="reels__techtext-stage">
      <TechText
        text="BUILT TO SHIP"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        fontWeight={700}
        fontSize={140}
        reveal="letter"
        dashLength={4}
        dashGap={2}
        specks={15}
        intro={techActive ? 'metrics' : 'none'}
        introDuration={0.65}
        clickKick
        guides
        letterSpacing={-0.04}
        color="#eef4ff"
        accentColor="#3b82f6"
        reach={200}
        softness={0.7}
        lineStyle="dashed"
        strokeWidth={1.5}
        speed={1.85}
        bounce={0.4}
        selection
        labels
        align="center"
        draggable
        sweep
        paused={!techPlaying}
      />
    </div>
  )
})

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
  const techActiveRef = useRef(false)
  const techPlayingRef = useRef(false)
  const [techActive, setTechActive] = useState(false)
  const [techPlaying, setTechPlaying] = useState(false)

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
      techActiveRef.current = true
      techPlayingRef.current = true
      setTechActive(true)
      setTechPlaying(true)
      return () => window.removeEventListener('resize', updateScale)
    }

    let lastRenderedOffset = -1
    const renderScroll = (rawOffset) => {
      const e = Math.max(0, rawOffset)
      if (Math.abs(e - lastRenderedOffset) < 0.05) return
      lastRenderedOffset = e

      reelNodes.forEach((node, idx) => {
        const el = itemRefs.current[idx]
        if (!el) return
        const z = Math.min(1040, Math.max(0, e - 40) * node.k * 1.32)
        if (z >= 1010) {
          if (el.dataset.hidden !== '1') {
            el.dataset.hidden = '1'
            el.style.opacity = '0'
            el.style.pointerEvents = 'none'
          }
          return
        }
        if (el.dataset.hidden === '1') {
          el.dataset.hidden = '0'
          el.style.pointerEvents = ''
        }
        const fadeOut = z < 680 ? 1 : Math.max(0, 1 - (z - 680) / 320)
        el.style.transform = `translate3d(0, 0, ${z.toFixed(1)}px)`
        el.style.opacity = fadeOut.toFixed(3)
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

      const featIn = clamp01(e, 300, 1140)
      const transitionT = smoothstep(clamp01(e, 1300, 1700))

      if (featureRef.current) {
        const featOpacity = (featIn > 0.01 ? 1 : 0) * (1 - transitionT)
        if (featOpacity <= 0.005) {
          if (featureRef.current.dataset.hidden !== '1') {
            featureRef.current.dataset.hidden = '1'
            featureRef.current.style.opacity = '0'
            featureRef.current.style.pointerEvents = 'none'
            featureRef.current.classList.add('is-paused')
          }
        } else {
          if (featureRef.current.dataset.hidden === '1') {
            featureRef.current.dataset.hidden = '0'
            featureRef.current.classList.remove('is-paused')
          }
          const featScale = featIn * (1 + transitionT * 0.08)
          const featY = 85 * (1 - featIn) - 36 * transitionT
          const rotZ = -43 * (1 - featIn)
          const rotY = -21 * (1 - featIn)
          featureRef.current.style.opacity = featOpacity.toFixed(3)
          featureRef.current.style.pointerEvents = featOpacity > 0.2 ? 'auto' : 'none'
          featureRef.current.style.transform = `translate3d(0, ${featY.toFixed(1)}px, 0) scale(${featScale.toFixed(4)}) rotate(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`
        }
      }

      if (techWrapRef.current) {
        const techOpacity = smoothstep(clamp01(e, 1360, 1740))
        if (techOpacity <= 0.005) {
          if (techWrapRef.current.dataset.hidden !== '1') {
            techWrapRef.current.dataset.hidden = '1'
            techWrapRef.current.style.opacity = '0'
            techWrapRef.current.style.pointerEvents = 'none'
          }
          if (techPlayingRef.current) {
            techPlayingRef.current = false
            setTechPlaying(false)
          }
        } else {
          techWrapRef.current.dataset.hidden = '0'
          const techScale = 0.94 + 0.06 * techOpacity
          const techY = 24 * (1 - techOpacity)
          techWrapRef.current.style.opacity = techOpacity.toFixed(3)
          techWrapRef.current.style.pointerEvents = techOpacity > 0.35 ? 'auto' : 'none'
          techWrapRef.current.style.transform = `translate3d(0, ${techY.toFixed(1)}px, 0) scale(${techScale.toFixed(4)})`
          if (techOpacity > 0.05 && !techActiveRef.current) {
            techActiveRef.current = true
            setTechActive(true)
          }
          if (!techPlayingRef.current) {
            techPlayingRef.current = true
            setTechPlaying(true)
          }
        }
      }
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => renderScroll(self.progress * 2100),
        onRefresh: (self) => renderScroll(self.progress * 2100),
      })
    }, section)

    renderScroll(0)

    return () => {
      ctx.revert()
      window.removeEventListener('resize', updateScale)
    }
  }, [])

  return (
    <section ref={sectionRef} id="reels" className="reels" aria-label="Selected engineering showcase">
      <div className="reels__sticky">
        <SnowflakeBackground />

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
                <img src={proj.image} alt={proj.title} loading="eager" decoding="async" />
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
          className="reels__feature is-paused"
          onClick={() => (onNavigate ? onNavigate('#work') : onSelectProject(featuredProject))}
          aria-label="Explore featured engineering projects"
        >
          <GridMotion
            items={GRID_MOTION_ITEMS}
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
          <BuiltToShipStage techActive={techActive} techPlaying={techPlaying} />
          <p className="reels__techtext-sub">
            AI · Full-Stack Web · Embedded TinyML — hover, click, or drag any letter
          </p>
        </div>
      </div>
    </section>
  )
}
