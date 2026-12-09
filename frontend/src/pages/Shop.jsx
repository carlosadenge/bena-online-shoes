import { useEffect, useState } from 'react';
import ShoeCard from '../components/ShoeCard';

const API_URL = import.meta.env.VITE_API_URL;

function Shop() {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadShoes() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();
        if (search.trim()) params.set('search', search.trim());
        if (category) params.set('category', category);

        const res = await fetch(`${API_URL}/shoes?${params.toString()}`);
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
  }, [search, category]);

  return (
    <main className="container">
      <h1>Shop</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search shoes..."
          aria-label="Search shoes"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="kids">Kids</option>
        </select>
      </div>

      {loading && <p className="message">Loading shoes...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && !error && shoes.length === 0 && (
        <p className="message">No shoes found.</p>
      )}

      <div className="shoe-grid">
        {shoes.map((shoe) => (
          <ShoeCard key={shoe._id} shoe={shoe} />
        ))}
      </div>
    </main>
  );
}

export default Shop;