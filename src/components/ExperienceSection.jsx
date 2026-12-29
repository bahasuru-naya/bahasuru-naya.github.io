import { useEffect, useState } from 'react'
import { journeyRows, profile } from '../data/portfolio'

function getCountdownParts(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now())
  const s = 1000
  const m = s * 60
  const h = m * 60
  const d = h * 24
  return {
    reached: diff === 0,
    days: String(Math.floor(diff / d)).padStart(2, '0'),
    hours: String(Math.floor((diff % d) / h)).padStart(2, '0'),
    minutes: String(Math.floor((diff % h) / m)).padStart(2, '0'),
    seconds: String(Math.floor((diff % m) / s)).padStart(2, '0'),
  }
}

export default function ExperienceSection() {
  const [countdown, setCountdown] = useState(() => getCountdownParts(profile.graduationTarget))

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdownParts(profile.graduationTarget))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="experience" className="xp">
      <div className="label-bar">
        <span data-scramble="">© Engineering Journey · ගමන් මඟ</span>
        <span data-scramble="">[Xp-rience®]</span>
        <span data-scramble="">Education &amp; Journey</span>
      </div>

      <h2 className="xp__title" data-blur-group="">
        <span className="blur-word">Xp-rience®</span>
      </h2>

      <ol className="xp__list">
        {journeyRows.map((row, idx) => (
          <li key={idx} className="xp__row reveal-up">
            <span className="xp__role">{row.role}</span>
            <span className="xp__years">{row.years}</span>
            <span className="xp__org">{row.org}</span>
            <span className="xp__place">{row.place}</span>
          </li>
        ))}
      </ol>

      <div className="grad-countdown reveal-up" aria-label="Countdown to B.Sc. Graduation 2027">
        <div className="grad-countdown__meta">
          <span className="grad-countdown__eyebrow">
            {countdown.reached ? '[ Milestone · Graduating Class ]' : '[ Milestone · 2027 ]'}
          </span>
          <h3 className="grad-countdown__title">
            {countdown.reached ? 'B.Sc. Computer Engineering · 2027' : 'Countdown to B.Sc. Graduation'}
          </h3>
        </div>

        <div className="grad-countdown__grid">
          <div className="grad-countdown__cell">
            <span className="grad-countdown__num">{countdown.days}</span>
            <span className="grad-countdown__unit">Days</span>
          </div>
          <div className="grad-countdown__cell">
            <span className="grad-countdown__num">{countdown.hours}</span>
            <span className="grad-countdown__unit">Hours</span>
          </div>
          <div className="grad-countdown__cell">
            <span className="grad-countdown__num">{countdown.minutes}</span>
            <span className="grad-countdown__unit">Minutes</span>
          </div>
          <div className="grad-countdown__cell">
            <span className="grad-countdown__num">{countdown.seconds}</span>
            <span className="grad-countdown__unit">Seconds</span>
          </div>
        </div>
      </div>
    </section>
  )
}
