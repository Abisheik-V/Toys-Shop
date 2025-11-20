import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const CreativeToys = () => {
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

      <main id="creative-toys">
        <section className="ts-section">
          <div className="ts-container">
            <div className="ts-section-header">
              <h1>Creative Toys (4–7 Years)</h1>
              <p>Inspire imagination with art kits, building sets, and pretend play toys.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/71plQjiDlEL._AC_UF1000,1000_QL80_.jpg"
                  alt="Deluxe Art & Craft Set"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Deluxe Art & Craft Set</h3>
                <p>Stickers, crayons, paints, and more for hours of creative fun.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 4–8 years · 80+ pieces</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$29.90</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'creative-art-set', name: 'Deluxe Art & Craft Set', price: 29.9 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/71scmCnELML._AC_UF1000,1000_QL80_.jpg"
                  alt="Rainbow Wooden Blocks"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Rainbow Wooden Blocks</h3>
                <p>Colorful blocks for stacking, sorting, and storytelling builds.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 3–7 years · 36 pieces</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$24.00</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'creative-blocks', name: 'Rainbow Wooden Blocks', price: 24.0 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/71MARwkBdqL.jpg"
                  alt="Pretend Play Kitchen Set"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Pretend Play Kitchen Set</h3>
                <p>Mini kitchen setup with utensils and food pieces for role-play fun.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 3–7 years · 20+ accessories</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$42.50</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'creative-kitchen', name: 'Pretend Play Kitchen Set', price: 42.5 })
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
              <h2>Benefits of Creative Play</h2>
              <p>Creative toys help kids express themselves, solve problems, and build confidence.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Imagination</h3>
                <p>Open-ended play encourages kids to invent their own stories and worlds.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Fine Motor Skills</h3>
                <p>Cutting, coloring, and constructing strengthen hand control and coordination.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Confidence</h3>
                <p>Completing projects gives kids a sense of pride in what they create.</p>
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

export default CreativeToys;

