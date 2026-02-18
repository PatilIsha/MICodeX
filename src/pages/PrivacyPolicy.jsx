import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy-page">
      <Header />
      <main className="main">
        <div className="container py-5" style={{ minHeight: '60vh' }}>
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <h1 className="mb-4">Privacy Policy</h1>
              <div className="content">
                <p className="lead">Last updated: February 2026</p>
                
                <h2 className="mt-4 mb-3">Introduction</h2>
                <p>
                  MICodeX ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                </p>

                <h2 className="mt-4 mb-3">Information We Collect</h2>
                <p>We may collect information about you in a variety of ways. The information we may collect includes:</p>
                <ul>
                  <li>Personal data such as name, email address, phone number</li>
                  <li>Usage data and analytics information</li>
                  <li>Cookies and tracking technologies</li>
                </ul>

                <h2 className="mt-4 mb-3">How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul>
                  <li>Provide, maintain, and improve our services</li>
                  <li>Respond to your inquiries and requests</li>
                  <li>Send you marketing communications (with your consent)</li>
                  <li>Monitor and analyze usage patterns</li>
                </ul>

                <h2 className="mt-4 mb-3">Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>

                <h2 className="mt-4 mb-3">Contact Us</h2>
                <p>
                  If you have questions about this Privacy Policy, please contact us at:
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

export default PrivacyPolicy
