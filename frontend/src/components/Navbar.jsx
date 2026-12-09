import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        Bena Online Shoes
      </NavLink>
      <nav>
        <NavLink to="/">Shop</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;