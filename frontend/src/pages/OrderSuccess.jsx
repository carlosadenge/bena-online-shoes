import { Link, Navigate, useLocation } from 'react-router-dom';

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  // Someone opened this page directly without placing an order
  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="container">
      <div className="form-card success-card">
        <h1>Thank you, {order.customerName}!</h1>
        <p className="success">Your order has been received.</p>

        <p>
          Order number: <strong>{order._id.slice(-6).toUpperCase()}</strong>
        </p>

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
          <span>Total to pay on delivery</span>
          <span>KSh {order.total.toLocaleString()}</span>
        </div>

        <p>We will contact you on {order.phone} to confirm delivery to:</p>
        <p>{order.address}</p>

        <Link to="/" className="btn">
          Continue shopping
        </Link>
      </div>
    </main>
  );
}

export default OrderSuccess;