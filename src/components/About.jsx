import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const About = () => {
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

      <main id="about">
        <section className="ts-section">
          <div className="ts-container ts-about-grid">
            <div>
              <h2>Our Story</h2>
              <p>
                ToyWorld was started by parents and educators who believe that play is one of the
                most powerful ways children learn about the world.
              </p>
              <p>
                From a small neighborhood shop to an online destination, we’ve always focused on
                toys that are safe, durable, and spark real imagination.
              </p>
            </div>
            <div className="ts-testimonials">
              <h3>What We Care About</h3>
              <blockquote>
                "We pick toys we’d happily give to our own kids—no shortcuts on safety or joy."
                <span>— ToyWorld Team</span>
              </blockquote>
              <blockquote>
                "Every collection is curated to balance fun, learning, and lasting memories."
                <span>— Curators & Educators</span>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="ts-section ts-section-alt">
          <div className="ts-container">
            <div className="ts-section-header">
              <h2>Our Values</h2>
              <p>Three pillars guide every toy we bring into ToyWorld.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Safety First</h3>
                <p>
                  All toys go through strict quality checks and meet international safety standards
                  for children.
                </p>
              </article>
              <article className="ts-collection-card">
                <h3>Learning Through Play</h3>
                <p>
                  We prioritize toys that build creativity, critical thinking, and real-world
                  skills.
                </p>
              </article>
              <article className="ts-collection-card">
                <h3>Joy for Families</h3>
                <p>
                  Our goal is to help families make warm memories through shared play and stories.
                </p>
              </article>
            </div>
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

export default About;

