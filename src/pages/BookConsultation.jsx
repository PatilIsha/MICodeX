import React, { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { COMPANY, SERVICES, PROCESS } from '../data/site'
import { sendForm } from '../lib/sendForm'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
  preferredDate: '',
  preferredTime: ''
}

const TIME_SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 01:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
  '05:00 PM - 06:00 PM'
]

const BookConsultationPage = () => {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState({ state: 'idle' })
  const [trap, setTrap] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (trap) return // honeypot

    setStatus({ state: 'sending' })

    const result = await sendForm({
      subject: `Consultation request from ${form.name}`,
      fields: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        service: form.service,
        preferred_date: form.preferredDate,
        preferred_time: form.preferredTime,
        project_details: form.message
      }
    })

    if (result.ok) {
      setStatus({ state: 'sent', fallback: result.fallback })
      setForm(EMPTY)
      setTimeout(() => setStatus({ state: 'idle' }), 8000)
    } else {
      setStatus({ state: 'error', error: result.error })
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Get Started"
        title="Book a free"
        highlight="consultation"
        lead="Thirty minutes with our team to talk through your idea, scope and budget. No obligation, no sales script."
        crumb="Book Consultation"
      />

      <section className="mx-section">
        <div className="mx-shell">
          <div className="mx-contact-grid">
            <div className="mx-contact-list">
              {PROCESS.slice(0, 3).map((step) => (
                <div className="mx-glass mx-glass-hover mx-contact-item" key={step.num}>
                  <i style={{ fontFamily: "'Space Grotesk', sans-serif", fontStyle: 'normal', fontWeight: 700 }}>
                    {step.num}
                  </i>
                  <div>
                    <div className="mx-contact-label">{step.title}</div>
                    <div className="mx-contact-value">{step.desc}</div>
                  </div>
                </div>
              ))}

              <div className="mx-glass mx-card">
                <div className="mx-card-icon"><i className="bi bi-shield-check"></i></div>
                <h3>What you get</h3>
                <ul className="mx-card-list" style={{ marginBottom: 0 }}>
                  <li>An honest assessment of your idea</li>
                  <li>Rough scope and timeline</li>
                  <li>Ballpark budget range</li>
                  <li>Recommended tech stack</li>
                </ul>
              </div>
            </div>

            <form className="mx-glass mx-form" onSubmit={handleSubmit} data-rv>
              {status.state === 'sent' && (
                <div className="mx-alert">
                  <i className="bi bi-check-circle-fill"></i>
                  {status.fallback
                    ? 'Your email client is opening — send it and we will confirm your slot shortly.'
                    : 'Booking request received! We confirm every slot by email within one working day.'}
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
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
                className="mx-hp"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
              />

              <div className="mx-form-row">
                <div className="mx-field">
                  <label htmlFor="b-name">Your Name *</label>
                  <input id="b-name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Enter your full name" required />
                </div>
                <div className="mx-field">
                  <label htmlFor="b-email">Email Address *</label>
                  <input id="b-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your.email@example.com" required />
                </div>
              </div>

              <div className="mx-form-row">
                <div className="mx-field">
                  <label htmlFor="b-phone">Phone Number *</label>
                  <input id="b-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
                </div>
                <div className="mx-field">
                  <label htmlFor="b-company">Company Name</label>
                  <input id="b-company" name="company" type="text" value={form.company} onChange={handleChange} placeholder="Optional" />
                </div>
              </div>

              <div className="mx-form-row">
                <div className="mx-field">
                  <label htmlFor="b-service">Service Interested In *</label>
                  <select id="b-service" name="service" value={form.service} onChange={handleChange} required>
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="mx-field">
                  <label htmlFor="b-date">Preferred Date</label>
                  <input
                    id="b-date"
                    name="preferredDate"
                    type="date"
                    value={form.preferredDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div className="mx-field">
                <label htmlFor="b-time">Preferred Time</label>
                <select id="b-time" name="preferredTime" value={form.preferredTime} onChange={handleChange}>
                  <option value="">Select a time slot</option>
                  {TIME_SLOTS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="mx-field">
                <label htmlFor="b-message">Project Details *</label>
                <textarea
                  id="b-message"
                  name="message"
                  rows="6"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project requirements, goals and any specific questions…"
                  required
                ></textarea>
              </div>

              <button type="submit" className="mx-btn mx-btn-solid" disabled={status.state === 'sending'}>
                {status.state === 'sending' ? (
                  <><i className="bi bi-arrow-repeat mx-spin"></i> Sending…</>
                ) : (
                  <><i className="bi bi-calendar-check"></i> Book Consultation</>
                )}
              </button>
              <p className="mx-form-note">
                We confirm every booking by email within one working day.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default BookConsultationPage
