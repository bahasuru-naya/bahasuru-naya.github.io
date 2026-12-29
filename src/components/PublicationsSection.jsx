import { publicationsData } from '../data/portfolio'

export default function PublicationsSection() {
  return (
    <section id="publications" className="publications">
      <div className="label-bar">
        <span data-scramble="">© Research Output · පර්යේෂණ ප්‍රකාශන</span>
        <span data-scramble="">[Publications®]</span>
        <span data-scramble="">Peer-Reviewed Work</span>
      </div>

      <div className="publications__head">
        <div>
          <span className="publications__kicker reveal-up">Selected Research</span>
          <h2 className="publications__title" data-blur-group="">
            <span className="blur-word">Research</span>{' '}
            <span className="blur-word">Publications</span>
          </h2>
        </div>
        <p className="publications__count reveal-up">
          <strong>{publicationsData.items.length}</strong>
          <span>Records<br />indexed</span>
        </p>
      </div>

      <ol className="publications__list">
        {publicationsData.items.map((publication, index) => (
          <li key={publication.doi} className="publication reveal-up">
            <div className="publication__year" aria-label={`Published ${publication.year}`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{publication.year}</strong>
            </div>

            <article className="publication__body">
              <div className="publication__meta">
                <span>{publication.venueType}</span>
                <span>{publication.venue}</span>
              </div>
              <h3 className="publication__title">{publication.title}</h3>
              <p className="publication__authors">{publication.authors}</p>
              <div className="publication__foot">
                <span className="publication__doi">DOI&nbsp; {publication.doi}</span>
                <a
                  className="publication__link"
                  href={publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read publication: ${publication.title}`}
                >
                  Read publication
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M5 13 13 5M7 5h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
