import React from 'react'
import '../styles/Services.css'

const Services = () => {
  const services = [
    {
      icon: 'bi-laptop',
      title: 'Website Development',
      description: 'Custom responsive websites built with modern frameworks like React, Angular, or Vue.js, tailored to your brand and business needs.'
    },
    {
      icon: 'bi-phone',
      title: 'Mobile App Development',
      description: 'Native and hybrid mobile applications for iOS and Android that deliver exceptional user experiences and functionality.'
    },
    {
      icon: 'bi-server',
      title: 'Software Solutions',
      description: 'Bespoke software development addressing your unique business challenges, from CRM systems to automation tools.'
    },
    {
      icon: 'bi-cart-check',
      title: 'E-commerce Development',
      description: 'Powerful online stores with secure payment gateways, inventory management, and seamless checkout experiences.'
    },
    {
      icon: 'bi-graph-up-arrow',
      title: 'SEO Optimization',
      description: 'Comprehensive SEO strategies to improve your online visibility, drive organic traffic, and increase conversions.'
    },
    {
      icon: 'bi-cloud',
      title: 'Cloud Services',
      description: 'Scalable cloud infrastructure setup, migration, and management on platforms like AWS, Azure, and Google Cloud.'
    }
  ]

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="row mb-5" data-aos="fade-up">
          <div className="col-lg-12 text-center">
            <h2 className="services-main-heading">Our Solutions Are Your Advantage</h2>
            <p className="services-subtitle">
              We provide comprehensive technology solutions tailored to help your business thrive in today's digital landscape.
            </p>
          </div>
        </div>

        <div className="row gy-4">
          {services.map((service, index) => (
            <div key={index} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="service-card-detailed">
                <div className="service-icon-wrapper">
                  <i className={`bi ${service.icon}`}></i>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="service-link">
                  View Details <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
