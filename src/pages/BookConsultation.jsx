import React, { useEffect } from 'react'
import AOS from 'aos'
import Header from '../components/Header'
import BookConsultation from '../components/BookConsultation'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'

const BookConsultationPage = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  }, [])

  return (
    <div className="book-consultation-page">
      <Header />
      <main className="main">
        <BookConsultation />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  )
}

export default BookConsultationPage
