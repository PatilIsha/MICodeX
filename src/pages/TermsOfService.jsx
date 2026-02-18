import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const TermsOfService = () => {
  return (
    <div className="terms-of-service-page">
      <Header />
      <main className="main">
        <div className="container py-5" style={{ minHeight: '60vh' }}>
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <h1 className="mb-4">Terms of Service</h1>
              <div className="content">
                <p className="lead">Last updated: February 2026</p>
                
                <h2 className="mt-4 mb-3">Agreement to Terms</h2>
                <p>
                  By accessing or using the MICodeX website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations.
                </p>

                <h2 className="mt-4 mb-3">Use License</h2>
                <p>
                  Permission is granted to temporarily access the materials on MICodeX's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
                </p>

                <h2 className="mt-4 mb-3">Services</h2>
                <p>MICodeX provides software development and IT services including:</p>
                <ul>
                  <li>Web Development</li>
                  <li>Mobile App Development</li>
                  <li>Software Solutions</li>
                  <li>E-commerce Development</li>
                  <li>Cloud Services</li>
                </ul>

                <h2 className="mt-4 mb-3">Limitations</h2>
                <p>
                  In no event shall MICodeX or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on MICodeX's website.
                </p>

                <h2 className="mt-4 mb-3">Revisions</h2>
                <p>
                  MICodeX may revise these terms of service at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
                </p>

                <h2 className="mt-4 mb-3">Contact Us</h2>
                <p>
                  If you have questions about these Terms of Service, please contact us at:
                  <br />
                  Email: ishapatil298@gmail.com
                  <br />
                  Phone: 8975795159
                </p>

                <div className="mt-5">
                  <Link to="/" className="btn btn-primary">Back to Home</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default TermsOfService
