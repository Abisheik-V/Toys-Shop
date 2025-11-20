import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const Cart = () => {
  const [navOpen, setNavOpen] = useState(false)

  // Internal cart state, hydrated from localStorage if available
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem('cartItems')
      return stored ? JSON.parse(stored) : []
    } catch (e) {
      console.error('Failed to read cart from storage', e)
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('cartItems', JSON.stringify(items))
    } catch (e) {
      console.error('Failed to save cart to storage', e)
    }
  }, [items])

  const handleChangeQty = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: Math.max(1, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  const handleRemove = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  const imageById = {
    // Baby collection
    'baby-rattles': 'https://images.pexels.com/photos/3661394/pexels-photo-3661394.jpeg?auto=compress&cs=tinysrgb&w=600',
    'baby-gym': 'https://images.pexels.com/photos/3932952/pexels-photo-3932952.jpeg?auto=compress&cs=tinysrgb&w=600',
    'baby-rings': 'https://images.pexels.com/photos/3662643/pexels-photo-3662643.jpeg?auto=compress&cs=tinysrgb&w=600',

    // Creative toys
    'creative-art-set': 'https://m.media-amazon.com/images/I/71plQjiDlEL._AC_UF1000,1000_QL80_.jpg',
    'creative-blocks': 'https://m.media-amazon.com/images/I/71scmCnELML._AC_UF1000,1000_QL80_.jpg',
    'creative-kitchen': 'https://m.media-amazon.com/images/I/71MARwkBdqL.jpg',

    // Dino toys
    'dino-figurines': 'https://m.media-amazon.com/images/I/81oaBopxQhL._AC_UF1000,1000_QL80_.jpg',
    'dino-puzzle': 'https://m.media-amazon.com/images/I/81nsGNezWsL.jpg',
    'dino-dig-kit': 'https://m.media-amazon.com/images/I/81T92ha1vIL._AC_UF1000,1000_QL80_.jpg',

    // Plush collection
    'plush-bear': 'https://m.media-amazon.com/images/I/71IihB1B3uL.jpg',
    'plush-bunny-family': 'https://m.media-amazon.com/images/I/81gkmWhuvjL.jpg',
    'plush-pillows': 'https://m.media-amazon.com/images/I/61k62lIOnWL._AC_UF1000,1000_QL80_.jpg',

    // Space toys
    'space-rocket': 'https://m.media-amazon.com/images/I/713WGpZXHUL.jpg',
    'space-solar-system': 'https://m.media-amazon.com/images/I/71zospf3IXL.jpg',
    'space-rover-set': 'https://m.media-amazon.com/images/I/71nC9YJF+FS.jpg',

    // STEM toys
    'stem-robot-kit': 'https://m.media-amazon.com/images/I/816bCkN8MxL._AC_UF1000,1000_QL80_.jpg',
    'stem-circuit-lab': 'https://m.media-amazon.com/images/I/81nmBWjNl5L.jpg',
    'stem-galaxy-game': 'https://m.media-amazon.com/images/I/81BTIj5ux0L.jpg',

    // Index hero/new arrivals
    'home-rocket': 'https://m.media-amazon.com/images/I/713WGpZXHUL.jpg',
    'home-piano': 'https://m.media-amazon.com/images/I/712RyLLaZCL.jpg',
    'home-dino-puzzle': 'https://m.media-amazon.com/images/I/81nsGNezWsL.jpg',
    'home-stem-robot': 'https://m.media-amazon.com/images/I/81JfL4somEL.jpg',

    // New-arrivals page
    'na-rocket': 'https://images.pexels.com/photos/3661391/pexels-photo-3661391.jpeg?auto=compress&cs=tinysrgb&w=600',
    'na-piano': 'https://images.pexels.com/photos/3662665/pexels-photo-3662665.jpeg?auto=compress&cs=tinysrgb&w=600',
    'na-dino-puzzle': 'https://images.pexels.com/photos/918600/pexels-photo-918600.jpeg?auto=compress&cs=tinysrgb&w=600',
    'na-stem-robot': 'https://images.pexels.com/photos/11035638/pexels-photo-11035638.jpeg?auto=compress&cs=tinysrgb&w=600',
    'na-rainbow-blocks': 'https://images.pexels.com/photos/3661194/pexels-photo-3661194.jpeg?auto=compress&cs=tinysrgb&w=600',
    'na-plush-bear': 'https://images.pexels.com/photos/11085641/pexels-photo-11085641.jpeg?auto=compress&cs=tinysrgb&w=600',
    'na-art-box': 'https://images.pexels.com/photos/3661289/pexels-photo-3661289.jpeg?auto=compress&cs=tinysrgb&w=600',
    'na-city-playset': 'https://images.pexels.com/photos/3661353/pexels-photo-3661353.jpeg?auto=compress&cs=tinysrgb&w=600',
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

      <main id="cart">
        <section className="ts-section ts-section-alt">
          <div className="ts-container">
            <div className="ts-section-header" style={{ textAlign: 'left', marginBottom: '1.2rem' }}>
              <h1>Your Cart</h1>
              <p>Review the toys in your cart before checkout.</p>
            </div>

            <div className="ts-grid" style={{ gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '1.75rem' }}>
              <div>
                {items.length === 0 ? (
                  <p style={{ fontSize: '0.95rem', color: '#6b7280' }}>Your cart is empty.</p>
                ) : (
                  items.map((item) => {
                    const imgSrc = item.image || imageById[item.id]
                    return (
                      <article
                        key={item.id}
                        className="ts-card"
                        style={{
                          marginBottom: '1rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                        }}
                      >
                        {imgSrc && (
                          <img
                            src={imgSrc}
                            alt={item.name}
                            style={{
                              width: '72px',
                              height: '72px',
                              objectFit: 'cover',
                              borderRadius: '0.5rem',
                              flexShrink: 0,
                            }}
                          />
                        )}
                        <div style={{ flex: 1 }}>
                          <h3>{item.name}</h3>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              marginTop: '0.35rem',
                            }}
                          >
                            <button
                              type="button"
                              className="ts-btn ts-btn-ghost"
                              onClick={() => handleChangeQty(item.id, -1)}
                            >
                              -
                            </button>
                            <span style={{ minWidth: '1.5rem', textAlign: 'center' }}>{item.qty}</span>
                            <button
                              type="button"
                              className="ts-btn ts-btn-ghost"
                              onClick={() => handleChangeQty(item.id, 1)}
                            >
                              +
                            </button>
                            <button
                              type="button"
                              className="ts-btn ts-btn-outline"
                              onClick={() => handleRemove(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                        <span className="ts-price">${(item.price * item.qty).toFixed(2)}</span>
                      </article>
                    )
                  })
                )}
              </div>

              <aside className="ts-card" style={{ alignSelf: 'flex-start' }}>
                <h3>Order Summary</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem' }}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.9rem', color: '#6b7280' }}>
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <Link to="/checkout">
                  <button
                    type="button"
                    className="ts-btn ts-btn-primary ts-full-width"
                    style={{ marginTop: '1rem' }}
                  >
                    Proceed to Checkout
                  </button>
                </Link>
              </aside>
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

export default Cart;

