import React from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import Preloader from '../components/Preloader'

const BlogDetails = () => {
  const { id } = useParams()

  return (
    <div className="blog-details-page">
      <Preloader />
      <Header />
      <main className="main">
        <div className="page-title" data-aos="fade">
          <div className="container">
            <nav className="breadcrumbs">
              <ol>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li className="current">Blog Details</li>
              </ol>
            </nav>
            <h1>Blog Details</h1>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <section id="blog-details" className="blog-details section">
                <div className="container" data-aos="fade-up">
                  <article className="article">
                    <div className="hero-img" data-aos="zoom-in">
                      <img src="/assets/img/blog/blog-post-3.webp" alt="Featured blog image" className="img-fluid" loading="lazy" />
                      <div className="meta-overlay">
                        <div className="meta-categories">
                          <a href="#" className="category">Web Development</a>
                          <span className="divider">•</span>
                          <span className="reading-time"><i className="bi bi-clock"></i> 6 min read</span>
                        </div>
                      </div>
                    </div>

                    <div className="article-content" data-aos="fade-up" data-aos-delay="100">
                      <div className="content-header">
                        <h1 className="title">Modern Web Development: Best Practices and Future Trends for 2025</h1>
                        <div className="author-info">
                          <div className="author-details">
                            <img src="/assets/img/person/person-f-8.webp" alt="Author" className="author-img" />
                            <div className="info">
                              <h4>Michael Chen</h4>
                              <span className="role">Senior Web Developer</span>
                            </div>
                          </div>
                          <div className="post-meta">
                            <span className="date"><i className="bi bi-calendar3"></i> Mar 15, 2025</span>
                            <span className="divider">•</span>
                            <span className="comments"><i className="bi bi-chat-text"></i> 18 Comments</span>
                          </div>
                        </div>
                      </div>

                      <div className="content">
                        <p className="lead">
                          The landscape of web development continues to evolve at an unprecedented pace, bringing new technologies, frameworks, and methodologies that reshape how we build modern web applications.
                        </p>
                        <p>
                          As we delve into 2025, the web development ecosystem has transformed dramatically, introducing innovative approaches to building faster, more secure, and highly engaging web experiences. This comprehensive guide explores the latest trends and best practices that are defining the future of web development.
                        </p>
                        <p>
                          From serverless architectures to progressive web apps, developers are embracing new paradigms that prioritize performance, user experience, and scalability. The integration of artificial intelligence and machine learning into web applications is becoming increasingly common, opening up new possibilities for personalized user experiences.
                        </p>
                        <h3>Key Technologies Shaping 2025</h3>
                        <p>
                          React, Vue, and Angular continue to dominate the frontend landscape, each evolving with new features and performance improvements. On the backend, Node.js, Python, and Go are leading the charge in building scalable server-side applications.
                        </p>
                        <p>
                          The rise of TypeScript has brought type safety to JavaScript development, reducing bugs and improving code maintainability. Meanwhile, WebAssembly is enabling high-performance applications directly in the browser.
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              </section>
            </div>

            <div className="col-lg-4 sidebar">
              <div className="widgets-container" data-aos="fade-up" data-aos-delay="200">
                <div className="search-widget widget-item">
                  <h3 className="widget-title">Search</h3>
                  <form action="">
                    <input type="text" placeholder="Search..." />
                    <button type="submit" title="Search"><i className="bi bi-search"></i></button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ScrollTop />
    </div>
  )
}

export default BlogDetails
