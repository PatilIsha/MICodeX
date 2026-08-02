import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY } from '../data/site'
import PageHeader from '../components/PageHeader'
import Faq from '../components/Faq'
import { CONTACT_DETAILS, FAQS, WHATSAPP_URL, SERVICES } from '../data/site'
import { sendForm } from '../lib/sendForm'

const Contact = () => {
  const [status, setStatus] = useState({ state: 'idle' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)

    // honeypot — real people never fill a hidden field
    if (data.get('company_website')) return

    setStatus({ state: 'sending' })

    const result = await sendForm({
      subject: `Website enquiry: ${data.get('subject')}`,
      fields: {
        name: data.get('name'),
        email: data.get('email'),
        phone: data.get('phone'),
        service: data.get('service'),
        subject: data.get('subject'),
        message: data.get('message')
      }
    })

    if (result.ok) {
      setStatus({ state: 'sent', fallback: result.fallback })
      form.reset()
      setTimeout(() => setStatus({ state: 'idle' }), 8000)
    } else {
      setStatus({ state: 'error', error: result.error })
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something"
        highlight="great"
        lead="Tell us about your project — we usually reply within 24 hours with next steps and a rough quote."
        crumb="Contact"
      />

      <section className="mx-section">
        <div className="mx-shell">
          <div className="mx-contact-grid">
            <div className="mx-contact-list">
              {CONTACT_DETAILS.map((item) => (
                <div className="mx-glass mx-glass-hover mx-contact-item" key={item.label}>
                  <i className={`bi ${item.icon}`}></i>
                  <div>
                    <div className="mx-contact-label">{item.label}</div>
                    <div className="mx-contact-value">
                      {item.href ? <a href={item.href}>{item.value}</a> : item.value}
                    </div>
                  </div>
                </div>
              ))}

              <div className="mx-cta" style={{ padding: '26px', display: 'block' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '8px' }}>Prefer to talk?</h2>
                <p style={{ fontSize: '14.5px', marginBottom: '18px' }}>
                  Book a free 30-minute consultation and we will map out your project together.
                </p>
                <div className="mx-btn-row">
                  <Link to="/book-consultation" className="mx-btn mx-btn-solid mx-btn-sm">
                    Book a Slot <i className="bi bi-arrow-right mx-arrow"></i>
                  </Link>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-btn mx-btn-wa mx-btn-sm"
                  >
                    <i className="bi bi-whatsapp"></i> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <form className="mx-glass mx-form" onSubmit={handleSubmit} data-rv>
              {status.state === 'sent' && (
                <div className="mx-alert">
                  <i className="bi bi-check-circle-fill"></i>
                  {status.fallback
                    ? 'Your email client is opening — send the message and we will reply within 24 hours.'
                    : 'Thanks! Your message is on its way — we reply within 24 hours.'}
                </div>
              )}

              {status.state === 'error' && (
                <div className="mx-alert mx-alert-error">
                  <i className="bi bi-exclamation-triangle-fill"></i>
                  Could not send ({status.error}). Please email us directly at {COMPANY.email}.
                </div>
              )}

              {/* honeypot — hidden from people, catches bots */}
              <input
                type="text"
                name="company_website"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
                className="mx-hp"
              />

              <div className="mx-form-row">
                <div className="mx-field">
                  <label htmlFor="c-name">Your Name *</label>
                  <input id="c-name" name="name" type="text" placeholder="John Doe" required />
                </div>
                <div className="mx-field">
                  <label htmlFor="c-email">Your Email *</label>
                  <input id="c-email" name="email" type="email" placeholder="john@company.com" required />
                </div>
              </div>

              <div className="mx-form-row">
                <div className="mx-field">
                  <label htmlFor="c-phone">Phone Number</label>
                  <input id="c-phone" name="phone" type="tel" placeholder="+91 98765 43210" />
                </div>
                <div className="mx-field">
                  <label htmlFor="c-service">Service Needed</label>
                  <select id="c-service" name="service" defaultValue="">
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mx-field">
                <label htmlFor="c-subject">Subject *</label>
                <input id="c-subject" name="subject" type="text" placeholder="I need a website for…" required />
              </div>

              <div className="mx-field">
                <label htmlFor="c-message">Message *</label>
                <textarea
                  id="c-message"
                  name="message"
                  rows="6"
                  placeholder="Tell us about your project, goals and timeline…"
                  required
                ></textarea>
              </div>

              <button type="submit" className="mx-btn mx-btn-solid" disabled={status.state === 'sending'}>
                {status.state === 'sending' ? (
                  <><i className="bi bi-arrow-repeat mx-spin"></i> Sending…</>
                ) : (
                  <>Send Message <i className="bi bi-send"></i></>
                )}
              </button>
              <p className="mx-form-note">
                We never share your details. Straight to the team, no marketing lists.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-section">
        <div className="mx-shell">
          <div className="mx-center" data-rv>
            <div className="mx-eyebrow">Before You Ask</div>
            <h2 className="mx-heading">
              Frequently Asked <span className="mx-grad">Questions</span>
            </h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>
    </>
  )
}

export default Contact
