import React, { useState } from 'react'
import PageHeader from '../components/PageHeader'
import CTABanner from '../components/CTABanner'
import Counter from '../components/Counter'
import ProjectCard from '../components/ProjectCard'
import { PROJECTS, PROJECT_FILTERS, STATS } from '../data/site'

const Projects = () => {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Projects we are"
        highlight="proud of"
        lead="Websites, platforms and stores we have designed, built and shipped for real businesses."
        crumb="Projects"
      />

      <section className="mx-section">
        <div className="mx-shell mx-projects-wrap">
          <div className="mx-filters" data-rv>
            {PROJECT_FILTERS.map((f) => (
              <button
                type="button"
                key={f}
                className={`mx-chip ${filter === f ? 'mx-chip-on' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
                <span className="mx-chip-count">
                  {f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length}
                </span>
              </button>
            ))}
          </div>

          {/* keyed by filter so the staggered entrance replays on every switch */}
          <div className="mx-grid-3 mx-projects-grid" key={filter}>
            {shown.map((project, i) => (
              <ProjectCard project={project} key={project.title} index={i} />
            ))}
          </div>

          {shown.length === 0 && (
            <p className="mx-lead" style={{ textAlign: 'center' }}>
              Nothing in this category yet — check back soon.
            </p>
          )}
        </div>
      </section>

      <section className="mx-section-tight">
        <div className="mx-shell">
          <div className="mx-glass mx-band" data-rv>
            {STATS.map((s) => (
              <Counter key={s.label} value={s.n} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Want your project on this page?"
        text="Share your idea and we will come back with an honest assessment, a scope and a timeline."
      />
    </>
  )
}

export default Projects
