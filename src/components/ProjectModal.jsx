import { useEffect, useRef } from 'react'
import ArrowUpRight from './ArrowUpRight'
import { allProjects } from '../data/projects'

export default function ProjectModal({ project, onClose, onSelectProject }) {
  const dialogRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) dialog.showModal()
      if (bodyRef.current) bodyRef.current.scrollTop = 0
      window.__lenis?.stop()
    } else if (dialog.open) {
      dialog.close()
      window.__lenis?.start()
    }
  }, [project])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => {
      window.__lenis?.start()
      onClose()
    }
    dialog.addEventListener('close', handleClose)
    return () => {
      dialog.removeEventListener('close', handleClose)
      window.__lenis?.start()
    }
  }, [onClose])

  if (!project) {
    return <dialog ref={dialogRef} className="opm" aria-label="Project details" />
  }

  const currentIdx = allProjects.findIndex((p) => p.id === project.id)
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length]

  return (
    <dialog
      ref={dialogRef}
      className="opm"
      aria-label={`${project.title} details`}
      onClick={(e) => {
        if (!e.target.closest('.opm__card')) onClose()
      }}
    >
      <div className="opm__card" tabIndex={-1}>
        <button
          type="button"
          className="opm__close"
          aria-label="Close project dialog"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="opm__text">
          <div ref={bodyRef} className="opm__body" data-lenis-prevent="">
            <div className="opm__meta-row">
              <span className="opm__tag">{project.badge || project.type}</span>
              <span className="opm__index">
                {String(currentIdx + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}
              </span>
            </div>

            <h3 className="opm__title">{project.title}</h3>

            <div className="opm__desc">
              <p>{project.overview}</p>

              {project.role?.length > 0 && (
                <div className="opm__section">
                  <h4>Role &amp; Engineering Contributions</h4>
                  <ul>
                    {project.role.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.features?.length > 0 && (
                <div className="opm__section">
                  <h4>Key Capabilities</h4>
                  <ul>
                    {project.features.map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="opm__section">
                <h4>Stack</h4>
                <div className="opm__techs">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="opm__tech">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="opm__actions">
            {project.github && (
              <a
                className="opm__cta"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  GitHub Repo
                  <ArrowUpRight size={14} />
                </span>
              </a>
            )}
            {project.demo && (
              <a
                className="opm__cta opm__cta--accent"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  Live Demo
                  <ArrowUpRight size={14} />
                </span>
              </a>
            )}
          </div>
        </div>

        <div className="opm__media">
          <div className="opm__track">
            <div className="opm__slide">
              <img src={project.image} alt={project.title} decoding="async" />
            </div>
          </div>

          <button
            className="opm__arrow opm__arrow--prev"
            type="button"
            aria-label={`Previous project: ${prevProject.title}`}
            onClick={() => onSelectProject(prevProject)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M15 5l-7 7 7 7"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            className="opm__arrow opm__arrow--next"
            type="button"
            aria-label={`Next project: ${nextProject.title}`}
            onClick={() => onSelectProject(nextProject)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M9 5l7 7-7 7"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="opm__caption">
            <span>{project.description}</span>
          </div>
        </div>
      </div>
    </dialog>
  )
}
