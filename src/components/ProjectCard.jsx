import React from 'react'
import { Link } from 'react-router-dom'

const ProjectCard = ({ project, reveal = true }) => (
  <article className="mx-glass mx-glass-hover mx-project" {...(reveal ? { 'data-rv': '' } : {})}>
    {/* browser mockup so the screenshots read as finished products */}
    <div className="mx-project-media">
      <div className="mx-project-bar">
        <i className="mx-project-dot mx-dot-r"></i>
        <i className="mx-project-dot mx-dot-y"></i>
        <i className="mx-project-dot mx-dot-g"></i>
        <span className="mx-project-url">{project.domain}</span>
      </div>
      <div className="mx-project-shot">
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
      </div>
    </div>

    <div className="mx-project-body">
      <div className="mx-project-meta">
        <span className="mx-project-cat">{project.category}</span>
        {project.external ? (
          <span className="mx-project-live"><i></i>Live</span>
        ) : (
          <span className="mx-project-year">{project.year}</span>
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
