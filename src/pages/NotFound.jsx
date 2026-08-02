import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => (
  <section className="mx-404">
    <div className="mx-shell">
      <div className="mx-404-code mx-grad">404</div>
      <h1>Page Not Found</h1>
      <p className="mx-lead" style={{ maxWidth: '520px', margin: '0 auto 34px' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div className="mx-btn-row" style={{ justifyContent: 'center' }}>
        <Link to="/" className="mx-btn mx-btn-solid">
          <i className="bi bi-arrow-left"></i> Go Back Home
        </Link>
        <Link to="/contact" className="mx-btn mx-btn-glass">
          Contact Us <i className="bi bi-arrow-right mx-arrow"></i>
        </Link>
      </div>
    </div>
  </section>
)

export default NotFound
