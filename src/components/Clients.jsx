import React from 'react'
import '../styles/Clients.css'

const Clients = () => {
  const clients = [
    'Client 7',
    'Client 8',
    'Client 1',
    'Client 2',
    'Client 3',
    'Client 4',
    'Client 5',
    'Client 6',
  ]

  return (
    <section id="clients" className="clients section light-background">
      <div className="container" data-aos="fade-up">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <span className="clients-section-title"></span>
            <h2 className="clients-main-heading">Our Esteemed Clients</h2>
            <p className="clients-description">
              We are proud to partner with leading businesses across various industries, 
              delivering innovative solutions that drive growth and success.
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="clients-grid">
              {clients.map((client, index) => (
                <div key={index} className="client-badge">
                  <div className="client-icon-circle">
                    <span className="client-icon-text">{client.charAt(client.length - 1)}</span>
                  </div>
                  <span className="client-name">{client}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Clients
