import React from 'react'
import { Link } from 'react-router-dom'
import { COMPANY, SERVICES, SOCIALS, WHATSAPP_URL } from '../data/site'

const Footer = () => (
  <footer id="footer" className="mx-footer">
    <div className="mx-footer-top">
      <div className="mx-footer-about">
        <Link to="/" className="mx-footer-brand">
          <img src="/assets/img/logo-lockup.png" alt={COMPANY.name} className="mx-brand-logo" />
        </Link>
        <p>
          {COMPANY.name} is a software development studio in {COMPANY.address}. We build websites,
          mobile apps and custom software that help businesses grow — designed carefully, engineered
          to last.
        </p>
        <div className="mx-socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <i className={`bi ${s.icon}`}></i>
            </a>
          ))}
        </div>
      </div>

      <div className="mx-footer-col">
        <h4>Explore</h4>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/book-consultation">Book Consultation</Link></li>
        </ul>
      </div>

      <div className="mx-footer-col">
        <h4>Services</h4>
        <ul>
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link to="/services">{s.title}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-footer-col mx-footer-contact-col">
        <h4>Get In Touch</h4>
        <div className="mx-footer-contact">
          <div>
            <i className="bi bi-geo-alt"></i>
            <span>{COMPANY.address}</span>
          </div>
          <div>
            <i className="bi bi-telephone"></i>
            <a href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a>
          </div>
          <div>
            <i className="bi bi-envelope"></i>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </div>
          <div>
            <i className="bi bi-clock"></i>
            <span>Mon – Sat · 9:00 AM – 7:00 PM</span>
          </div>
        </div>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mx-btn mx-btn-wa mx-btn-sm">
          <i className="bi bi-whatsapp"></i> Chat on WhatsApp
        </a>
      </div>
    </div>

    <div className="mx-footer-bottom">
      <div>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</div>
      <div className="mx-legal">
        <Link to="/privacy-policy">Privacy Policy</Link>
        <span>·</span>
        <Link to="/terms-of-service">Terms of Service</Link>
        <span>·</span>
        <a href={COMPANY.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a>
      </div>
    </div>
  </footer>
)

export default Footer
