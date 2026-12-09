import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminNav from '../../components/AdminNav';
import { useAuth } from '../../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

function AdminShoes() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadShoes() {
      try {
        const res = await fetch(`${API_URL}/shoes`);
        if (!res.ok) throw new Error('Could not load shoes');
        const data = await res.json();
        if (!ignore) setShoes(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadShoes();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleDelete(shoe) {
    const sure = window.confirm(`Delete "${shoe.name}"? This cannot be undone.`);
    if (!sure) return;

    setError('');

    try {
      const res = await fetch(`${API_URL}/shoes/${shoe._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        logout();
        navigate('/login', { state: { from: '/admin/shoes' }, replace: true });
        return;
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not delete the shoe');

      setShoes((prev) => prev.filter((s) => s._id !== shoe._id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <AdminNav />

      <div className="page-title-row">
        <h1>Shoes</h1>
        <Link to="/admin/shoes/new" className="btn">
          Add new shoe
        </Link>
      </div>

      {loading && <p className="message">Loading shoes...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && shoes.length === 0 && !error && (
        <p className="message">No shoes yet. Add your first one.</p>
      )}

      {shoes.length > 0 && (
        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {shoes.map((shoe) => (
                <tr key={shoe._id}>
                  <td>{shoe.name}</td>
                  <td>{shoe.brand}</td>
                  <td>{shoe.category}</td>
                  <td>KSh {shoe.price.toLocaleString()}</td>
                  <td className={shoe.stock === 0 ? 'out-of-stock' : ''}>
                    {shoe.stock}
                  </td>
                  <td className="row-actions">
                    <Link to={`/admin/shoes/${shoe._id}/edit`}>Edit</Link>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => handleDelete(shoe)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default AdminShoes;