import { NavLink } from 'react-router-dom';

function AdminNav() {
  return (
    <div className="admin-nav">
      <NavLink to="/admin/orders">Orders</NavLink>
      <NavLink to="/admin/shoes">Shoes</NavLink>
    </div>
  );
}

export default AdminNav;