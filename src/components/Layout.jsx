import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import ScrollTop from './ScrollTop'
import WhatsAppFloat from './WhatsAppFloat'
import useScrollReveal from '../hooks/useScrollReveal'
import useSpotlight from '../hooks/useSpotlight'
import Background3D from './Background3D'

/** Shared page chrome. Also resets scroll + re-arms reveals on every route change. */
const Layout = ({ children }) => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  useScrollReveal(pathname)
  useSpotlight()

  return (
    <div className="mx-page">
      <Background3D />
      <Header />
      <main>{children}</main>
      <Footer />
      <ScrollTop />
      <WhatsAppFloat />
    </div>
  )
}

export default Layout
