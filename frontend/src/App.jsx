import { useEffect, useState } from 'react';
import ShoeCard from './components/ShoeCard';

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadShoes() {
      try {
        const res = await fetch(`${API_URL}/shoes`);
        if (!res.ok) throw new Error('Could not load shoes');
        const data = await res.json();
        setShoes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadShoes();
  }, []);

  return (
    <>
      <header className="site-header">
        <h1>Bena Online Shoes</h1>
      </header>

      <main className="container">
        {loading && <p className="message">Loading shoes...</p>}
        {error && <p className="message error">{error}</p>}

        {!loading && !error && shoes.length === 0 && (
          <p className="message">No shoes available yet.</p>
        )}

        <div className="shoe-grid">
          {shoes.map((shoe) => (
            <ShoeCard key={shoe._id} shoe={shoe} />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
