import React from 'react'
import '../styles/About.css'

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container section-title text-center" data-aos="fade-up">
        <h2>About Us</h2>
      </div>

      <div className="container">
        {/* Intro Paragraph */}
        <div className="row mb-5">
          <div className="col-lg-10 mx-auto">
            <div className="about-intro" data-aos="fade-up" data-aos-delay="100">
              <p>
                MICodeX is a cutting-edge software development company founded with a vision to transform businesses through innovative technology solutions. We specialize in creating custom software applications, web platforms, and mobile solutions that drive growth and digital transformation. Our team combines technical expertise with creative problem-solving to deliver solutions that not only meet but exceed client expectations.
              </p>
            </div>
          </div>
        </div>

        {/* Four Column Principles - Snapshot Style */}
        <div className="row gy-4">
          <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="150">
            <div className="principle-card-snapshot">
              <div className="principle-icon-large">
                <i className="bi bi-star-fill"></i>
              </div>
              <h3>Innovation First</h3>
              <p>We leverage the latest technologies and frameworks to build future-ready solutions that keep your business ahead of the curve.</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
            <div className="principle-card-snapshot">
              <div className="principle-icon-large">
                <i className="bi bi-people-fill"></i>
              </div>
              <h3>Client-Centric Approach</h3>
              <p>Your success is our priority. We work closely with you to understand your unique needs and deliver tailored solutions that align with your business goals.</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="250">
            <div className="principle-card-snapshot">
              <div className="principle-icon-large">
                <i className="bi bi-award-fill"></i>
              </div>
              <h3>Quality Excellence</h3>
              <p>Every line of code is crafted with precision. We follow industry best practices and rigorous testing to ensure robust, scalable, and maintainable software.</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
            <div className="principle-card-snapshot">
              <div className="principle-icon-large">
                <i className="bi bi-lightning-charge-fill"></i>
              </div>
              <h3>Agile & Transparent</h3>
              <p>We believe in transparent communication and agile methodologies, keeping you informed at every step and adapting quickly to changes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
