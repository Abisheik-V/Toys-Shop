import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const SpaceToys = () => {
  const [navOpen, setNavOpen] = useState(false)

  const handleAddToCart = (product) => {
    try {
      const existing = localStorage.getItem('cartItems')
      const parsed = existing ? JSON.parse(existing) : []

      const updated = (() => {
        const found = parsed.find((item) => item.id === product.id)
        if (found) {
          return parsed.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          )
        }
        return [...parsed, { ...product, qty: 1 }]
      })()

      localStorage.setItem('cartItems', JSON.stringify(updated))
      alert('Added to cart')
    } catch (e) {
      console.error('Failed to add to cart', e)
    }
  }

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

      <main id="space-toys">
        <section className="ts-section">
          <div className="ts-container">
            <div className="ts-section-header">
              <h1>Space Adventure Toys</h1>
              <p>Rockets, planets, and astronauts to launch your kid's imagination into orbit.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/713WGpZXHUL.jpg"
                  alt="Space Explorer Rocket"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Space Explorer Rocket</h3>
                <p>Light-up rocket with boosters and countdown sounds for epic launches.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 4–8 years · Includes launch pad</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$39.99</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'space-rocket', name: 'Space Explorer Rocket', price: 39.99 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/71zospf3IXL.jpg"
                  alt="Glow-in-the-Dark Solar System"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Glow Solar System Set</h3>
                <p>Hang planets and stars from the ceiling for a glowing galaxy bedroom.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 5–10 years · 20+ pieces</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$22.50</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'space-solar-system', name: 'Glow Solar System Set', price: 22.5 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/71nC9YJF+FS.jpg"
                  alt="Astronaut Figurine Playset"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Astronaut & Rover Playset</h3>
                <p>Mini astronauts, rover, and flags for imaginative moon missions.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 4–9 years · 12 accessories</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$28.30</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'space-rover-set', name: 'Astronaut & Rover Playset', price: 28.3 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="ts-section ts-section-alt">
          <div className="ts-container">
            <div className="ts-section-header">
              <h2>Learn About Space</h2>
              <p>Combine fun playtime with facts about our solar system and beyond.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Planets & Orbits</h3>
                <p>Help kids understand how planets move and where we are in space.</p>
              </article>
              <article className="ts-collection-card">
                <h3>STEM Learning</h3>
                <p>Introduce basic astronomy concepts in a playful, age-appropriate way.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Inspire Big Dreams</h3>
                <p>Encourage curious minds to dream about being astronauts and scientists.</p>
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

export default SpaceToys;

