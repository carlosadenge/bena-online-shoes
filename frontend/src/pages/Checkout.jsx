import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const API_URL = import.meta.env.VITE_API_URL;

function Checkout() {
  const { user, token, logout } = useAuth();
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <main className="container">
        <h1>Checkout</h1>
        <p className="message">Your cart is empty.</p>
        <p className="message">
          <Link to="/">Go to the shop</Link>
        </p>
      </main>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          customerName,
          phone,
          address,
          items: items.map((item) => ({
            shoeId: item.shoeId,
            size: item.size,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json();

      // The login token is no longer valid
      if (res.status === 401) {
        logout();
        navigate('/login', { state: { from: '/checkout' }, replace: true });
        return;
      }

      if (!res.ok) {
        throw new Error(data.message || 'Could not place your order');
      }

      clearCart();
      navigate('/order-success', { state: { order: data }, replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <div className="form-card checkout-form">
          <h2>Delivery details</h2>

          <form onSubmit={handleSubmit}>
            <label htmlFor="customerName">Full name</label>
            <input
              id="customerName"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />

            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="[0-9+ ]{9,15}"
              title="Enter a valid phone number, for example 0712345678"
              required
            />

            <label htmlFor="address">Delivery address</label>
            <textarea
              id="address"
              rows="3"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />

            {error && <p className="error">{error}</p>}

            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Placing order...' : 'Place order'}
            </button>
          </form>
        </div>

        <div className="cart-summary order-summary">
          <h2>Order summary</h2>
          {items.map((item) => (
            <div className="summary-line" key={`${item.shoeId}-${item.size}`}>
              <span>
                {item.name} (size {item.size}) &times; {item.quantity}
              </span>
              <span>KSh {(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <hr />
          <div className="summary-line total-line">
            <span>Total</span>
            <span>KSh {totalPrice.toLocaleString()}</span>
          </div>
          <p>Payment: cash on delivery</p>
          <Link to="/checkout" className="btn">
          Proceed to checkout
        </Link>
          <p>
            <Link to="/cart">Edit cart</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Checkout;