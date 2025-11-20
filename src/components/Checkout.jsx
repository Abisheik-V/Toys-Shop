import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/style.css';

const Checkout = () => {
  const [navOpen, setNavOpen] = useState(false);

  const [cartItems, setCartItems] = useState([]);
  const [step, setStep] = useState(1); // 1: Address, 2: Review, 3: Payment
  const [shipping, setShipping] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });
  const [payment, setPayment] = useState({
    method: 'card',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });
  const [touched, setTouched] = useState({});
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    try {
      const stored = localStorage.getItem('cartItems');
      const parsed = stored ? JSON.parse(stored) : [];
      setCartItems(parsed);
    } catch (e) {
      console.error('Failed to load cart for checkout', e);
      setCartItems([]);
    }
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );
  const shippingFee = subtotal > 0 ? 4.99 : 0;
  const total = subtotal + shippingFee;

  const handleShippingChange = (field, value) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
  };

  const handlePaymentChange = (field, value) => {
    setPayment((prev) => ({ ...prev, [field]: value }));
  };

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const requiredFields = ['name', 'email', 'phone', 'address', 'city', 'pincode'];

  const errors = {};
  requiredFields.forEach((field) => {
    if (!shipping[field]) {
      errors[field] = 'Required';
    }
  });

  if (payment.method === 'card') {
    if (!payment.cardNumber || payment.cardNumber.replace(/\s+/g, '').length < 12) {
      errors.cardNumber = 'Enter a valid card number';
    }
    if (!payment.cardName) {
      errors.cardName = 'Cardholder name required';
    }
    if (!payment.expiry) {
      errors.expiry = 'Expiry required';
    }
    if (!payment.cvv || payment.cvv.length < 3) {
      errors.cvv = 'CVV required';
    }
  }

  const isFormValid = Object.keys(errors).length === 0 && cartItems.length > 0;

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const allFields = [...requiredFields];
    if (payment.method === 'card') {
      allFields.push('cardNumber', 'cardName', 'expiry', 'cvv');
    }
    const touchedObj = {};
    allFields.forEach((f) => {
      touchedObj[f] = true;
    });
    setTouched((prev) => ({ ...prev, ...touchedObj }));

    if (!isFormValid) return;

    // Capture a snapshot of the order before we clear the cart
    setOrderSummary({
      items: cartItems,
      subtotal,
      shippingFee,
      total,
      shipping,
    });

    setPlacingOrder(true);
    setTimeout(() => {
      try {
        localStorage.removeItem('cartItems');
      } catch (e) {
        console.error('Failed to clear cart after order', e);
      }
      setPlacingOrder(false);
      setOrderPlaced(true);
      setCartItems([]);

      setTimeout(() => {
        navigate('/home');
      }, 2000);
    }, 1200);
  };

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

      <main id="checkout">
        <section className="ts-section ts-section-alt">
          <div className="ts-container">
            <div
              className="ts-section-header"
              style={{ textAlign: 'left', marginBottom: '1.5rem' }}
            >
              <h1>Checkout</h1>
              <p>
                {step === 1 && 'Add your delivery details to get your toys to the right place.'}
                {step === 2 && 'Review your items and delivery information before you pay.'}
                {step === 3 && 'Choose a payment method and place your order securely.'}
              </p>
            </div>

            {cartItems.length === 0 && !orderPlaced && (
              <p
                style={{
                  fontSize: '0.95rem',
                  color: '#6b7280',
                  marginBottom: '1rem',
                }}
              >
                Your cart is empty. <Link to="/home">Continue shopping</Link>
              </p>
            )}

            {orderPlaced && (
              <div
                className="ts-card"
                style={{ marginBottom: '1.25rem', borderLeft: '4px solid #22c55e' }}
              >
                <h3>Order placed successfully!</h3>
                <p
                  style={{
                    marginTop: '0.25rem',
                    fontSize: '0.9rem',
                    color: '#16a34a',
                  }}
                >
                  Thank you for shopping with ToyWorld. Redirecting to home...
                </p>
              </div>
            )}

            <div
              className="ts-grid"
              style={{
                gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 2fr)',
                gap: '1.75rem',
              }}
            >
              {/* Left: Step-based form */}
              <form className="ts-card" onSubmit={handlePlaceOrder}>
                {/* Step indicator */}
                <div
                  style={{
                    display: 'flex',
                    gap: '0.5rem',
                    marginBottom: '0.75rem',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}
                >
                  <span
                    style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '999px',
                      background:
                        step === 1 ? 'linear-gradient(135deg, #ff6b6b, #ffd93d)' : '#e5e7eb',
                      color: step === 1 ? '#fff' : '#111827',
                    }}
                  >
                    1. Address
                  </span>
                  <span
                    style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '999px',
                      background:
                        step === 2 ? 'linear-gradient(135deg, #ff6b6b, #ffd93d)' : '#e5e7eb',
                      color: step === 2 ? '#fff' : '#111827',
                    }}
                  >
                    2. Review
                  </span>
                  <span
                    style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '999px',
                      background:
                        step === 3 ? 'linear-gradient(135deg, #ff6b6b, #ffd93d)' : '#e5e7eb',
                      color: step === 3 ? '#fff' : '#111827',
                    }}
                  >
                    3. Payment
                  </span>
                </div>

                {/* Step 1: Shipping details */}
                {step === 1 && (
                  <>
                    <h3>Shipping Details</h3>

                    <div className="ts-form-row" style={{ marginTop: '0.75rem' }}>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={shipping.name}
                        onChange={(e) => handleShippingChange('name', e.target.value)}
                        onBlur={() => markTouched('name')}
                      />
                    </div>
                    {touched.name && errors.name && (
                      <p
                        style={{
                          color: '#dc2626',
                          fontSize: '0.8rem',
                          marginTop: '-0.35rem',
                          marginBottom: '0.4rem',
                        }}
                      >
                        {errors.name}
                      </p>
                    )}

                    <div className="ts-form-row">
                      <input
                        type="email"
                        placeholder="Email"
                        value={shipping.email}
                        onChange={(e) => handleShippingChange('email', e.target.value)}
                        onBlur={() => markTouched('email')}
                      />
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={shipping.phone}
                        onChange={(e) => handleShippingChange('phone', e.target.value)}
                        onBlur={() => markTouched('phone')}
                      />
                    </div>
                    <div className="ts-form-row" style={{ marginTop: '-0.35rem' }}>
                      <div style={{ flex: 1 }}>
                        {touched.email && errors.email && (
                          <p style={{ color: '#dc2626', fontSize: '0.8rem' }}>{errors.email}</p>
                        )}
                      </div>
                      <div style={{ flex: 1 }}>
                        {touched.phone && errors.phone && (
                          <p style={{ color: '#dc2626', fontSize: '0.8rem' }}>{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <textarea
                      rows="3"
                      placeholder="Full Address"
                      value={shipping.address}
                      onChange={(e) => handleShippingChange('address', e.target.value)}
                      onBlur={() => markTouched('address')}
                      style={{ marginTop: '0.75rem' }}
                    />
                    {touched.address && errors.address && (
                      <p style={{ color: '#dc2626', fontSize: '0.8rem', marginTop: '-0.35rem' }}>
                        {errors.address}
                      </p>
                    )}

                    <div className="ts-form-row">
                      <input
                        type="text"
                        placeholder="City"
                        value={shipping.city}
                        onChange={(e) => handleShippingChange('city', e.target.value)}
                        onBlur={() => markTouched('city')}
                      />
                      <input
                        type="text"
                        placeholder="Pincode"
                        value={shipping.pincode}
                        onChange={(e) => handleShippingChange('pincode', e.target.value)}
                        onBlur={() => markTouched('pincode')}
                      />
                    </div>
                    <div className="ts-form-row" style={{ marginTop: '-0.35rem' }}>
                      <div style={{ flex: 1 }}>
                        {touched.city && errors.city && (
                          <p style={{ color: '#dc2626', fontSize: '0.8rem' }}>{errors.city}</p>
                        )}
                      </div>
                      <div style={{ flex: 1 }}>
                        {touched.pincode && errors.pincode && (
                          <p style={{ color: '#dc2626', fontSize: '0.8rem' }}>{errors.pincode}</p>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* Step 2: Review */}
                {step === 2 && (
                  <>
                    <h3>Review Your Order</h3>
                    <p style={{ fontSize: '0.9rem', color: '#6b7280', marginTop: '0.5rem' }}>
                      Check your delivery details and item list in the Order Summary on the
                      right. If something looks wrong, go back and edit before you pay.
                    </p>
                    <div style={{ marginTop: '0.9rem', fontSize: '0.9rem' }}>
                      <h4 style={{ marginBottom: '0.4rem' }}>Deliver to</h4>
                      <p style={{ color: '#4b5563' }}>
                        {shipping.name || 'Your name'},<br />
                        {shipping.address || 'Address not filled yet'},<br />
                        {shipping.city || 'City'}, {shipping.pincode || 'Pincode'}
                        <br />
                        {shipping.phone || 'Phone number' }
                      </p>
                    </div>
                  </>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <>
                    <h3>Payment Method</h3>
                    <div
                      style={{
                        display: 'flex',
                        gap: '0.5rem',
                        marginTop: '0.75rem',
                        marginBottom: '0.75rem',
                      }}
                    >
                      <button
                        type="button"
                        className="ts-btn"
                        style={{
                          background:
                            payment.method === 'card'
                              ? 'linear-gradient(135deg, #ff6b6b, #ffd93d)'
                              : 'transparent',
                          color: payment.method === 'card' ? '#fff' : '#0f172a',
                          border:
                            payment.method === 'card' ? 'none' : '1px solid #d1d5db',
                        }}
                        onClick={() => setPayment((prev) => ({ ...prev, method: 'card' }))}
                      >
                        Card
                      </button>
                      <button
                        type="button"
                        className="ts-btn"
                        style={{
                          background:
                            payment.method === 'cod'
                              ? 'linear-gradient(135deg, #ff6b6b, #ffd93d)'
                              : 'transparent',
                          color: payment.method === 'cod' ? '#fff' : '#0f172a',
                          border:
                            payment.method === 'cod' ? 'none' : '1px solid #d1d5db',
                        }}
                        onClick={() => setPayment((prev) => ({ ...prev, method: 'cod' }))}
                      >
                        Cash on Delivery
                      </button>
                    </div>

                    {payment.method === 'card' && (
                      <>
                        <input
                          type="text"
                          placeholder="Card Number"
                          value={payment.cardNumber}
                          onChange={(e) => handlePaymentChange('cardNumber', e.target.value)}
                          onBlur={() => markTouched('cardNumber')}
                        />
                        {touched.cardNumber && errors.cardNumber && (
                          <p
                            style={{
                              color: '#dc2626',
                              fontSize: '0.8rem',
                              marginTop: '-0.35rem',
                            }}
                          >
                            {errors.cardNumber}
                          </p>
                        )}
                        <input
                          type="text"
                          placeholder="Name on Card"
                          value={payment.cardName}
                          onChange={(e) => handlePaymentChange('cardName', e.target.value)}
                          onBlur={() => markTouched('cardName')}
                          style={{ marginTop: '0.5rem' }}
                        />
                        {touched.cardName && errors.cardName && (
                          <p
                            style={{
                              color: '#dc2626',
                              fontSize: '0.8rem',
                              marginTop: '-0.35rem',
                            }}
                          >
                            {errors.cardName}
                          </p>
                        )}
                        <div className="ts-form-row" style={{ marginTop: '0.5rem' }}>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            value={payment.expiry}
                            onChange={(e) => handlePaymentChange('expiry', e.target.value)}
                            onBlur={() => markTouched('expiry')}
                          />
                          <input
                            type="password"
                            placeholder="CVV"
                            value={payment.cvv}
                            onChange={(e) => handlePaymentChange('cvv', e.target.value)}
                            onBlur={() => markTouched('cvv')}
                          />
                        </div>
                        <div className="ts-form-row" style={{ marginTop: '-0.35rem' }}>
                          <div style={{ flex: 1 }}>
                            {touched.expiry && errors.expiry && (
                              <p style={{ color: '#dc2626', fontSize: '0.8rem' }}>
                                {errors.expiry}
                              </p>
                            )}
                          </div>
                          <div style={{ flex: 1 }}>
                            {touched.cvv && errors.cvv && (
                              <p style={{ color: '#dc2626', fontSize: '0.8rem' }}>
                                {errors.cvv}
                              </p>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}

                {/* Step controls */}
                <div
                  style={{
                    marginTop: '1.25rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                  }}
                >
                  {step > 1 && (
                    <button
                      type="button"
                      className="ts-btn ts-btn-ghost"
                      onClick={() => setStep((prev) => Math.max(1, prev - 1))}
                    >
                      Back
                    </button>
                  )}
                  <button
                    type={step === 3 ? 'submit' : 'button'}
                    className="ts-btn ts-btn-primary ts-full-width"
                    disabled={step === 3 && (!isFormValid || placingOrder)}
                    onClick={
                      step === 3
                        ? undefined
                        : () => setStep((prev) => Math.min(3, prev + 1))
                    }
                  >
                    {step < 3
                      ? 'Continue'
                      : placingOrder
                      ? 'Placing Order...'
                      : `Place Order (${total > 0 ? `$${total.toFixed(2)}` : 'No items'})`}
                  </button>
                </div>
              </form>

              {/* Right: Order Summary */}
              <aside className="ts-card" style={{ alignSelf: 'flex-start' }}>
                <h3>Order Summary</h3>
                <div style={{ marginTop: '0.75rem' }}>
                  {cartItems.length === 0 ? (
                    <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                      No items in your cart.
                    </p>
                  ) : (
                    cartItems.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.9rem',
                          marginBottom: '0.25rem',
                        }}
                      >
                        <span>
                          {item.name} x {item.qty || 1}
                        </span>
                        <span>
                          ${(item.price * (item.qty || 1)).toFixed(2)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <hr style={{ margin: '0.9rem 0' }} />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '0.4rem',
                  }}
                >
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '0.4rem',
                    fontSize: '0.9rem',
                  }}
                >
                  <span>Shipping</span>
                  <span>{shippingFee > 0 ? `$${shippingFee.toFixed(2)}` : '-'}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 600,
                  }}
                >
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: '#6b7280',
                    marginTop: '0.5rem',
                  }}
                >
                  Amounts update automatically when you change items in your cart.
                </p>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {orderPlaced && orderSummary && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15,23,42,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 40,
            padding: '1rem',
          }}
        >
          <div
            className="ts-card"
            style={{
              maxWidth: '420px',
              width: '100%',
              boxShadow: '0 18px 45px rgba(15,23,42,0.35)',
            }}
          >
            <h3 style={{ marginBottom: '0.5rem' }}>Order Copy</h3>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem' }}>
              A quick summary of your order. A confirmation will also be sent to your email.
            </p>
            <div style={{ marginBottom: '0.75rem' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>Deliver to</h4>
              <p style={{ fontSize: '0.85rem', color: '#4b5563' }}>
                {orderSummary.shipping.name},<br />
                {orderSummary.shipping.address},<br />
                {orderSummary.shipping.city} {orderSummary.shipping.pincode}
                <br />
                {orderSummary.shipping.phone}
              </p>
            </div>
            <div style={{ marginBottom: '0.75rem' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>Items</h4>
              {orderSummary.items && orderSummary.items.length > 0 ? (
                orderSummary.items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.85rem',
                      marginBottom: '0.15rem',
                    }}
                  >
                    <span>
                      {item.name} x {item.qty || 1}
                    </span>
                    <span>
                      ${(item.price * (item.qty || 1)).toFixed(2)}
                    </span>
                  </div>
                ))
              ) : (
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>No items.</p>
              )}
            </div>
            <div style={{ fontSize: '0.9rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.25rem',
                }}
              >
                <span>Subtotal</span>
                <span>${orderSummary.subtotal.toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.25rem',
                }}
              >
                <span>Shipping</span>
                <span>
                  {orderSummary.shippingFee > 0
                    ? `$${orderSummary.shippingFee.toFixed(2)}`
                    : '-'}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 600,
                  marginTop: '0.25rem',
                }}
              >
                <span>Total</span>
                <span>${orderSummary.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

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
              <li>
                <a href="#new-arrivals">New Arrivals</a>
              </li>
              <li>
                <a href="#collections">By Age</a>
              </li>
              <li>
                <a href="#collections">STEM Toys</a>
              </li>
              <li>
                <a href="#collections">Plush & Dolls</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#contact">Support</a>
              </li>
              <li>
                <a href="#">Shipping & Returns</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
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

export default Checkout;