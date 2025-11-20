import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const Contact = () => {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <div className="toy-store">
      <header className="ts-navbar">
        <div className="ts-container ts-navbar-inner">
          <div className="ts-logo">ToyWorld</div>
          <button
            className="ts-nav-toggle"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={`ts-nav-links ${navOpen ? 'ts-nav-links-open' : ''}`}>
            <Link to="/home">Home</Link>
            <Link to="/collections">Collections</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/login">Login</Link>
          </nav>
          <div className={`ts-nav-actions ${navOpen ? 'ts-nav-actions-open' : ''}`}></div>
        </div>
      </header>

      <main id="contact">
        <section className="ts-section ts-section-alt">
          <div className="ts-container ts-contact-grid">
            <div>
              <h2>Need Help Finding the Perfect Toy?</h2>
              <p>
                Send us a message and our team will help you choose age-appropriate
                toys for your little one.
              </p>
              <div className="ts-contact-details">
                <p><strong>Email:</strong> support@toyworld.store</p>
                <p><strong>Phone:</strong> +91-98765-43210</p>
                <p><strong>Hours:</strong> Mon–Sat, 10am–7pm</p>
              </div>
            </div>
            <form className="ts-contact-form">
              <div className="ts-form-row">
                <input type="text" placeholder="Your name" required />
                <input type="email" placeholder="Your email" required />
              </div>
              <select required>
                <option value="">Select age group</option>
                <option value="0-3">0–3 years</option>
                <option value="4-7">4–7 years</option>
                <option value="8+">8+ years</option>
              </select>
              <textarea rows="3" placeholder="Tell us what you are looking for"></textarea>
              <button type="submit" className="ts-btn ts-btn-primary ts-full-width">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="ts-footer">
        <div className="ts-container ts-footer-grid">
          <div>
            <h3 className="ts-logo">ToyWorld</h3>
            <p>
              Your one-stop shop for joyful, safe, and educational toys that
              inspire imagination.
            </p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a href="#new-arrivals">New Arrivals</a></li>
              <li><a href="#collections">By Age</a></li>
              <li><a href="#collections">STEM Toys</a></li>
              <li><a href="#collections">Plush & Dolls</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Support</a></li>
              <li><a href="#">Shipping & Returns</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4>Newsletter</h4>
            <p>Get offers and toy ideas in your inbox.</p>
            <div className="ts-footer-newsletter">
              <input type="email" placeholder="Enter your email" />
              <button className="ts-btn ts-btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="ts-footer-bottom">
          <div className="ts-container ts-footer-bottom-inner">
            <span>© {new Date().getFullYear()} ToyWorld. All rights reserved.</span>
            <span>Made with ❤️ for happy kids.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;

