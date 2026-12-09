import { NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { totalItems } = useCart();
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        Bena Online Shoes
      </NavLink>
      <nav>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/cart">Cart ({totalItems})</NavLink>

        {isLoggedIn ? (
          <>
            {isAdmin && <NavLink to="/admin/orders">Admin</NavLink>}
            <NavLink to="/my-orders">My orders</NavLink>
            <span className="nav-user">Hi, {user.name}</span>
            <button type="button" className="nav-button" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;