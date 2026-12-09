import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShoeCard from '../components/ShoeCard';

const API_URL = import.meta.env.VITE_API_URL;

function Home() {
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

        // The API returns the newest shoes first, so take the first four
        if (!ignore) setShoes(data.slice(0, 4));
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

  return (
    <main>
      <section className="hero">
        <h1>Step into style</h1>
        <p>
          Quality shoes for men, women and kids. Order online and pay when your
          shoes arrive.
        </p>
        <Link to="/shop" className="btn btn-light">
          Shop now
        </Link>
      </section>

      <section className="container">
        <h2>New arrivals</h2>

        {loading && <p className="message">Loading shoes...</p>}
        {error && <p className="message error">{error}</p>}

        {!loading && !error && shoes.length === 0 && (
          <p className="message">New shoes are coming soon.</p>
        )}

        <div className="shoe-grid">
          {shoes.map((shoe) => (
            <ShoeCard key={shoe._id} shoe={shoe} />
          ))}
        </div>

        {shoes.length > 0 && (
          <p className="message">
            <Link to="/shop">See all shoes</Link>
          </p>
        )}
      </section>
    </main>
  );
}

export default Home;