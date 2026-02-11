import Link from "next/link";

export const metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>Let's start the conversation about your next project</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-content-wrapper">
            <div className="contact-form-column">
              <form
                className="contact-form"
                id="contactForm"
                action="/send-message"
                method="POST"
              >
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input type="text" id="firstName" name="firstName" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" name="lastName" required />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required />
                </div>

                <div className="form-group">
                  <label htmlFor="projectType">How did you hear about us?</label>
                  <select id="projectType" name="projectType" required>
                    <option value="">Select an option</option>
                    <option value="instagram">Instagram</option>
                    <option value="pinterest">Pinterest</option>
                    <option value="referral">Referral</option>
                    <option value="google">Google Search</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="projectBudget">Project Budget</label>
                  <select id="projectBudget" name="projectBudget">
                    <option value="">Select a range</option>
                    <option value="under-50k">Under $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k-250k">$100,000 - $250,000</option>
                    <option value="250k-500k">$250,000 - $500,000</option>
                    <option value="500k-plus">$500,000+</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Details</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell us about your project, your vision, and any specific requirements you have in mind..."
                  ></textarea>
                </div>

                <button type="submit" className="form-submit">
                  Send Message
                </button>
              </form>
            </div>

            <div className="contact-info-column">
              <div className="contact-block">
                <h2>Start Your Design Journey</h2>
                <p>
                  Ready to transform your space? We'd love to hear about your
                  project and discuss how we can bring your vision to life.
                  Whether you're planning a residential renovation, commercial
                  space, or new construction, let's explore the possibilities
                  together.
                </p>
              </div>

              <div className="contact-block">
                <h3 className="contact-subheading">Get in Touch</h3>

                <div className="contact-detail">
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:hello@defloandco.com">hello@defloandco.com</a>
                  </p>
                </div>

                <div className="contact-detail">
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+15551234567">+1 (555) 123-4567</a>
                  </p>
                </div>

                <div className="contact-detail">
                  <h4>Studio</h4>
                  <p>
                    123 Design Avenue
                    <br />
                    Los Angeles, CA 90210
                    <br />
                    United States
                  </p>
                </div>

                <div className="contact-detail">
                  <h4>Follow Us</h4>
                  <div className="contact-social">
                    <a
                      href="https://www.instagram.com/defloandco/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://www.pinterest.com/defloandco/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pinterest
                    </a>
                    <a
                      href="https://www.linkedin.com/company/defloandco/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-block">
                <h3 className="contact-subheading">Office Hours</h3>
                <div className="office-hours">
                  <div className="hours-item">
                    <p>
                      <strong>Monday - Friday</strong>
                      <br />
                      9:00 AM - 6:00 PM
                    </p>
                  </div>
                  <div className="hours-item">
                    <p>
                      <strong>Saturday</strong>
                      <br />
                      By Appointment
                    </p>
                  </div>
                </div>
                <p className="response-time">
                  We typically respond to all inquiries within 24 hours
                </p>
              </div>
            </div>
          </div>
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
              Email: <a href="mailto:hello@defloandco.com">hello@defloandco.com</a>
            </p>
            <p>&copy; 2024 DeFlo & Co. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
