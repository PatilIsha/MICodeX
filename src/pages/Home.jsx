import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Expertise from '../components/Expertise'
import CTABanner from '../components/CTABanner'
import ProjectsSlider from '../components/ProjectsSlider'
import { SERVICES, WHY_US, PROCESS, VALUES } from '../data/site'

const Home = () => (
  <>
    <Hero />
    <Expertise />

    {/* ------------------------------------------------------------ services */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">What We Do</div>
          <h2 className="mx-heading">
            Our Solutions Are Your <span className="mx-grad">Advantage</span>
          </h2>
          <p className="mx-lead">
            Comprehensive technology solutions tailored to help your business thrive in today's
            digital landscape.
          </p>
        </div>

        <div className="mx-grid-3">
          {SERVICES.map((service) => (
            <article className="mx-glass mx-glass-hover mx-card" key={service.slug} data-rv>
              <div className="mx-card-icon">
                <i className={`bi ${service.icon}`}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.short}</p>
              <Link to="/services" className="mx-inline-link">
                View Details <i className="bi bi-arrow-right"></i>
              </Link>
            </article>
          ))}
        </div>

        <div className="mx-center" style={{ marginTop: '46px', marginBottom: 0 }} data-rv>
          <Link to="/services" className="mx-btn mx-btn-glass">
            All Services <i className="bi bi-arrow-right mx-arrow"></i>
          </Link>
        </div>
      </div>
    </section>

    {/* --------------------------------------------------------------- about */}
    <section className="mx-section">
      <div className="mx-shell mx-split">
        <div data-rv>
          <div className="mx-eyebrow">About Us</div>
          <h2>Engineering digital transformation, one product at a time</h2>
          <p>
            MICodeX is a software development company built on a simple idea: businesses deserve
            software that actually fits how they work. We specialise in custom applications, web
            platforms and mobile solutions that drive real growth.
          </p>
          <p>
            Technical depth, creative problem-solving and honest communication — that combination is
            why our clients keep coming back.
          </p>

          <div className="mx-values">
            {VALUES.map((value) => (
              <div className="mx-value" key={value.label}>
                <i className={`bi ${value.icon}`}></i>
                <span>{value.label}</span>
              </div>
            ))}
          </div>

          <div className="mx-btn-row" style={{ marginTop: '32px' }}>
            <Link to="/about" className="mx-btn mx-btn-solid">
              More About Us <i className="bi bi-arrow-right mx-arrow"></i>
            </Link>
          </div>
        </div>

        <div className="mx-glass mx-card" data-rv style={{ padding: '34px' }}>
          <div style={{ display: 'grid', gap: '24px' }}>
            {PROCESS.slice(0, 3).map((p) => (
              <div key={p.num} style={{ display: 'flex', gap: '18px' }}>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '15px',
                    fontWeight: 700,
                    color: 'var(--ac)',
                    paddingTop: '2px',
                    flex: 'none'
                  }}
                >
                  {p.num}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '17px',
                      fontWeight: 700,
                      marginBottom: '6px',
                      color: 'var(--mx-text)'
                    }}
                  >
                    {p.title}
                  </div>
                  <div style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--mx-muted)' }}>
                    {p.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* -------------------------------------------------------------- why us */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">Why MICodeX</div>
          <h2 className="mx-heading">
            Reasons Clients Keep <span className="mx-grad">Coming Back</span>
          </h2>
          <p className="mx-lead">
            We are small enough to care about every detail and experienced enough to ship at scale.
          </p>
        </div>

        <div className="mx-grid-4">
          {WHY_US.map((item, i) => (
            <article className="mx-glass mx-glass-hover mx-card" key={item.title} data-rv>
              <span className="mx-card-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="mx-card-icon">
                <i className={`bi ${item.icon}`}></i>
              </div>
              <h3>{item.title}</h3>
              <p style={{ marginBottom: 0 }}>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* ------------------------------------------------------------ projects */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">Our Work</div>
          <h2 className="mx-heading">
            Featured <span className="mx-grad">Projects</span>
          </h2>
          <p className="mx-lead">
            A portfolio of successful projects that showcase our expertise and commitment to
            excellence.
          </p>
        </div>

        <ProjectsSlider />

        <div className="mx-center" style={{ marginTop: '34px', marginBottom: 0 }} data-rv>
          <Link to="/projects" className="mx-btn mx-btn-glass">
            View All Projects <i className="bi bi-arrow-right mx-arrow"></i>
          </Link>
        </div>
      </div>
    </section>

    {/* ------------------------------------------------------------- process */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">How We Work</div>
          <h2 className="mx-heading">
            From Idea To <span className="mx-grad">Launch</span>
          </h2>
          <p className="mx-lead">
            A transparent four-step process — you always know what is happening and what comes next.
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

    <CTABanner />
  </>
)

export default Home
