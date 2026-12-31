import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { quickFacts } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

export default function QuickFactsSection() {
  const faqImgRef = useRef(null)
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!faqImgRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        faqImgRef.current,
        { y: -14 },
        {
          y: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: faqImgRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, faqImgRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="quickfacts" className="quickfacts">
      <div className="label-bar">
        <span data-scramble="">© Quick Facts · කෙටි තොරතුරු</span>
        <span data-scramble="">[Q&amp;A_FAQ©]</span>
        <span data-scramble="">Research &amp; Collaboration</span>
      </div>

      <div className="faq-band">
        <div className="faq-band__head">
          <span className="expertise-band__eyebrow reveal-up">[ Frequently Asked ]</span>
          <h2 className="tm__title" data-blur-group="">
            <span className="blur-word">Quick</span>{' '}
            <span className="blur-word">Facts</span>
          </h2>
        </div>

        <div className="faq-grid">
          <div className="faq-visual reveal-up">
            <img
              ref={faqImgRef}
              src="/image/quick_facts.jpg"
              alt="Blue holographic network and knowledge cube"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="faq-list reveal-up">
            {quickFacts.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-item__btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div className="faq-item__panel-wrap" aria-hidden={!isOpen}>
                    <div className="faq-item__panel">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
