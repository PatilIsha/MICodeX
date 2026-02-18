import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import '../styles/Header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
      
      // Detect which section is in view
      const sections = ['hero', 'about', 'services', 'projects', 'contact']
      const scrollPosition = window.scrollY + 150 // Offset for navbar height
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const sectionTop = section.offsetTop
          const sectionHeight = section.offsetHeight
          
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(sections[i])
            break
          }
        }
      }
      
      // If at top, set hero as active
      if (window.scrollY < 100) {
        setActiveSection('hero')
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Close mobile menu when clicking outside
    const handleClickOutside = (event) => {
      const navmenu = document.getElementById('navmenu')
      const toggle = document.querySelector('.mobile-nav-toggle')
      
      if (mobileMenuOpen && navmenu && toggle) {
        if (!navmenu.contains(event.target) && !toggle.contains(event.target)) {
          setMobileMenuOpen(false)
          document.body.style.overflow = ''
        }
      }
    }
    
    if (mobileMenuOpen) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [mobileMenuOpen])

  const toggleMobileMenu = () => {
    const newState = !mobileMenuOpen
    setMobileMenuOpen(newState)
    // Prevent body scroll when menu is open
    if (newState) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }

  const isHomePage = location.pathname === '/'

  const linkProps = (className = '') => ({ className, onClick: () => setMobileMenuOpen(false) })

  const headerBg = '#37517e'

  return (
    <>
      <header
        id="header"
        className="header d-flex align-items-center"
        style={{ backgroundColor: headerBg }}
      >
        <div className="container-fluid container-xl position-relative d-flex align-items-center">
          <Link to="/" className="logo d-flex align-items-center me-auto" style={{ textDecoration: 'none' }}>
            <img src="/assets/img/MILogo.png" alt="MICodeX" className="logo-img" />
            <h1 className="sitename">MICodeX</h1>
          </Link>

          <nav id="navmenu" className={`navmenu ${mobileMenuOpen ? 'mobile-nav-active' : ''}`}>
            <ul>
              <li>
                {isHomePage ? (
                  <a 
                    href="#hero" 
                    className={`mobile-nav-link ${activeSection === 'hero' || (location.hash === '' && activeSection === '') ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>Home</span>
                    <i className="bi bi-chevron-right"></i>
                  </a>
                ) : (
                  <Link to="/" className="mobile-nav-link" {...linkProps()}>
                    <span>Home</span>
                    <i className="bi bi-chevron-right"></i>
                  </Link>
                )}
              </li>
              <li>
                {isHomePage ? (
                  <a 
                    href="#about" 
                    className={`mobile-nav-link ${activeSection === 'about' ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>About</span>
                    <i className="bi bi-chevron-right"></i>
                  </a>
                ) : (
                  <Link 
                    to="/#about" 
                    className={`mobile-nav-link ${activeSection === 'about' || location.hash === '#about' ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>About</span>
                    <i className="bi bi-chevron-right"></i>
                  </Link>
                )}
              </li>
              <li>
                {isHomePage ? (
                  <a 
                    href="#services" 
                    className={`mobile-nav-link ${activeSection === 'services' ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>Services</span>
                    <i className="bi bi-chevron-right"></i>
                  </a>
                ) : (
                  <Link 
                    to="/#services" 
                    className={`mobile-nav-link ${activeSection === 'services' || location.hash === '#services' ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>Services</span>
                    <i className="bi bi-chevron-right"></i>
                  </Link>
                )}
              </li>
              <li>
                {isHomePage ? (
                  <a 
                    href="#projects" 
                    className={`mobile-nav-link ${activeSection === 'projects' ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>Projects</span>
                    <i className="bi bi-chevron-right"></i>
                  </a>
                ) : (
                  <Link 
                    to="/#projects" 
                    className={`mobile-nav-link ${activeSection === 'projects' || location.hash === '#projects' ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>Projects</span>
                    <i className="bi bi-chevron-right"></i>
                  </Link>
                )}
              </li>
              <li>
                {isHomePage ? (
                  <a 
                    href="#contact" 
                    className={`mobile-nav-link ${activeSection === 'contact' ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>Contact</span>
                    <i className="bi bi-chevron-right"></i>
                  </a>
                ) : (
                  <Link 
                    to="/#contact" 
                    className={`mobile-nav-link ${activeSection === 'contact' || location.hash === '#contact' ? 'active' : ''}`} 
                    {...linkProps()}
                  >
                    <span>Contact</span>
                    <i className="bi bi-chevron-right"></i>
                  </Link>
                )}
              </li>
              <li className="d-xl-none">
                <Link 
                  to="/book-consultation" 
                  className={`mobile-nav-link ${location.pathname === '/book-consultation' ? 'active' : ''}`}
                  {...linkProps()}
                >
                  <span>Book Consultation</span>
                  <i className="bi bi-chevron-right"></i>
                </Link>
              </li>
              <li className="d-xl-none mobile-theme-toggle-wrapper">
                <div className="mobile-theme-toggle-item">
                  <span>Theme</span>
                  <ThemeToggle />
                </div>
              </li>
            </ul>
            <i 
              className={`mobile-nav-toggle d-xl-none bi ${mobileMenuOpen ? 'bi-x' : 'bi-list'}`}
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            ></i>
          </nav>

          <div className="d-flex align-items-center gap-3">
            <Link 
              to="/book-consultation" 
              className={`btn-book-consultation ${location.pathname === '/book-consultation' ? 'active' : ''}`}
            >
              Book Consultation
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
