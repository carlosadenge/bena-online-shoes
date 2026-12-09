import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AdminNav from '../../components/AdminNav';

const API_URL = import.meta.env.VITE_API_URL;
const STATUSES = ['pending', 'confirmed', 'delivered', 'cancelled'];

function AdminOrders() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadOrders() {
      setLoading(true);
      setError('');

      try {
        const query = statusFilter ? `?status=${statusFilter}` : '';
        const res = await fetch(`${API_URL}/orders${query}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          logout();
          navigate('/login', { state: { from: '/admin/orders' }, replace: true });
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
  }, [token, statusFilter, logout, navigate]);

  async function handleStatusChange(orderId, newStatus) {
    setError('');
    setUpdatingId(orderId);

    try {
      const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not update the order');

      // Keep the customer details, replace only the status
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status: data.status } : order
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <main className="container">
      <AdminNav />
      <h1>Orders</h1>

      <div className="filters">
        <select
          aria-label="Filter orders by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All orders</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="message">Loading orders...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && orders.length === 0 && !error && (
        <p className="message">No orders found.</p>
      )}

      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          <div className="order-header">
            <div>
              <strong>Order {order._id.slice(-6).toUpperCase()}</strong>
              <p className="order-date">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
            <span className={`status status-${order.status}`}>
              {order.status}
            </span>
          </div>

          <div className="customer-box">
            <p>
              <strong>{order.customerName}</strong>
              {order.user?.email && <> ({order.user.email})</>}
            </p>
            <p>Phone: {order.phone}</p>
            <p>Address: {order.address}</p>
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

          <div className="status-change">
            <label htmlFor={`status-${order._id}`}>Change status:</label>
            <select
              id={`status-${order._id}`}
              value={order.status}
              disabled={updatingId === order._id}
              onChange={(e) => handleStatusChange(order._id, e.target.value)}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}
    </main>
  );
}

export default AdminOrders;