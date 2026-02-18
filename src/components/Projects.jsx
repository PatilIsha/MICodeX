import React from 'react'
import '../styles/Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'Swami Green Energy',
      category: 'Website',
      description: 'A professional solar energy company website featuring comprehensive information about solar solutions, services, and contact details. Built with modern web technologies for optimal user experience.',
      technologies: ['React', 'TypeScript', 'Bootstrap', 'JavaScript'],
      image: '/assets/img/swami.png',
      link: 'https://swamigreen.com/',
      external: true
    },
    {
      title: 'Marconi Renew Energy',
      category: 'Website',
      description: 'Leading solar energy solutions website showcasing EHV lines & substations services. Features interactive navigation, project showcases, and comprehensive service information.',
      technologies: ['React', 'TypeScript', 'Bootstrap', 'JavaScript'],
      image: '/assets/img/marconi.png',
      link: 'https://marconirenewenergy.com/',
      external: true
    },
    {
      title: 'SkillFit',
      category: 'Full Stack Application',
      description: 'A comprehensive student assessment and career recommendation platform. Features job matching, competency tracking, performance analytics, and personalized career recommendations.',
      technologies: ['React', 'Spring Boot', 'Java', 'REST API'],
      image: '/assets/img/skillfit.jpeg',
      link: '#contact',
      external: false
    },
    {
      title: 'EMART - E-Commerce Platform',
      category: 'Full Stack Application',
      description: 'This ecommerce website utilizes a REST API built with Nodejs and Expressjs, allowing for easy CRUD operations on user profiles, products and admin panel. The user interface is designed for efficient product management and includes a complete purchase process. The admin panel, accessible for CRUD on users and products, includes a chart for statistics display.',
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Stripe'],
      image: '/assets/img/EMART.png',
      link: 'https://ishaemart.netlify.app/',
      external: true
    },
    {
      title: 'Professional Service Provider',
      category: 'Full Stack Application',
      description: 'This website is designed to provide professional web services to clients. It features a responsive interface built with Reactjs and CSS, allowing users to easily navigate through the site and access the services offered. The website includes a contact form for users to reach out to the company for inquiries. The backend is powered by Spring, while MongoDB is utilized as the database.',
      technologies: ['React', 'Spring', 'JSP', 'Hibernate', 'MongoDB', 'CSS'],
      image: '/assets/img/Service.png',
      link: '#contact',
      external: false
    }
  ]

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="row mb-5" data-aos="fade-up">
          <div className="col-lg-12 text-center">
            <span className="section-title-small">OUR PROJECTS</span>
            <h2 className="projects-main-heading">Our Recent Work</h2>
            <p className="projects-subtitle">
              Explore our portfolio of successful projects that showcase our expertise and commitment to excellence.
            </p>
          </div>
        </div>

        <div className="row gy-4">
          {projects.map((project, index) => (
            <div key={index} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="project-card">
                <div className="project-image-wrapper">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="project-image"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextElementSibling.style.display = 'flex'
                    }}
                  />
                  <div className="project-image-placeholder" style={{ display: 'none' }}>
                    <i className="bi bi-image"></i>
                  </div>
                  <div className="project-overlay">
                    <div className="project-category">{project.category}</div>
                  </div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <a 
                    href={project.link} 
                    className="project-link"
                    target={project.external ? '_blank' : '_self'}
                    rel={project.external ? 'noopener noreferrer' : ''}
                  >
                    View Project <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
