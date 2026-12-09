import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

function MyOrders() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadOrders() {
      try {
        const res = await fetch(`${API_URL}/orders/mine`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // The login token is no longer valid
        if (res.status === 401) {
          logout();
          navigate('/login', { state: { from: '/my-orders' }, replace: true });
          return;
        }

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Could not load orders');
        if (!ignore) setOrders(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadOrders();

    return () => {
      ignore = true;
    };
  }, [token, logout, navigate]);

  return (
    <main className="container">
      <h1>My orders</h1>

      {loading && <p className="message">Loading your orders...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <>
          <p className="message">You have not placed any orders yet.</p>
          <p className="message">
            <Link to="/">Go to the shop</Link>
          </p>
        </>
      )}

      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          <div className="order-header">
            <div>
              <strong>Order {order._id.slice(-6).toUpperCase()}</strong>
              <p className="order-date">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
            <span className={`status status-${order.status}`}>
              {order.status}
            </span>
          </div>

          {order.items.map((item) => (
            <div className="summary-line" key={`${item.shoe}-${item.size}`}>
              <span>
                {item.name} (size {item.size}) &times; {item.quantity}
              </span>
              <span>KSh {(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}

          <hr />
          <div className="summary-line total-line">
            <span>Total (cash on delivery)</span>
            <span>KSh {order.total.toLocaleString()}</span>
          </div>
        </div>
      ))}
    </main>
  );
}

export default MyOrders;