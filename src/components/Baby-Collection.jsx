import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const BabyCollection = () => {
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

      <main id="baby-collection">
        <section className="ts-section">
          <div className="ts-container">
            <div className="ts-section-header">
              <h1>Baby & Toddler Collection (0–3 Years)</h1>
              <p>Gentle, safe, and sensory-rich toys designed for your little one's earliest adventures.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-card" style={{ padding: '1.25rem' }}>
                <img
                  src="https://m.media-amazon.com/images/I/71aLw-9pIKL._AC_UF894,1000_QL80_.jpg"
                  alt="Soft Animal Rattles for babies"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Soft Animal Rattles</h3>
                <p>Easy-to-hold rattles with gentle sounds that engage baby senses.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 3+ months · Set of 3</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$14.99</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'baby-rattles', name: 'Soft Animal Rattles', price: 14.99 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card" style={{ padding: '1.25rem' }}>
                <img
                  src="https://m.media-amazon.com/images/I/71gzvQ2w0eL.jpg"
                  alt="Baby play gym with hanging toys"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Activity Play Gym</h3>
                <p>Soft mat with hanging toys to support tummy time and reaching skills.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 0–12 months · Machine washable mat</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$39.50</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'baby-gym', name: 'Activity Play Gym', price: 39.5 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card" style={{ padding: '1.25rem' }}>
                <img
                  src="https://m.media-amazon.com/images/I/71Y4tvD1WML._AC_UF350,350_QL80_.jpg"
                  alt="Stacking rings toy for toddlers"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Classic Stacking Rings</h3>
                <p>Colorful rings that help develop fine motor skills and color recognition.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 9–24 months · BPA-free</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$17.20</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'baby-rings', name: 'Classic Stacking Rings', price: 17.2 })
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
              <h2>Why Parents Love Our Baby Toys</h2>
              <p>Each toy in this collection is thoughtfully chosen with safety and development in mind.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Safe Materials</h3>
                <p>BPA-free, non-toxic materials tested to international safety standards.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Sensory-Rich</h3>
                <p>Textures, sounds, and colors that gently stimulate baby senses.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Development-Focused</h3>
                <p>Supports motor skills, hand-eye coordination, and early curiosity.</p>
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

export default BabyCollection;

