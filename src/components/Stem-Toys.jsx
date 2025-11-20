import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const StemToys = () => {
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

      <main id="stem-toys">
        <section className="ts-section">
          <div className="ts-container">
            <div className="ts-section-header">
              <h1>STEM & Strategy Toys (8+ Years)</h1>
              <p>Engaging kits and games that blend fun with science, technology, engineering, and math.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/816bCkN8MxL._AC_UF1000,1000_QL80_.jpg"
                  alt="Build-Your-Own Robot Kit"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Build-Your-Own Robot Kit</h3>
                <p>Assemble and program a friendly robot with simple coding blocks.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 8+ years · USB rechargeable</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$54.99</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'stem-robot-kit', name: 'Build-Your-Own Robot Kit', price: 54.99 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/81nmBWjNl5L.jpg"
                  alt="Electronics Circuit Lab"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Electronics Circuit Lab</h3>
                <p>Snap-together components to learn about circuits, lights, and sounds.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 9+ years · 40+ projects</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$38.75</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'stem-circuit-lab', name: 'Electronics Circuit Lab', price: 38.75 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/81BTIj5ux0L.jpg"
                  alt="Strategy Board Game"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Galaxy Strategy Board Game</h3>
                <p>Plan moves, manage resources, and outsmart opponents in a galactic quest.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 10+ years · 2–4 players</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$32.40</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'stem-galaxy-game', name: 'Galaxy Strategy Board Game', price: 32.4 })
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
              <h2>Why STEM Toys Matter</h2>
              <p>STEM & strategy toys build real-world skills while kids are busy having fun.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Critical Thinking</h3>
                <p>Puzzles and projects that encourage problem-solving and experimentation.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Future Skills</h3>
                <p>Early exposure to robotics, circuits, and logical thinking.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Family Play</h3>
                <p>Many STEM games are perfect for family game nights and teamwork.</p>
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

export default StemToys;

