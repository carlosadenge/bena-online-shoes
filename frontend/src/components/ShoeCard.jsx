import { Link } from 'react-router-dom';

function ShoeCard({ shoe }) {
  return (
    <Link to={`/shoes/${shoe._id}`} className="shoe-card">
      {shoe.imageUrl ? (
        <img src={shoe.imageUrl} alt={shoe.name} />
      ) : (
        <div className="shoe-placeholder">No image</div>
      )}
      <div className="shoe-info">
        <h3>{shoe.name}</h3>
        <p className="shoe-brand">{shoe.brand}</p>
        <p className="shoe-price">KSh {shoe.price.toLocaleString()}</p>
        {shoe.stock === 0 && <p className="out-of-stock">Out of stock</p>}
      </div>
    </Link>
  );
}

export default ShoeCard;