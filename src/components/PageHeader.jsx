import React from 'react'
import { Link } from 'react-router-dom'

const PageHeader = ({ eyebrow, title, highlight, lead, crumb }) => (
  <section className="mx-ph">
    <div className="mx-ph-glow"></div>
    <div className="mx-hero-grid-bg"></div>
    {/* the WebGL crystal parks itself on this box */}
    <div className="mx-ph-orb" data-orb aria-hidden="true"></div>
    <div className="mx-shell">
      {eyebrow && <div className="mx-eyebrow">{eyebrow}</div>}
      <h1>
        {title} {highlight && <span className="mx-grad">{highlight}</span>}
      </h1>
      {lead && <p className="mx-lead">{lead}</p>}
      <div className="mx-crumbs">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right"></i>
        <span>{crumb || title}</span>
      </div>
    </div>
  </section>
)

export default PageHeader
