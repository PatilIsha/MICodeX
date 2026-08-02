import React from 'react'
import { Link } from 'react-router-dom'
import { WHATSAPP_URL } from '../data/site'

const CTABanner = ({
  title = "Let's build something great together",
  text = 'Tell us what you need — we come back with scope, timeline and a fixed quote within 24 hours.',
  primary = { to: '/contact', label: 'Start a Project' }
}) => (
  <section className="mx-section-tight">
    <div className="mx-shell">
      <div className="mx-cta" data-rv>
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="mx-btn-row">
          <Link to={primary.to} className="mx-btn mx-btn-solid">
            {primary.label} <i className="bi bi-arrow-right mx-arrow"></i>
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-btn mx-btn-glass"
          >
            <i className="bi bi-whatsapp"></i> WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  </section>
)

export default CTABanner
