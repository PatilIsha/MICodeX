import React from 'react'
import { TECH } from '../data/site'

const Expertise = () => {
  const loop = [...TECH, ...TECH]

  return (
    <section id="expertise" className="mx-marquee-section">
      <div className="mx-marquee-track">
        {loop.map((tech, i) => (
          <div className="mx-marquee-item" key={`${tech}-${i}`}>
            <i></i>
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Expertise
