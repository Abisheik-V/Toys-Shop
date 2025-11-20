import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'aos/dist/aos.css'
import '../assets/style/style.css'

const Index = () => {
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

      <main id="home">
        <section className="ts-hero">
          <div className="ts-container ts-hero-grid">
            <div className="ts-hero-copy">
              <p className="ts-eyebrow">Kids • Fun • Imagination</p>
              <h1>Discover Magical Toys for Every Adventure</h1>
              <p className="ts-hero-subtitle">
                From cuddly friends to smart learning kits, find the perfect toys
                to spark creativity and smiles.
              </p>
              <div className="ts-hero-actions">
                <button Link to="/collections" className="ts-btn ts-btn-primary">Shop Now</button>
                <button Link to="/collections" className="ts-btn ts-btn-ghost">Browse Collections</button>
              </div>
              <div className="ts-hero-stats">
                <div>
                  <span className="ts-stat-number">2k+</span>
                  <span className="ts-stat-label">Happy Parents</span>
                </div>
                <div>
                  <span className="ts-stat-number">1.5k+</span>
                  <span className="ts-stat-label">Quality Toys</span>
                </div>
                <div>
                  <span className="ts-stat-number">4.9★</span>
                  <span className="ts-stat-label">Average Rating</span>
                </div>
              </div>
            </div>
            <div className="ts-hero-visual">
              <div className="ts-hero-card ts-hero-card-main">
                <h3>Featured: Rainbow Blocks Set</h3>
                <p>Colorful building blocks that grow with your child.</p>
                <span className="ts-price">$29.99</span>
              </div>
              <div className="ts-hero-card ts-hero-card-secondary">
                <h4>Soft Teddy Collection</h4>
                <p>Lovable plush toys for all ages.</p>
              </div>
              <div className="ts-hero-badges">
                <span>Free shipping over $50</span>
                <span>Secure payments</span>
              </div>
            </div>
          </div>
        </section>

        <section id="new-arrivals" className="ts-section">
          <div className="ts-container">
            <div className="ts-section-header">
              <h2>New Arrivals</h2>
              <p>Fresh toys added this week. Limited stock, grab them fast!</p>
            </div>
            <div className="ts-grid ts-grid-4">
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/713WGpZXHUL.jpg"
                  alt="Space Explorer Rocket toy"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Space Explorer Rocket</h3>
                <p>Launch your little astronaut into endless adventures.</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span className="ts-price">$39.99</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'home-rocket', name: 'Space Explorer Rocket', price: 39.99 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/712RyLLaZCL.jpg"
                  alt="Musical Piano Mat toy"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Musical Piano Mat</h3>
                <p>Step, play, and dance with interactive sounds.</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span className="ts-price">$24.50</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'home-piano', name: 'Musical Piano Mat', price: 24.5 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/81nsGNezWsL.jpg"
                  alt="Dinosaur Puzzle Set toy"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>Dinosaur Puzzle Set</h3>
                <p>Develop problem-solving with dino-shaped puzzles.</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span className="ts-price">$18.00</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'home-dino-puzzle', name: 'Dinosaur Puzzle Set', price: 18.0 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
              <article className="ts-card">
                <img
                  src="https://m.media-amazon.com/images/I/81JfL4somEL.jpg"
                  alt="STEM Robot Kit toy"
                  style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '0.75rem' }}
                />
                <h3>STEM Robot Kit</h3>
                <p>Build and program your first friendly robot.</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span className="ts-price">$49.99</span>
                  <button
                    className="ts-btn ts-btn-primary"
                    type="button"
                    onClick={() =>
                      handleAddToCart({ id: 'home-stem-robot', name: 'STEM Robot Kit', price: 49.99 })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="collections" className="ts-section ts-section-alt">
          <div className="ts-container">
            <div className="ts-section-header">
              <h2>Shop by Collection</h2>
              <p>Curated groups of toys for every age and interest.</p>
            </div>
            <div className="ts-grid ts-grid-3">
              <article className="ts-collection-card">
                <h3>0–3 Years</h3>
                <p>Soft, safe, and sensory toys for tiny explorers.</p>
                <button className="ts-link-btn">View Baby Toys →</button>
              </article>
              <article className="ts-collection-card">
                <h3>4–7 Years</h3>
                <p>Creative playsets, puzzles, and characters.</p>
                <button className="ts-link-btn">View Kids Toys →</button>
              </article>
              <article className="ts-collection-card">
                <h3>8+ Years</h3>
                <p>STEM kits, strategy games, and collectibles.</p>
                <button className="ts-link-btn">View Big Kids →</button>
              </article>
            </div>
          </div>
        </section>

        <section id="about" className="ts-section">
          <div className="ts-container ts-about-grid">
            <div>
              <h2>Why Parents Love ToyWorld</h2>
              <p>
                We carefully select safe, durable, and development-focused toys
                that kids adore and parents trust.
              </p>
              <ul className="ts-list">
                <li>Premium quality and safety-tested materials</li>
                <li>Educational toys recommended by educators</li>
                <li>Easy returns and friendly support</li>
              </ul>
            </div>
            <div className="ts-testimonials">
              <h3>What parents say</h3>
              <blockquote>
                “My kids absolutely love the STEM kits. Learning has never been
                this fun!”
                <span>— Ayesha, Mom of 2</span>
              </blockquote>
              <blockquote>
                “Great quality toys and super fast delivery. Highly
                recommended!”
                <span>— Rahul, Dad of 1</span>
              </blockquote>
            </div>
          </div>
        </section>

        <section id="contact" className="ts-section ts-section-alt">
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

export default Index;

