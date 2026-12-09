// Returns a NEW list of cart items with the shoe added.
// The same shoe in the same size is merged into one line,
// and the quantity can never go above the stock.
export function addItemToCart(items, shoe, size, quantity = 1) {
  const existing = items.find(
    (item) => item.shoeId === shoe._id && item.size === size
  );

  if (existing) {
    return items.map((item) =>
      item === existing
        ? { ...item, quantity: Math.min(item.quantity + quantity, shoe.stock) }
        : item
    );
  }

  return [
    ...items,
    {
      shoeId: shoe._id,
      name: shoe.name,
      price: shoe.price,
      imageUrl: shoe.imageUrl,
      stock: shoe.stock,
      size,
      quantity: Math.min(quantity, shoe.stock),
    },
  ];
}

export function calculateTotals(items) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return { totalItems, totalPrice };
}