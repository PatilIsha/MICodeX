import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { COMPANY } from '../data/site'

const PrivacyPolicy = () => (
  <>
    <PageHeader
      eyebrow="Legal"
      title="Privacy"
      highlight="Policy"
      lead="Last updated: February 2026"
      crumb="Privacy Policy"
    />

    <div className="mx-shell">
      <div className="mx-prose">
        <h2>Introduction</h2>
        <p>
          {COMPANY.name} ("we," "our," or "us") is committed to protecting your privacy. This Privacy
          Policy explains how we collect, use, disclose, and safeguard your information when you
          visit our website.
        </p>

        <h2>Information We Collect</h2>
        <p>We may collect information about you in a variety of ways, including:</p>
        <ul>
          <li>Personal data such as name, email address and phone number</li>
          <li>Usage data and analytics information</li>
          <li>Cookies and tracking technologies</li>
        </ul>

        <h2>How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide, maintain and improve our services</li>
          <li>Respond to your inquiries and requests</li>
          <li>Send you marketing communications (only with your consent)</li>
          <li>Monitor and analyse usage patterns</li>
        </ul>

        <h2>Data Security</h2>
        <p>
          We implement appropriate technical and organisational measures to protect your personal
          information against unauthorised access, alteration, disclosure or destruction.
        </p>

        <h2>Your Rights</h2>
        <p>
          You can ask us at any time to access, correct or delete the personal data we hold about
          you. Email us and we will action the request within 30 days.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us at:
          <br />
          Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <br />
          Phone: <a href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a>
        </p>

        <div style={{ marginTop: '40px' }}>
          <Link to="/" className="mx-btn mx-btn-solid">
            <i className="bi bi-arrow-left"></i> Back to Home
          </Link>
        </div>
      </div>
    </div>
  </>
)

export default PrivacyPolicy
