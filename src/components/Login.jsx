import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/style/style.css'

const Login = () => {
  const [navOpen, setNavOpen] = useState(false)
  const [mode, setMode] = useState('login') // 'login' or 'signup'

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

      <main id="login">
        <section className="ts-section ts-section-alt">
          <div className="ts-container" style={{ maxWidth: '480px' }}>
            <div className="ts-card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="ts-btn"
                  style={{
                    background: mode === 'login' ? 'linear-gradient(135deg, #ff6b6b, #ffd93d)' : 'transparent',
                    color: mode === 'login' ? '#fff' : '#0f172a',
                    border: mode === 'login' ? 'none' : '1px solid #d1d5db',
                  }}
                  onClick={() => setMode('login')}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="ts-btn"
                  style={{
                    background: mode === 'signup' ? 'linear-gradient(135deg, #ff6b6b, #ffd93d)' : 'transparent',
                    color: mode === 'signup' ? '#fff' : '#0f172a',
                    border: mode === 'signup' ? 'none' : '1px solid #d1d5db',
                  }}
                  onClick={() => setMode('signup')}
                >
                  Sign Up
                </button>
              </div>

              {mode === 'login' ? (
                <>
                  <h2 style={{ marginBottom: '0.75rem', textAlign: 'center' }}>Welcome Back</h2>
                  <p style={{ fontSize: '0.9rem', color: '#6b7280', textAlign: 'center', marginBottom: '1rem' }}>
                    Log in to view your orders, saved toys, and more.
                  </p>
                  <form className="ts-contact-form" style={{ boxShadow: 'none', padding: 0 }}>
                    <input type="email" placeholder="Email" required />
                    <input type="password" placeholder="Password" required />
                    <button type="submit" className="ts-btn ts-btn-primary ts-full-width">
                      Login
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <h2 style={{ marginBottom: '0.75rem', textAlign: 'center' }}>Create an Account</h2>
                  <p style={{ fontSize: '0.9rem', color: '#6b7280', textAlign: 'center', marginBottom: '1rem' }}>
                    Sign up to save wishlists and enjoy faster checkout.
                  </p>
                  <form className="ts-contact-form" style={{ boxShadow: 'none', padding: 0 }}>
                    <input type="text" placeholder="Full Name" required />
                    <input type="email" placeholder="Email" required />
                    <input type="password" placeholder="Password" required />
                    <button type="submit" className="ts-btn ts-btn-primary ts-full-width">
                      Sign Up
                    </button>
                  </form>
                </>
              )}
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

export default Login;

