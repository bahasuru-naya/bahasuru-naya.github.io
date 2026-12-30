import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { allProjects, featuredIds } from '../data/projects'

const LightPillar = lazy(() => import('./LightPillar'))

gsap.registerPlugin(ScrollTrigger)

export default function WorkCarouselSection({ onSelectProject }) {
  const carouselRef = useRef(null)
  const spaceRef = useRef(null)
  const fitRef = useRef(null)
  const [pillarQuality, setPillarQuality] = useState('high')

  useEffect(() => {
    const syncQuality = () => setPillarQuality(window.innerWidth <= 809 ? 'medium' : 'high')
    syncQuality()
    window.addEventListener('resize', syncQuality)
    return () => window.removeEventListener('resize', syncQuality)
  }, [])

  const featuredProjects = featuredIds
    .map((id) => allProjects.find((p) => p.id === id))
    .filter(Boolean)

  useEffect(() => {
    const carousel = carouselRef.current
    const space = spaceRef.current
    const fit = fitRef.current
    if (!carousel || !space || !fit) return

    const count = featuredProjects.length
    const isMobile = () => window.innerWidth < 810
    const totalAngle = 45 * (count - 1)
    const totalY = 122 * (count - 1)

    const updateFit = () => {
      const mobile = isMobile()
      const scale = mobile
        ? Math.min(0.66, Math.max(0.48, (window.innerWidth - 20) / 620))
        : Math.min(1, window.innerWidth / 900, window.innerHeight / 828)
      fit.style.setProperty('--fit', scale.toFixed(3))
      fit.style.top = mobile ? `${Math.max(12, (window.innerHeight - 756 * scale) / 2)}px` : '0px'
    }

    const updatePose = (progress) => {
      const p = Math.min(1, Math.max(0, progress))
      const rotY = 90 - totalAngle * p
      const transY = (isMobile() ? 220 : 275) - totalY * p
      space.style.transform = `perspective(1200px) translate3d(0, ${transY.toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg)`
    }

    updateFit()
    updatePose(0)
    window.addEventListener('resize', updateFit)

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: carousel,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => updatePose(self.progress),
        onRefresh: (self) => updatePose(self.progress),
      })
    }, carousel)

    return () => {
      ctx.revert()
      window.removeEventListener('resize', updateFit)
    }
  }, [featuredProjects.length])

  return (
    <section id="work" className="work">
      <div className="label-bar">
        <span data-scramble="">© Featured Projects · සුවිශේෂී ව්‍යාපෘති</span>
        <span data-scramble="">[FEATURED®]</span>
        <span data-scramble="">Case Studies</span>
      </div>

      <div className="work__title">
        <h2 className="work__big" data-blur-group="">
          <span className="blur-word">FEATURED</span>
        </h2>
        <p className="work__years">© 21 - 26</p>
        <span className="work__big work__copy" data-blur-group="" aria-hidden="true">
          <span className="blur-word">©</span>
        </span>
      </div>

      <div ref={carouselRef} className="carousel" data-n={featuredProjects.length} style={{ '--scroll': '560px' }}>
        <div className="carousel__sticky">
          <Suspense fallback={null}>
            <LightPillar
              topColor="#1677ff"
              bottomColor="#007cf0"
              intensity={1}
              glowAmount={0.0025}
              bloom={0.5}
              pillarWidth={1.5}
              pillarHeight={0.1}
              pillarRotation={180}
              rotationSpeed={0.3}
              interactive={false}
              clickPulse
              intro
              quality={pillarQuality}
              mixBlendMode="screen"
              twist={0.4}
              detail={4}
              flow={2}
              noiseIntensity={0.85}
              fade={0}
              lightMode={false}
            />
          </Suspense>

          <div ref={fitRef} className="carousel__fit">
            <div ref={spaceRef} className="carousel__space">
              {featuredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="carousel__row"
                  style={{
                    top: `${(idx * 151.5).toFixed(1)}px`,
                    transform: `rotateY(${idx * 45}deg)`,
                  }}
                >
                  <button
                    type="button"
                    className="card"
                    onClick={() => onSelectProject(project)}
                    aria-label={`${project.title} — ${project.description}`}
                  >
                    <div className="card__media">
                      <img src={project.image} alt={project.title} loading="lazy" />
                    </div>
                    <div className="card__info" aria-hidden="true">
                      <span className="card__glow card__glow--1" />
                      <span className="card__glow card__glow--2" />
                      <div className="card__text">
                        <p className="card__kicker">{project.type}</p>
                        <p className="card__desc">{project.title}</p>
                        <ul className="card__tags">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <li key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <span className="card__title">{project.title}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
