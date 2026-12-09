import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

function ShoeDetails() {
  const { id } = useParams();
  const [shoe, setShoe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadShoe() {
      setLoading(true);
      setError('');

      try {
        const res = await fetch(`${API_URL}/shoes/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Could not load shoe');
        if (!ignore) setShoe(data);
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
  }, [id]);

  if (loading) return <p className="message">Loading...</p>;

  if (error) {
    return (
      <main className="container">
        <p className="message error">{error}</p>
        <p className="message">
          <Link to="/">Back to shop</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="container">
      <Link to="/">&larr; Back to shop</Link>

      <div className="details">
        {shoe.imageUrl ? (
          <img src={shoe.imageUrl} alt={shoe.name} className="details-image" />
        ) : (
          <div className="shoe-placeholder details-image">No image</div>
        )}

        <div className="details-info">
          <h1>{shoe.name}</h1>
          <p className="shoe-brand">{shoe.brand}</p>
          <p className="shoe-price">KSh {shoe.price.toLocaleString()}</p>
          {shoe.description && <p>{shoe.description}</p>}

          {shoe.colors.length > 0 && <p>Colours: {shoe.colors.join(', ')}</p>}

          {shoe.stock === 0 ? (
            <p className="out-of-stock">Out of stock</p>
          ) : (
            <>
              <h3>Select size</h3>
              <div className="sizes">
                {shoe.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={size === selectedSize ? 'size selected' : 'size'}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <p>
                {selectedSize
                  ? `Selected size: ${selectedSize}`
                  : 'Please choose a size'}
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default ShoeDetails;