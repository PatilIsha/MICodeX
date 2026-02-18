import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const NotFound = () => {
  return (
    <div className="not-found-page">
      <Header />
      <main className="main">
        <div className="container text-center py-5" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>
            <h1 style={{ fontSize: '6rem', fontWeight: 'bold', color: '#47b2e4' }}>404</h1>
            <h2>Page Not Found</h2>
            <p className="mb-4">The page you are looking for doesn't exist.</p>
            <Link to="/" className="btn btn-primary">Go Back Home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default NotFound
