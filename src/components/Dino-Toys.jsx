import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const DinoToys = () => {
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

      <main id="dino-toys">
        <section className="ts-section">
          <div className="ts-container">
            <div className="ts-section-header">
              <h1>Dino World Toys</h1>
              <p>Roaring dinosaurs, fossils, and playsets for little paleontologists.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/81oaBopxQhL._AC_UF1000,1000_QL80_.jpg"
                  alt="Dinosaur Figurine Pack"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Dinosaur Figurine Pack</h3>
                <p>Set of realistic dinos for story-based play and dino battles.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 3–8 years · 10 dinosaurs</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$26.40</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'dino-figurines', name: 'Dinosaur Figurine Pack', price: 26.4 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/81nsGNezWsL.jpg"
                  alt="Dinosaur Puzzle Set"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Dinosaur Puzzle Set</h3>
                <p>Colorful dino-shaped puzzles to boost problem-solving skills.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 4–9 years · 48-piece set</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$18.00</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'dino-puzzle', name: 'Dinosaur Puzzle Set', price: 18.0 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>

              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/81T92ha1vIL._AC_UF1000,1000_QL80_.jpg"
                  alt="Dino Dig Fossil Kit"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Dino Dig Fossil Kit</h3>
                <p>Excavate hidden dino bones and assemble your own skeleton model.</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Age: 6–10 years · Includes tools</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span className="ts-price">$29.50</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'dino-dig-kit', name: 'Dino Dig Fossil Kit', price: 29.5 })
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
              <h2>Discover the Dino Era</h2>
              <p>Use play to explore different species, habitats, and prehistoric times.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>Dino Facts</h3>
                <p>Learn fun facts about T-Rex, Triceratops, and many more.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Hands-On Learning</h3>
                <p>Dig kits and puzzles make history and science feel real.</p>
              </article>
              <article className="ts-collection-card">
                <h3>Imaginative Stories</h3>
                <p>Create epic adventures in jungles, volcanoes, and dino valleys.</p>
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

export default DinoToys;

