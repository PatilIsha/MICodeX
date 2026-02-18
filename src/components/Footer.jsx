import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/Footer.css'

const Footer = () => {
  return (
    <footer id="footer" className="footer">
      <div className="container footer-top">
        <div className="row gy-4">
          {/* Company Information */}
          <div className="col-lg-4 col-md-6 footer-about">
            <Link to="/" className="d-flex align-items-center footer-logo-link" style={{ textDecoration: 'none', gap: '6px' }}>
              <img src="/assets/img/MILogo.png" alt="MICodeX" className="footer-logo" />
              <div>
                <span className="sitename">MICodeX</span>
                <div className="footer-tagline">INNOVATIVE SOFTWARE SOLUTIONS</div>
              </div>
            </Link>
            <p className="footer-description">
              Professional IT & cloud solutions to drive your business forward with innovative technology and exceptional service.
            </p>
            <div className="social-links d-flex">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/">Home</Link>
              </li>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/#about">About Us</Link>
              </li>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/#services">Services</Link>
              </li>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/#contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Our Services</h4>
            <ul>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/#services">Web Development</Link>
              </li>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/#services">Mobile App Development</Link>
              </li>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/#services">Software Solutions</Link>
              </li>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/#services">E-commerce Development</Link>
              </li>
              <li>
                <i className="bi bi-chevron-right"></i>
                <Link to="/#services">Cloud Services</Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="col-lg-4 col-md-12 footer-contact-section">
            <h4>Contact Us</h4>
            <div className="footer-contact-info">
              <div className="contact-item">
                <i className="bi bi-geo-alt"></i>
                <span>Maharashtra, Pune</span>
              </div>
              <div className="contact-item">
                <i className="bi bi-telephone"></i>
                <a href="tel:8975795159">8975795159</a>
              </div>
              <div className="contact-item">
                <i className="bi bi-envelope"></i>
                <a href="mailto:ishabhausahebpatil@gmail.com">ishabhausahebpatil.com</a>
              </div>
            </div>
            <a href="#contact" className="btn-get-quote">
              GET A QUOTE
            </a>
            <a 
              href="https://ishpatil.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-portfolio"
            >
              VIEW PORTFOLIO
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="container copyright">
        <div className="row">
          <div className="col-md-6 text-md-start text-center">
            <p>© 2026 <strong>MICodeX</strong>. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-md-end text-center">
            <Link to="/privacy-policy" className="footer-legal-link">Privacy Policy</Link>
            <span className="mx-2">|</span>
            <Link to="/terms-of-service" className="footer-legal-link">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
