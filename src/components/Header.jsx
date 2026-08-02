import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../data/site'

const Header = () => {
  const [solid, setSolid] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 40)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min((y / max) * 100, 100) : 0)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <div className="mx-progress" style={{ width: `${progress}%` }}></div>

      <nav className={`mx-nav ${solid ? 'mx-nav-solid' : ''}`}>
        <Link to="/" className="mx-brand">
          <img src="/assets/img/logo-lockup.png" alt="MICodeX" className="mx-brand-logo" />
        </Link>

        <div className={`mx-nav-links ${menuOpen ? 'mx-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'mx-active' : '')}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/book-consultation" className="mx-btn mx-btn-solid mx-nav-mobile-cta">
            Book Consultation <i className="bi bi-arrow-right mx-arrow"></i>
          </Link>
        </div>

        <div className="mx-nav-cta">
          <Link to="/book-consultation" className="mx-btn mx-btn-solid mx-btn-sm">
            Book Consultation <i className="bi bi-arrow-right mx-arrow"></i>
          </Link>
          <button
            type="button"
            className="mx-nav-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <i className={`bi ${menuOpen ? 'bi-x' : 'bi-list'}`}></i>
          </button>
        </div>
      </nav>

      {menuOpen && <div className="mx-nav-backdrop" onClick={() => setMenuOpen(false)}></div>}
    </>
  )
}

export default Header
