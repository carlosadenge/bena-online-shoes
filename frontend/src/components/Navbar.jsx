import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        Bena Online Shoes
      </NavLink>
      <nav>
        <NavLink to="/">Shop</NavLink>
        <NavLink to="/cart">Cart ({totalItems})</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;