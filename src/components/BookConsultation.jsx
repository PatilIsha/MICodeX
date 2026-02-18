import React, { useState } from 'react'
import '../styles/BookConsultation.css'

const BookConsultation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
    preferredDate: '',
    preferredTime: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Create mailto link with form data
    const subject = encodeURIComponent(`Consultation Request from ${formData.name}`)
    const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Company: ${formData.company}
Service Interested In: ${formData.service}
Preferred Date: ${formData.preferredDate}
Preferred Time: ${formData.preferredTime}

Message:
${formData.message}
    `.trim())

    const mailtoLink = `mailto:ishapatil298@gmail.com?subject=${subject}&body=${body}`

    // Open email client
    window.location.href = mailtoLink

    // Simulate success after a short delay
    setTimeout(() => {
      setSubmitStatus('success')
      setIsSubmitting(false)
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          message: '',
          preferredDate: '',
          preferredTime: ''
        })
        setSubmitStatus(null)
      }, 3000)
    }, 500)
  }

  return (
    <section id="book-consultation" className="book-consultation section">
      <div className="container">
        <div className="section-title text-center" data-aos="fade-up">
          <h2>Book a Consultation</h2>
          <p>Schedule a free consultation with our experts to discuss your project needs</p>
        </div>

        <div className="row justify-content-center" data-aos="fade-up" data-aos-delay="100">
          <div className="col-lg-8">
            <form className="consultation-form" onSubmit={handleSubmit}>
              <div className="row gy-4">
                <div className="col-md-6">
                  <label htmlFor="consultation-name">Your Name <span className="required">*</span></label>
                  <input
                    type="text"
                    name="name"
                    id="consultation-name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="consultation-email">Email Address <span className="required">*</span></label>
                  <input
                    type="email"
                    name="email"
                    id="consultation-email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="consultation-phone">Phone Number <span className="required">*</span></label>
                  <input
                    type="tel"
                    name="phone"
                    id="consultation-phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 1234567890"
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="consultation-company">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    id="consultation-company"
                    className="form-control"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name (optional)"
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="consultation-service">Service Interested In <span className="required">*</span></label>
                  <select
                    name="service"
                    id="consultation-service"
                    className="form-control"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Software Solutions">Software Solutions</option>
                    <option value="E-commerce Development">E-commerce Development</option>
                    <option value="SEO Optimization">SEO Optimization</option>
                    <option value="Cloud Services">Cloud Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label htmlFor="consultation-date">Preferred Date</label>
                  <input
                    type="date"
                    name="preferredDate"
                    id="consultation-date"
                    className="form-control"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="consultation-time">Preferred Time</label>
                  <select
                    name="preferredTime"
                    id="consultation-time"
                    className="form-control"
                    value={formData.preferredTime}
                    onChange={handleChange}
                  >
                    <option value="">Select time</option>
                    <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                    <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                    <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                    <option value="12:00 PM - 01:00 PM">12:00 PM - 01:00 PM</option>
                    <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                    <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
                    <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                    <option value="05:00 PM - 06:00 PM">05:00 PM - 06:00 PM</option>
                  </select>
                </div>

                <div className="col-md-12">
                  <label htmlFor="consultation-message">Project Details <span className="required">*</span></label>
                  <textarea
                    name="message"
                    id="consultation-message"
                    className="form-control"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your project requirements, goals, and any specific questions you have..."
                  ></textarea>
                </div>

                <div className="col-md-12 text-center">
                  {submitStatus === 'success' && (
                    <div className="alert alert-success mb-3">
                      <i className="bi bi-check-circle me-2"></i>
                      Thank you! Your consultation request has been sent. We'll contact you soon.
                    </div>
                  )}
                  <button 
                    type="submit" 
                    className="btn-submit-consultation"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-calendar-check me-2"></i>
                        Book Consultation
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookConsultation
