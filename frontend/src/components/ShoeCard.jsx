function ShoeCard({ shoe }) {
  return (
    <div className="shoe-card">
      {shoe.imageUrl ? (
        <img src={shoe.imageUrl} alt={shoe.name} />
      ) : (
        <div className="shoe-placeholder">No image</div>
      )}
      <div className="shoe-info">
        <h3>{shoe.name}</h3>
        <p className="shoe-brand">{shoe.brand}</p>
        <p className="shoe-price">KSh {shoe.price.toLocaleString()}</p>
      </div>
    </div>
  );
}

export default ShoeCard;