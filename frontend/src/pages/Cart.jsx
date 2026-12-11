import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } =
    useCart();

  if (items.length === 0) {
    return (
      <main className="container">
        <h1>Your cart</h1>
        <p className="message">Your cart is empty.</p>
        <p className="message">
          <Link to="/">Go to the shop</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Your cart</h1>

      <div className="cart-list">
        {items.map((item) => (
          <div className="cart-item" key={`${item.shoeId}-${item.size}`}>
            {item.imageUrl ? (
              <img src={item.imageUrl} alt={item.name} className="cart-image" />
            ) : (
              <div className="shoe-placeholder cart-image">No image</div>
            )}

            <div className="cart-info">
              <h3>{item.name}</h3>
              <p>Size: {item.size}</p>
              <p>KSh {item.price.toLocaleString()}</p>
            </div>

            <div className="cart-controls">
              <div className="quantity">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() =>
                    updateQuantity(item.shoeId, item.size, item.quantity - 1)
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() =>
                    updateQuantity(item.shoeId, item.size, item.quantity + 1)
                  }
                  disabled={item.quantity >= item.stock}
                >
                  +
                </button>
              </div>

              <p className="line-total">
                KSh {(item.price * item.quantity).toLocaleString()}
              </p>

              <button
                type="button"
                className="link-button"
                onClick={() => removeFromCart(item.shoeId, item.size)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Total: KSh {totalPrice.toLocaleString()}</h2>
        <p>Payment: cash on delivery</p>
        <button type="button" className="link-button" onClick={clearCart}>
          Empty cart
        </button>
        <Link to="/checkout" className="btn">
          Proceed to Checkout
        </Link>
      </div>
    </main>
  );
}

export default Cart;