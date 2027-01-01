import { useEffect, useMemo, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ArrowUpRight from './ArrowUpRight'
import { certificationsData, profile } from '../data/portfolio'

const CERT_FILTERS = ['All', 'Networking & Security', 'Hardware & IoT', 'Software & Web', 'Professional']

export default function CertificationsSection() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredCerts = useMemo(() => {
    if (activeFilter === 'All') return certificationsData.items
    return certificationsData.items.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      window.__lenis?.resize()
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(id)
  }, [activeFilter])

  return (
    <section id="certifications" className="certs">
      <div className="label-bar">
        <span data-scramble="">© Verified Credentials · සහතික පත්‍ර</span>
        <span data-scramble="">[Certs_{certificationsData.totalCount}®]</span>
        <span data-scramble="">Certifications</span>
      </div>

      <div className="certs__head">
        <div>
          <h2 className="certs__title" data-blur-group="">
            <span className="blur-word">Certifications</span>
            <span className="certs__count">({certificationsData.totalCount})</span>
          </h2>
          <p className="certs__sub reveal-up">{certificationsData.summary}</p>
        </div>

        <div className="certs__filters reveal-up" role="tablist" aria-label="Filter certifications">
          {CERT_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat}
              className={`certs__filter ${activeFilter === cat ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="certs__grid">
        {filteredCerts.map((cert, idx) => (
          <article
            key={cert.code}
            className="certs__card"
            style={{ '--card-delay': `${Math.min(idx, 9) * 35}ms` }}
          >
            <div className="certs__card-top">
              <span className="certs__code">{cert.code}</span>
              <span className="certs__cat">{cert.category}</span>
            </div>
            <h3 className="certs__name">{cert.title}</h3>
            <p className="certs__focus">{cert.focus}</p>
            <div className="certs__foot">
              <span className="certs__issuer">{cert.issuer}</span>
              <span className="certs__verified" aria-hidden="true">
                Verified ✓
              </span>
            </div>
          </article>
        ))}

        <a
          className={`certs__card certs__card--cta ${activeFilter === 'All' ? 'certs__card--span2' : ''}`}
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="certs__card-top">
            <span className="certs__code">LINKEDIN</span>
            <span className="certs__cat">32+ Total</span>
          </div>
          <h3 className="certs__name">Want to See More?</h3>
          <p className="certs__focus">
            Explore my complete certification portfolio and verified badges on LinkedIn.
          </p>
          <div className="certs__foot">
            <span className="certs__issuer">linkedin.com/in/bahasuru-nayanakantha</span>
            <span className="certs__verified">
              Visit LinkedIn
              <ArrowUpRight size={13} />
            </span>
          </div>
        </a>
      </div>
    </section>
  )
}
