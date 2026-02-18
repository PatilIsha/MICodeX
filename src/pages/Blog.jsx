import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import Preloader from '../components/Preloader'

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Dolorum optio tempore voluptas dignissimos cumque fuga qui quibusdam quia',
      image: '/assets/img/blog/blog-post-1.webp',
      author: 'John Doe',
      date: 'Jan 1, 2022',
      comments: 12,
      excerpt: 'Similique neque nam consequuntur ad non maxime aliquam quas. Quibusdam animi praesentium. Aliquam et laboriosam eius aut nostrum quidem aliquid dicta..'
    },
    {
      id: 2,
      title: 'Nisi magni odit consequatur autem nulla dolorem',
      image: '/assets/img/blog/blog-post-2.webp',
      author: 'John Doe',
      date: 'Jan 1, 2022',
      comments: 12,
      excerpt: 'Incidunt voluptate sit temporibus aperiam. Quia vitae aut sint ullam quis illum voluptatum et. Quo libero rerum voluptatem pariatur nam. Ad impedit qui officiis est'
    },
    {
      id: 3,
      title: 'Possimus soluta ut id suscipit ea ut. In quo quia et soluta libero sit sint.',
      image: '/assets/img/blog/blog-post-3.webp',
      author: 'John Doe',
      date: 'Jan 1, 2022',
      comments: 12,
      excerpt: 'Aut iste neque ut illum qui perspiciatis similique recusandae non. Fugit autem dolorem labore omnis et. Eum temporibus fugiat voluptate enim tenetur sun'
    },
    {
      id: 4,
      title: 'Non rem rerum nam cum quo minus. Dolor distinctio deleniti explicabo eius exercitationem.',
      image: '/assets/img/blog/blog-post-4.webp',
      author: 'John Doe',
      date: 'Jan 1, 2022',
      comments: 12,
      excerpt: 'Aspernatur rerum perferendis et sint. Voluptates cupiditate voluptas atque quae. Rem veritatis rerum enim et autem. Saepe atque cum eligendi eaque iste omnis a qui. Quia sed sunt. Ea asperiores expedita'
    },
  ]

  const recentPosts = [
    { id: 1, title: 'Nihil blanditiis at in nihil autem', image: '/assets/img/blog/blog-post-square-1.webp', date: 'Jan 1, 2020' },
    { id: 2, title: 'Quidem autem et impedit', image: '/assets/img/blog/blog-post-square-2.webp', date: 'Jan 1, 2020' },
    { id: 3, title: 'Id quia et et ut maxime similique occaecati ut', image: '/assets/img/blog/blog-post-square-3.webp', date: 'Jan 1, 2020' },
    { id: 4, title: 'Laborum corporis quo dara net para', image: '/assets/img/blog/blog-post-square-4.webp', date: 'Jan 1, 2020' },
    { id: 5, title: 'Et dolores corrupti quae illo quod dolor', image: '/assets/img/blog/blog-post-square-5.webp', date: 'Jan 1, 2020' },
  ]

  const categories = [
    { name: 'General', count: 25 },
    { name: 'Lifestyle', count: 12 },
    { name: 'Travel', count: 5 },
    { name: 'Design', count: 22 },
    { name: 'Creative', count: 8 },
    { name: 'Educaion', count: 14 },
  ]

  const tags = ['App', 'IT', 'Business', 'Mac', 'Design', 'Office', 'Creative', 'Studio', 'Smart', 'Tips', 'Marketing']

  return (
    <div className="blog-page">
      <Preloader />
      <Header />
      <main className="main">
        <div className="page-title" data-aos="fade">
          <div className="container">
            <nav className="breadcrumbs">
              <ol>
                <li><Link to="/">Home</Link></li>
                <li className="current">Blog</li>
              </ol>
            </nav>
            <h1>Blog</h1>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <section id="blog-posts" className="blog-posts section">
                <div className="container" data-aos="fade-up" data-aos-delay="100">
                  <div className="row gy-4">
                    {blogPosts.map((post) => (
                      <div key={post.id} className="col-lg-6">
                        <article>
                          <div className="post-img">
                            <img src={post.image} alt={post.title} className="img-fluid" />
                          </div>
                          <h2 className="title">
                            <Link to={`/blog/${post.id}`}>{post.title}</Link>
                          </h2>
                          <div className="meta-top">
                            <ul>
                              <li className="d-flex align-items-center">
                                <i className="bi bi-person"></i>
                                <Link to={`/blog/${post.id}`}>{post.author}</Link>
                              </li>
                              <li className="d-flex align-items-center">
                                <i className="bi bi-clock"></i>
                                <Link to={`/blog/${post.id}`}>
                                  <time dateTime="2022-01-01">{post.date}</time>
                                </Link>
                              </li>
                              <li className="d-flex align-items-center">
                                <i className="bi bi-chat-dots"></i>
                                <Link to={`/blog/${post.id}`}>{post.comments} Comments</Link>
                              </li>
                            </ul>
                          </div>
                          <div className="content">
                            <p>{post.excerpt}</p>
                            <div className="read-more">
                              <Link to={`/blog/${post.id}`}>Read More</Link>
                            </div>
                          </div>
                        </article>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="pagination-2" className="pagination-2 section">
                <div className="container">
                  <div className="d-flex justify-content-center">
                    <ul>
                      <li><a href="#"><i className="bi bi-chevron-left"></i></a></li>
                      <li><a href="#">1</a></li>
                      <li><a href="#" className="active">2</a></li>
                      <li><a href="#">3</a></li>
                      <li><a href="#">4</a></li>
                      <li>...</li>
                      <li><a href="#">10</a></li>
                      <li><a href="#"><i className="bi bi-chevron-right"></i></a></li>
                    </ul>
                  </div>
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

                <div className="recent-posts-widget widget-item">
                  <h3 className="widget-title">Recent Posts</h3>
                  {recentPosts.map((post) => (
                    <div key={post.id} className="post-item">
                      <img src={post.image} alt={post.title} className="flex-shrink-0" />
                      <div>
                        <h4><Link to={`/blog/${post.id}`}>{post.title}</Link></h4>
                        <time dateTime="2020-01-01">{post.date}</time>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="categories-widget widget-item">
                  <h3 className="widget-title">Categories</h3>
                  <ul className="mt-3">
                    {categories.map((category, index) => (
                      <li key={index}>
                        <a href="#">{category.name} <span>({category.count})</span></a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="tags-widget widget-item">
                  <h3 className="widget-title">Tags</h3>
                  <ul>
                    {tags.map((tag, index) => (
                      <li key={index}><a href="#">{tag}</a></li>
                    ))}
                  </ul>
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

export default Blog
