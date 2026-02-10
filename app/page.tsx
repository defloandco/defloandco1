import Link from "next/link";
import Script from "next/script";
import { collection, projects, services } from "./lib/data";

function getResponsiveSrc(base: string, width: number) {
  return base.replace(/(\.[a-zA-Z]+)$/, `-${width}w$1`);
}

export const metadata = {
  title: "DeFlo & Co - Interior Design Studio",
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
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
            width={1920}
            height={1080}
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
        <div className="hero-text">
          <div className="hero-text-top">
            <h1>The Art of Interior Design</h1>
            <p>
              We specialize in creating personalized interior designs through a
              multidisciplinary approach, tailored to meet each client's needs.
            </p>
            <Link href="/contact" className="cta-button">
              Let's Create Together
            </Link>
          </div>
        </div>
      </section>

      <section className="featured-projects">
        <div className="container">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => {
              const filename = project.image.replace(/^\//, "");
              const basePath = `/images/pages/index/${filename}`;
              const src800 = `/images/pages/index/${getResponsiveSrc(
                filename,
                800
              )}`;
              const src1200 = `/images/pages/index/${getResponsiveSrc(
                filename,
                1200
              )}`;
              return (
                <Link
                  key={project.id}
                  href={`/project/${project.id}`}
                  className="project-card"
                >
                  <picture>
                    <source
                      srcSet={`${src800} 800w, ${src1200} 1200w`}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <img
                      src={basePath}
                      alt={`${project.title} - Featured interior design project`}
                      loading="lazy"
                      width={600}
                      height={400}
                    />
                  </picture>
                  <div className="project-overlay">
                    <h3>{project.title}</h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <h2>About Our Approach</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                We take a holistic approach, focusing on human-centered
                experiences and meaningful storytelling. Our work highlights the
                transformative impact of thoughtful design, where aesthetics
                meet functionality.
              </p>
            </div>
            <div className="about-image">
              <picture>
                <source
                  srcSet="/images/pages/index/chateau-marmont-about-600w.jpg 600w, /images/pages/index/chateau-marmont-about-1000w.jpg 1000w"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <img
                  src="/images/pages/index/chateau-marmont-about.jpg"
                  alt="Chateau Marmont interior design - Our approach to luxury residential spaces"
                  loading="lazy"
                  width={1000}
                  height={600}
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      <section className="curated-collection">
        <div className="container">
          <h2>The Curated Collection</h2>
          <div className="collection-grid">
            {collection.map((item) => {
              const filename = item.image.replace(/^\//, "");
              const basePath = `/images/pages/index/${filename}`;
              const src500 = `/images/pages/index/${getResponsiveSrc(
                filename,
                500
              )}`;
              const src800 = `/images/pages/index/${getResponsiveSrc(
                filename,
                800
              )}`;
              return (
                <div key={item.title} className="collection-item">
                  <picture>
                    <source
                      srcSet={`${src500} 500w, ${src800} 800w`}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <img
                      src={basePath}
                      alt={`${item.title} - Curated interior design collection`}
                      loading="lazy"
                      width={800}
                      height={600}
                    />
                  </picture>
                  <h3>{item.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="services-column">
              {services.slice(0, 4).map((service) => (
                <div key={service.title} className="service-card">
                  <img
                    src={service.icon}
                    alt={`${service.title} service icon`}
                    className="service-icon"
                    loading="lazy"
                  />
                  <div>
                    <h3>{service.title}</h3>
                    <p>
                      {service.title === "Residential and Commercial Design" &&
                        "Tailored design solutions for homes, new spaces, and commercial projects."}
                      {service.title === "Custom Furniture Design" &&
                        "Unique, handcrafted pieces to perfectly complement your space."}
                      {service.title === "Curb Appeal Enhancements" &&
                        "Transform exteriors for a striking first impression."}
                      {service.title === "Art Curation" &&
                        "Expert selection and placement of art to elevate your interiors."}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="services-column">
              {services.slice(4, 8).map((service) => (
                <div key={service.title} className="service-card">
                  <img
                    src={service.icon}
                    alt={`${service.title} service icon`}
                    className="service-icon"
                    loading="lazy"
                  />
                  <div>
                    <h3>{service.title}</h3>
                    <p>
                      {service.title === "Project Management" &&
                        "From start to finish, we handle every step of the process."}
                      {service.title === "Historical Restorations" &&
                        "Preserving and revitalizing historic details with care and precision."}
                      {service.title === "Space Planning and Renovations" &&
                        "Thoughtful layouts and seamless renovations to maximize functionality and style."}
                      {service.title === "Hardscape Design" &&
                        "Expertly crafted layouts to enhance outdoor areas."}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="services-column">
              {services.slice(8).map((service) => (
                <div key={service.title} className="service-card">
                  <img
                    src={service.icon}
                    alt={`${service.title} service icon`}
                    className="service-icon"
                    loading="lazy"
                  />
                  <div>
                    <h3>{service.title}</h3>
                    <p>
                      {service.title === "Bespoke Environments" &&
                        "Personalized spaces designed to reflect your unique style."}
                      {service.title === "Lighting Design" &&
                        "Expertly designed lighting solutions to enhance ambiance and functionality."}
                      {service.title === "Color Consulting" &&
                        "Professional color guidance to create harmonious and impactful spaces."}
                      {service.title === "Outdoor Space Coordination" &&
                        "Seamless integration of indoor and outdoor living spaces."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Let's Create Together</h2>
          <p>Ready to transform your space? Get in touch with our team.</p>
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
                <Link href="#">Home</Link>
              </li>
              <li>
                <Link href="#">Our Team</Link>
              </li>
              <li>
                <Link href="#">Our Process</Link>
              </li>
              <li>
                <Link href="#">Blog</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="https://www.instagram.com/defloandco/" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href="https://www.facebook.com/people/Deflo-Co/" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="https://www.pinterest.com/defloandco/" target="_blank" rel="noopener noreferrer">
                Pinterest
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <p>
              Email: <a href="mailto:contact@defloandco.com">contact@defloandco.com</a>
            </p>
            <p>&copy; 2024 DeFlo & Co. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Script id="index-video" strategy="afterInteractive">
        {`
          window.addEventListener('load', () => {
            const video = document.querySelector('.hero-video');
            if (video) {
              video.addEventListener('canplay', () => {
                const poster = document.querySelector('.hero-poster');
                if (poster) {
                  poster.style.visibility = 'hidden';
                }
              }, { once: true });

              video.addEventListener('ended', () => {
                const lowResSources = Array.from(video.querySelectorAll('source')).filter(src => src.src.includes('low'));
                lowResSources.forEach(src => src.remove());

                if (!video.querySelector('source[src*="interior-design-firm-portfolio.webm"]:not([src*="low"])')) {
                  const highResSource = document.createElement('source');
                  highResSource.src = '/interior-design-firm-portfolio.webm';
                  highResSource.type = 'video/webm';
                  video.insertBefore(highResSource, video.firstChild);
                }
              }, { once: true });

              setTimeout(() => {
                fetch('/interior-design-firm-portfolio.webm').catch(() => {});
              }, 3000);
            }
          });
        `}
      </Script>
    </>
  );
}
