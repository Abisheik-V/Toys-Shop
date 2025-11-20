import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const Collections = () => {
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

      <main id="collections">
        <section className="ts-section">
          <div className="ts-container">
            <div className="ts-section-header">
              <h1>Shop by Collections</h1>
              <p>Discover curated toy collections for every age, interest, and play style.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Baby & Toddler (0–3)</h3>
                <p>Soft, sensory, and safe toys to support early development.</p>
                <ul className="ts-list">
                  <li>Rattles & teethers</li>
                  <li>Plush friends</li>
                  <li>Activity gyms</li>
                </ul>
                <Link to="/baby-collection" className="ts-link-btn">Explore Baby Collection →</Link>
              </article>

              <article className="ts-collection-card">
                <h3>Creative Play (4–7)</h3>
                <p>Build imagination with blocks, art kits, and role-play sets.</p>
                <ul className="ts-list">
                  <li>Building blocks & bricks</li>
                  <li>Art & craft kits</li>
                  <li>Dress-up & pretend play</li>
                </ul>
                <Link to="/creative-toys" className="ts-link-btn">Explore Creative Toys →</Link>
              </article>

              <article className="ts-collection-card">
                <h3>STEM & Strategy (8+)</h3>
                <p>Challenge curious minds with coding kits, robots, and games.</p>
                <ul className="ts-list">
                  <li>Robotics & coding kits</li>
                  <li>Science experiments</li>
                  <li>Board & strategy games</li>
                </ul>
                <Link to="/stem-toys" className="ts-link-btn">Explore STEM Toys →</Link>
              </article>
            </div>
          </div>
        </section>

        <section className="ts-section ts-section-alt">
          <div className="ts-container">
            <div className="ts-section-header">
              <h2>Featured Themes</h2>
              <p>Hand-picked themes that make gifting and playtime simple.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Space Adventures</h3>
                <p>Rockets, planets, and astronauts for little explorers.</p>
                <Link to="/space-toys" className="ts-link-btn">View Space Toys →</Link>
              </article>
              <article className="ts-collection-card">
                <h3>Dino World</h3>
                <p>Puzzles, figures, and playsets for dinosaur lovers.</p>
                <Link to="/dino-toys" className="ts-link-btn">View Dino Toys →</Link>
              </article>
              <article className="ts-collection-card">
                <h3>Cozy Plush Corner</h3>
                <p>The softest teddies, bunnies, and cuddly friends.</p>
                <Link to="/plush-collections" className="ts-link-btn">View Plush Collection →</Link>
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

export default Collections;

