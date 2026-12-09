import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AdminNav from '../../components/AdminNav';
import { useAuth } from '../../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

const emptyForm = {
  name: '',
  brand: '',
  category: 'men',
  price: '',
  stock: '',
  sizes: '',
  colors: '',
  description: '',
  imageUrl: '',
};

function ShoeForm() {
  const { id } = useParams();
  const isEditing = Boolean(id);

  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // When editing, load the shoe and fill the form
  useEffect(() => {
    if (!isEditing) return;

    let ignore = false;

    async function loadShoe() {
      try {
        const res = await fetch(`${API_URL}/shoes/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Could not load shoe');

        if (!ignore) {
          setForm({
            name: data.name,
            brand: data.brand,
            category: data.category,
            price: String(data.price),
            stock: String(data.stock),
            sizes: data.sizes.join(', '),
            colors: data.colors.join(', '),
            description: data.description || '',
            imageUrl: data.imageUrl || '',
          });
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadShoe();

    return () => {
      ignore = true;
    };
  }, [id, isEditing]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    // Turn "40, 41, 42" into [40, 41, 42]
    const sizes = form.sizes
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => n > 0);

    if (sizes.length === 0) {
      setError('Enter at least one size, for example: 40, 41, 42');
      return;
    }

    const colors = form.colors
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const body = {
      name: form.name,
      brand: form.brand,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      sizes,
      colors,
      description: form.description,
      imageUrl: form.imageUrl,
    };

    setSubmitting(true);

    try {
      const res = await fetch(
        isEditing ? `${API_URL}/shoes/${id}` : `${API_URL}/shoes`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(body),
        }
      );

      if (res.status === 401) {
        logout();
        navigate('/login', { state: { from: '/admin/shoes' }, replace: true });
        return;
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not save the shoe');

      navigate('/admin/shoes');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p className="message">Loading...</p>;

  return (
    <main className="container">
      <AdminNav />

      <div className="form-card wide">
        <h1>{isEditing ? 'Edit shoe' : 'Add a new shoe'}</h1>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="brand">Brand</label>
          <input
            id="brand"
            name="brand"
            value={form.brand}
            onChange={handleChange}
            required
          />

          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="kids">Kids</option>
          </select>

          <label htmlFor="price">Price (KSh)</label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            value={form.price}
            onChange={handleChange}
            required
          />

          <label htmlFor="stock">Stock (pairs available)</label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <label htmlFor="sizes">Sizes (separate with commas)</label>
          <input
            id="sizes"
            name="sizes"
            placeholder="40, 41, 42, 43"
            value={form.sizes}
            onChange={handleChange}
            required
          />

          <label htmlFor="colors">Colours (separate with commas)</label>
          <input
            id="colors"
            name="colors"
            placeholder="black, white"
            value={form.colors}
            onChange={handleChange}
          />

          <label htmlFor="imageUrl">Image link (optional)</label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            placeholder="https://..."
            value={form.imageUrl}
            onChange={handleChange}
          />

          <label htmlFor="description">Description (optional)</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? 'Saving...' : isEditing ? 'Save changes' : 'Add shoe'}
          </button>
        </form>

        <p>
          <Link to="/admin/shoes">Cancel</Link>
        </p>
      </div>
    </main>
  );
}

export default ShoeForm;