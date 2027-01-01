import { journeyRows } from '../data/portfolio'

export default function ExperienceSection() {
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
    </section>
  )
}
