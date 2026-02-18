import React from 'react'
import '../styles/Expertise.css'

const Expertise = () => {
  const technologies = [
    { 
      name: 'React', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      color: '#61DAFB'
    },
    { 
      name: 'Angular', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
      color: '#DD0031'
    },
    { 
      name: 'Node.js', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      color: '#339933'
    },
    { 
      name: 'MongoDB', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
      color: '#47A248'
    },
    { 
      name: 'AWS', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg',
      color: '#FF9900'
    },
    { 
      name: 'Azure', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
      color: '#0078D4'
    },
    { 
      name: 'Google Cloud', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg',
      color: '#4285F4'
    },
    { 
      name: 'React Native', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      color: '#61DAFB'
    },
    { 
      name: 'Docker', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      color: '#2496ED'
    },
    { 
      name: 'Firebase', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
      color: '#FFCA28'
    },
    { 
      name: 'Python', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      color: '#3776AB'
    },
    { 
      name: 'Tailwind', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg',
      color: '#06B6D4'
    },
  ]

  return (
    <section id="expertise" className="expertise section">
      <div className="container" data-aos="fade-up">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <span className="expertise-section-title">OUR EXPERTISE</span>
            <h2 className="expertise-main-heading">Our Stack is Your Advantage</h2>
            <p className="expertise-description">
              We architect solutions with a future-proof technology stack, ensuring scalability, 
              performance, and robustness for every project.
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="expertise-grid">
              {technologies.map((tech, index) => (
                <div key={index} className="tech-badge" data-aos="zoom-in" data-aos-delay={index * 50}>
                  <div className="tech-icon-circle">
                    <img 
                      src={tech.icon} 
                      alt={tech.name} 
                      className="tech-icon"
                      onError={(e) => {
                        // Fallback to Bootstrap icon if image fails to load
                        e.target.style.display = 'none'
                        e.target.nextSibling.style.display = 'block'
                      }}
                    />
                    <i className={`bi bi-code-square tech-icon-fallback`} style={{ display: 'none' }}></i>
                  </div>
                  <span className="tech-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Expertise
