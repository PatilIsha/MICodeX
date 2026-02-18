import React, { useEffect, useState } from 'react'
import AOS from 'aos'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Expertise from '../components/Expertise'
import About from '../components/About'
import Services from '../components/Services'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import Preloader from '../components/Preloader'

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className={`index-page ${isScrolled ? 'scrolled' : ''}`}>
      <Preloader />
      <Header />
      <main className="main">
        <Hero />
        <Expertise />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  )
}

export default Home
