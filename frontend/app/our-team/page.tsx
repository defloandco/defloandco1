import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Our Team",
};

export default function OurTeamPage() {
  return (
    <>
      <section className="team-hero">
        <img
          data-src="/images/pages/our_team/team-banner.jpg"
          alt="DeFlo & Co Team"
          className="team-hero-image lazy-load"
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600'%3E%3C/svg%3E"
        />
        <div className="team-hero-overlay"></div>
        <div className="team-hero-content">
          <h1>Our Team</h1>
          <p>Meet the visionaries behind DeFlo & Co</p>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <div className="team-member">
            <div className="team-member-image">
              <img
                src="/images/pages/our_team/sarah-deflorio.jpg"
                alt="Sarah DeFlorio - Creative Director"
                loading="lazy"
              />
            </div>
            <div className="team-member-content">
              <h2>Sarah DeFlorio</h2>
              <h3>Creative Director</h3>
              <p>
                Sarah's journey in design began with her studies in architecture,
                where she developed a deep appreciation for spatial relationships
                and the profound impact of thoughtful design on human
                experience. Her travels through Europe exposed her to centuries
                of craftsmanship and timeless design principles that continue to
                influence her work today.
              </p>
              <p>
                As Creative Director, Sarah brings a unique blend of
                architectural precision and artistic vision to every project.
                Her philosophy centers on creating spaces that not only reflect
                current aesthetics but also possess the timeless quality to
                evolve gracefully with her clients' lives. She believes that
                true luxury lies in the details - from the perfect proportion of
                a room to the careful selection of each material and finish.
              </p>
              <p>
                Sarah's approach is deeply collaborative, working closely with
                clients to understand their stories, dreams, and aspirations.
                This personal connection allows her to translate abstract
                concepts into tangible, beautiful spaces that feel both
                sophisticated and intimately personal.
              </p>
              <blockquote>
                "Design is not just about creating beautiful spaces; it's about
                crafting environments that enhance the way we live, work, and
                connect with one another."
              </blockquote>
              <p>
                Sarah's design philosophy is rooted in the belief that every
                space should tell a story. Her meticulous attention to detail
                and commitment to quality ensures that each project becomes a
                lasting legacy for her clients.
              </p>
            </div>
          </div>

          <div className="team-member">
            <div className="team-member-image">
              <img
                src="/images/pages/our_team/jeff-deflorio.jpg"
                alt="Jeff DeFlorio - Design Partner"
                loading="lazy"
              />
            </div>
            <div className="team-member-content">
              <h2>Jeff DeFlorio</h2>
              <h3>Design Partner</h3>
              <p>
                Jeff's extensive background in construction and project
                management brings a unique perspective to the design process.
                Having worked on projects across the globe, from intimate
                residential spaces to large-scale commercial developments, he
                understands the intricate balance between creative vision and
                practical execution.
              </p>
              <p>
                His travels and diverse cultural experiences have shaped his
                understanding of how different societies approach space, light,
                and functionality. This global perspective allows him to bring
                innovative solutions and fresh ideas to every project, always
                with an eye toward sustainability and long-term value.
              </p>
              <p>
                As Design Partner, Jeff ensures that every creative concept can
                be successfully realized, managing complex timelines,
                coordinating with skilled craftsmen, and maintaining the
                highest standards of quality throughout the construction
                process. His technical expertise combined with his artistic
                sensibilities makes him an invaluable part of the DeFlo & Co
                team.
              </p>
              <blockquote>
                "Great design happens when creative vision meets flawless
                execution. Every project is an opportunity to push boundaries
                while honoring timeless principles."
              </blockquote>
              <p>
                Jeff's global experience and technical expertise ensure that
                every DeFlo & Co project is executed with precision, innovation,
                and an unwavering commitment to excellence.
              </p>
            </div>
          </div>

          <div className="team-partnership">
            <h2>Together, We Create Magic</h2>
            <p>
              Sarah and Jeff's partnership represents the perfect fusion of
              creative vision and technical mastery. Together, they have built
              DeFlo & Co into a studio known for creating interiors that are not
              just beautiful, but deeply meaningful and expertly crafted.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Let's Create Together</h2>
          <p>Ready to transform your space? Get in touch with our team.</p>
          <Link href="#contactForm" className="cta-button cta-button-primary">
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
              <a
                href="https://www.facebook.com/people/Deflo-Co/" target="_blank" rel="noopener noreferrer"
              >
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

      <Script id="team-lazy" strategy="afterInteractive">
        {`
          if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  const img = entry.target;
                  if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                  }
                  observer.unobserve(img);
                }
              });
            });
            document.querySelectorAll('img.lazy-load').forEach(img => imageObserver.observe(img));
          }
        `}
      </Script>
    </>
  );
}
