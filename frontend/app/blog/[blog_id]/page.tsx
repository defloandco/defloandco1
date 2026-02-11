import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "../../lib/data";
import { getBlogPostById } from "../../lib/content";

type PageProps = {
  params: Promise<{ blog_id: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ blog_id: post.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { blog_id } = await params;
  const post = getBlogPostById(blog_id);
  if (!post) {
    return { title: "Blog Post" };
  }
  return { title: post.title };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { blog_id } = await params;
  const post = getBlogPostById(blog_id);
  if (!post) {
    notFound();
  }

  return (
    <>
      <section className="blog-post-hero">
        <img
          src={`/images/blog/${post.featuredImage.replace(/^\//, "")}`}
          alt={post.title}
          className="blog-post-hero-image"
        />
        <div className="blog-post-hero-overlay"></div>
        <div className="blog-post-hero-content">
          <h1>{post.title}</h1>
          <div className="blog-post-meta">
            <span className="blog-post-date">{post.date}</span>
            <span className="blog-post-category">{post.category}</span>
            <span className="blog-post-author">By {post.author}</span>
          </div>
        </div>
      </section>

      <section className="blog-post-section">
        <div className="container blog-post-container">
          {post.tableOfContents?.length > 0 && (
            <aside className="blog-table-of-contents">
              <h3>Table of Contents</h3>
              <ul>
                {post.tableOfContents.map((item) => (
                  <li key={item.anchor}>
                    <a href={`#${item.anchor}`}>{item.title}</a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <article
            className="blog-post-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>

      <section className="blog-related-section">
        <div className="container">
          <h2>More Stories</h2>
          <div className="blog-related-grid">
            {blogPosts
              .filter((postItem) => postItem.id !== post.id)
              .map((postItem) => (
                <article key={postItem.id} className="blog-related-card">
                  <div className="blog-related-image">
                    <img
                      src={`/images/blog/${postItem.featuredImage.replace(
                        /^\//,
                        ""
                      )}`}
                      alt={postItem.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="blog-related-content">
                    <h3>
                      <Link href={`/blog/${postItem.id}`}>{postItem.title}</Link>
                    </h3>
                    <p>{postItem.excerpt}</p>
                    <Link
                      href={`/blog/${postItem.id}`}
                      className="blog-related-link"
                    >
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
