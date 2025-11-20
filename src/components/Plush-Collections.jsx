import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const PlushCollections = () => {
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

      <main id="plush-collections">
        <section className="ts-section">
          <div className="ts-container">
            <div className="ts-section-header">
              <h1>Cozy Plush Collections</h1>
              <p>The softest teddies, bunnies, and plush friends for every cuddle moment.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/71IihB1B3uL.jpg"
                  alt="Cuddly Bear Plush"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Cuddly Bear Plush</h3>
                <p>Ultra-soft teddy bear that makes the perfect bedtime companion.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 1+ years · Machine washable</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$16.50</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'plush-bear', name: 'Cuddly Bear Plush', price: 16.5 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/81gkmWhuvjL.jpg"
                  alt="Bunny Plush Family"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Bunny Plush Family</h3>
                <p>A family of bunnies in different sizes for imaginative, cozy play.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 2+ years · Set of 3</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$24.80</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'plush-bunny-family', name: 'Bunny Plush Family', price: 24.8 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/61k62lIOnWL._AC_UF1000,1000_QL80_.jpg"
                  alt="Animal Friends Pillow Set"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Animal Friends Pillow Set</h3>
                <p>Plush pillows shaped like friendly animals for reading and nap time.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 3+ years · 2-piece set</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$32.90</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'plush-pillows', name: 'Animal Friends Pillow Set', price: 32.9 })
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
              <h2>Why Kids Love Plush Toys</h2>
              <p>Soft friends that provide comfort, companionship, and endless stories.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Comfort & Security</h3>
                <p>Plush toys help little ones feel safe during sleep and new experiences.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Role-Play Fun</h3>
                <p>Kids practice empathy by caring for their plush friends.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Perfect Gifts</h3>
                <p>Timeless presents for birthdays, holidays, and special milestones.</p>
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

export default PlushCollections;

