import React from 'react'
import { Link } from 'react-router-dom'

/* The screenshot is itself a link: external projects open the live site,
   case studies go to the enquiry page. */
const ShotLink = ({ project, children }) =>
  project.external ? (
    <a
      href={project.link}
      className="mx-project-shot"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.title} live site`}
    >
      {children}
    </a>
  ) : (
    <Link to={project.link} className="mx-project-shot" aria-label={`Enquire about ${project.title}`}>
      {children}
    </Link>
  )

/* `index` drives the running number and the staggered entrance delay (--i). */
const ProjectCard = ({ project, reveal = true, index }) => (
  <article
    className="mx-glass mx-glass-hover mx-project"
    style={index != null ? { '--i': index } : undefined}
    {...(reveal ? { 'data-rv': '' } : {})}
  >
    {/* browser mockup so the screenshots read as finished products */}
    <div className="mx-project-media">
      <div className="mx-project-bar">
        <i className="mx-project-dot mx-dot-r"></i>
        <i className="mx-project-dot mx-dot-y"></i>
        <i className="mx-project-dot mx-dot-g"></i>
        <span className="mx-project-url">
          {project.external && <i className="bi bi-lock-fill"></i>}
          {project.domain}
        </span>
      </div>
      <ShotLink project={project}>
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" decoding="async" />
        <span className="mx-project-cta">
          {project.external ? 'Visit Live Site' : 'Enquire'}
          <i className={`bi ${project.external ? 'bi-arrow-up-right' : 'bi-arrow-right'}`}></i>
        </span>
      </ShotLink>
    </div>

    <div className="mx-project-body">
      <div className="mx-project-meta">
        <span className="mx-project-cat">{project.category}</span>
        {project.external ? (
          <span className="mx-project-live"><i></i>Live</span>
        ) : (
          <span className="mx-project-year">{project.year}</span>
        )}
        {index != null && (
          <span className="mx-project-num" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>

      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="mx-tags">
        {project.technologies.map((tech) => (
          <span className="mx-tag" key={tech}>{tech}</span>
        ))}
      </div>

      {project.deliverables && (
        <div className="mx-deliverables">
          <span className="mx-deliverables-label">Also delivered</span>
          <div className="mx-deliverables-row">
            {project.deliverables.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-asset"
                title={`View ${d.label}`}
              >
                <i className={`bi ${d.icon}`}></i>
                {d.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {project.external ? (
        <a href={project.link} className="mx-inline-link" target="_blank" rel="noopener noreferrer">
          Visit Site <i className="bi bi-box-arrow-up-right"></i>
        </a>
      ) : (
        <Link to={project.link} className="mx-inline-link">
          Enquire <i className="bi bi-arrow-right"></i>
        </Link>
      )}
    </div>
  </article>
)

export default ProjectCard
