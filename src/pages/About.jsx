import React from 'react'
import PageHeader from '../components/PageHeader'
import CTABanner from '../components/CTABanner'
import Counter from '../components/Counter'
import Expertise from '../components/Expertise'
import { STATS, VALUES, PROCESS, WHY_US, TECH_GROUPS, COMPANY } from '../data/site'

const About = () => (
  <>
    <PageHeader
      eyebrow="About Us"
      title="Engineering digital"
      highlight="transformation"
      lead="We are a Pune-based software studio building websites, apps and custom platforms for businesses that want technology to work as hard as they do."
      crumb="About"
    />

    {/* ---------------------------------------------------------- our story */}
    <section className="mx-section">
      <div className="mx-shell mx-split">
        <div data-rv>
          <div className="mx-eyebrow">Our Story</div>
          <h2>A team that treats your product like our own</h2>
          <p>
            {COMPANY.name} was founded with a clear vision — transform businesses through technology
            that is genuinely useful, not merely impressive. We specialise in custom software
            applications, web platforms and mobile solutions that drive measurable growth.
          </p>
          <p>
            Our team combines deep technical expertise with creative problem-solving. We ask the
            uncomfortable questions early, prototype fast, and ship in small increments so you are
            never surprised by the result.
          </p>
          <p>
            From a single landing page to a full e-commerce platform, every project gets the same
            care: clean architecture, honest timelines and code you actually own.
          </p>

          <div className="mx-values">
            {VALUES.map((value) => (
              <div className="mx-value" key={value.label}>
                <i className={`bi ${value.icon}`}></i>
                <span>{value.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gap: '18px' }}>
          <div className="mx-glass mx-glass-hover mx-card" data-rv>
            <div className="mx-card-icon"><i className="bi bi-bullseye"></i></div>
            <h3>Our Mission</h3>
            <p style={{ marginBottom: 0 }}>
              To make high-quality software accessible to growing businesses — delivering products
              that are fast, reliable and built to scale, without enterprise price tags or
              enterprise delays.
            </p>
          </div>
          <div className="mx-glass mx-glass-hover mx-card" data-rv>
            <div className="mx-card-icon"><i className="bi bi-eye"></i></div>
            <h3>Our Vision</h3>
            <p style={{ marginBottom: 0 }}>
              To be the development partner businesses recommend without hesitation — known for
              craftsmanship, clear communication and products that keep performing years after
              launch.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* -------------------------------------------------------------- numbers */}
    <section className="mx-section-tight">
      <div className="mx-shell">
        <div className="mx-glass mx-band" data-rv>
          {STATS.map((s) => (
            <Counter key={s.label} value={s.n} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>
    </section>

    {/* --------------------------------------------------------------- why us */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">Why Choose Us</div>
          <h2 className="mx-heading">
            What Makes Us <span className="mx-grad">Different</span>
          </h2>
          <p className="mx-lead">
            Four things our clients mention every single time they refer us.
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

    <Expertise />

    {/* ------------------------------------------------------------ tech used */}
    <section className="mx-section">
      <div className="mx-shell">
        <div className="mx-center" data-rv>
          <div className="mx-eyebrow">Our Stack</div>
          <h2 className="mx-heading">
            Technology We <span className="mx-grad">Build With</span>
          </h2>
          <p className="mx-lead">
            A future-proof stack chosen for scalability, performance and long-term maintainability.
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

    {/* -------------------------------------------------------------- process */}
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

    <CTABanner
      title="Ready to work with a team that cares?"
      text="Book a free 30-minute consultation and we will map out your project together — no obligation, no sales script."
      primary={{ to: '/book-consultation', label: 'Book Consultation' }}
    />
  </>
)

export default About
