import Link from "next/link";
import { blogPosts } from "../lib/data";

export const metadata = {
  title: "Blog",
};

export default function BlogPage() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <>
      <section className="blog-hero">
        <div className="hero-image-wrapper">
          <img
            src="/images/pages/index/hero-poster.jpg"
            alt="DeFlo and Co interior design studio hero background"
            className="hero-poster"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <video
            className="hero-media hero-video"
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            poster="/images/pages/index/hero-poster.jpg"
          >
            <source
              src="/interior-design-firm-portfolio-low.webm"
              type="video/webm"
            />
            <source
              src="https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-portfolio.mp4"
              type="video/mp4"
            />
          </video>
          <div className="hero-overlay"></div>
        </div>
        <div className="blog-hero-content">
          <h1>Midweek Chronicles</h1>
          <p>Stories, insights, and inspiration from the world of interior design</p>
        </div>
      </section>

      <section className="blog-section">
        <div className="container">
          {featured && (
            <div className="featured-post">
              <div className="featured-post-image">
                <img
                  src={`/images/blog/${featured.featuredImage.replace(/^\//, "")}`}
                  alt={featured.title}
                />
              </div>
              <div className="featured-post-content">
                <div className="featured-post-meta">
                  <span className="featured-post-date">{featured.date}</span>
                  <span className="featured-post-category">{featured.category}</span>
                </div>
                <h2>
                  <Link href={`/blog/${featured.id}`}>{featured.title}</Link>
                </h2>
                <p className="featured-post-excerpt">{featured.excerpt}</p>
                <Link
                  href={`/blog/${featured.id}`}
                  className="featured-post-link"
                >
                  Read More →
                </Link>
              </div>
            </div>
          )}

          <div className="blog-grid">
            {rest.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-card-image">
                  <img
                    src={`/images/blog/${post.featuredImage.replace(/^\//, "")}`}
                    alt={post.title}
                    loading="lazy"
                  />
                </div>
                <div className="blog-card-content">
                  <div className="blog-card-meta">
                    <span className="blog-date">{post.date}</span>
                    <span className="blog-category">{post.category}</span>
                  </div>
                  <h2>
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </h2>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <Link href={`/blog/${post.id}`} className="blog-read-more">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Space?</h2>
          <p>Get in touch with our team to start your design journey.</p>
          <Link href="/contact" className="cta-button cta-button-primary">
            Contact Us
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4>DeFlo & Co</h4>
            <p>
              Award-winning interior design studio specializing in personalized
              design solutions.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/our-team">Our Team</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <ul>
              <li>
                <a href="https://www.instagram.com/defloandco/" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.pinterest.com/defloandco/" target="_blank" rel="noopener noreferrer">
                  Pinterest
                </a>
              </li>
              <li>
                <a
                  href="https://www.houzz.com/professionals/interior-designers-and-decorators/defloandco-pfvwus-pf~1674774274/__public" target="_blank" rel="noopener noreferrer"
                >
                  Houzz
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <p>
              Email: <a href="mailto:hello@defloandco.com">hello@defloandco.com</a>
            </p>
            <p>Based in Los Angeles, CA</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 DeFlo & Co. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
