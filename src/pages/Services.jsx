import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import CTABanner from '../components/CTABanner'
import Expertise from '../components/Expertise'
import { SERVICES, PROCESS, TECH_GROUPS, FAQS } from '../data/site'
import Faq from '../components/Faq'

const Services = () => (
  <>
    <PageHeader
      eyebrow="Our Services"
      title="Solutions built around"
      highlight="your business"
      lead="From a fast marketing site to a full custom platform — everything we build is designed to earn its place in your business."
      crumb="Services"
    />

    {/* -------------------------------------------------------------- grid */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-grid-3">
          {SERVICES.map((service) => (
            <article className="mx-glass mx-glass-hover mx-card" key={service.slug} data-rv>
              <div className="mx-card-icon">
                <i className={`bi ${service.icon}`}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="mx-card-list">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link to="/contact" className="mx-inline-link">
                Enquire About This <i className="bi bi-arrow-right"></i>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>

    <Expertise />

    {/* ----------------------------------------------------------- process */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">Our Process</div>
          <h2 className="mx-heading">
            How Your Project <span className="mx-grad">Gets Built</span>
          </h2>
          <p className="mx-lead">
            Four clear stages, weekly demos and a single point of contact throughout.
          </p>
        </div>

        <div className="mx-process">
          {PROCESS.map((step) => (
            <div className="mx-step" key={step.num} data-rv>
              <div className="mx-step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* -------------------------------------------------------------- stack */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">Tools Of The Trade</div>
          <h2 className="mx-heading">
            The Stack Behind <span className="mx-grad">Every Build</span>
          </h2>
          <p className="mx-lead">
            We pick technology for what it does for your product, not for what is trending.
          </p>
        </div>

        <div className="mx-grid-4">
          {TECH_GROUPS.map((group) => (
            <article className="mx-glass mx-glass-hover mx-card" key={group.title} data-rv>
              <div className="mx-card-icon">
                <i className={`bi ${group.icon}`}></i>
              </div>
              <h3>{group.title}</h3>
              <div className="mx-tags" style={{ marginTop: 0, marginBottom: 0 }}>
                {group.items.map((item) => (
                  <span className="mx-tag" key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* ---------------------------------------------------------------- faq */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">FAQ</div>
          <h2 className="mx-heading">
            Questions We Get <span className="mx-grad">A Lot</span>
          </h2>
        </div>
        <Faq items={FAQS} />
      </div>
    </section>

    <CTABanner
      title="Not sure which service you need?"
      text="Tell us the problem, not the solution. We will tell you honestly what is worth building and what is not."
    />
  </>
)

export default Services
