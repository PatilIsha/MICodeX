import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { COMPANY } from '../data/site'

const TermsOfService = () => (
  <>
    <PageHeader
      eyebrow="Legal"
      title="Terms of"
      highlight="Service"
      lead="Last updated: February 2026"
      crumb="Terms of Service"
    />

    <div className="mx-shell">
      <div className="mx-prose">
        <h2>Agreement to Terms</h2>
        <p>
          By accessing or using the {COMPANY.name} website and services, you agree to be bound by
          these Terms of Service and all applicable laws and regulations.
        </p>

        <h2>Use License</h2>
        <p>
          Permission is granted to temporarily access the materials on our website for personal,
          non-commercial transitory viewing only. This is the grant of a license, not a transfer of
          title.
        </p>

        <h2>Services</h2>
        <p>{COMPANY.name} provides software development and IT services including:</p>
        <ul>
          <li>Website Development</li>
          <li>Mobile App Development</li>
          <li>Software Solutions</li>
          <li>E-commerce Development</li>
          <li>SEO Optimization</li>
          <li>Cloud Services</li>
        </ul>

        <h2>Project Ownership</h2>
        <p>
          On final payment, all deliverables, source code and documentation created for your project
          transfer to you in full. We retain the right to reference the work in our portfolio unless
          you ask us not to.
        </p>

        <h2>Limitations</h2>
        <p>
          In no event shall {COMPANY.name} or its suppliers be liable for any damages (including,
          without limitation, damages for loss of data or profit, or due to business interruption)
          arising out of the use or inability to use the materials on our website.
        </p>

        <h2>Revisions</h2>
        <p>
          We may revise these terms at any time without notice. By using this website you agree to
          be bound by the then current version of these terms.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about these Terms of Service, please contact us at:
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

export default TermsOfService
