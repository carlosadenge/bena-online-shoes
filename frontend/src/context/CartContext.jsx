import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save the cart in the browser every time it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  function addToCart(shoe, size, quantity = 1) {
    setItems((prev) => {
      const existing = prev.find(
        (item) => item.shoeId === shoe._id && item.size === size
      );

      if (existing) {
        return prev.map((item) =>
          item === existing
            ? { ...item, quantity: Math.min(item.quantity + quantity, shoe.stock) }
            : item
        );
      }

      return [
        ...prev,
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
    });
  }

  function updateQuantity(shoeId, size, quantity) {
    setItems((prev) =>
      prev.map((item) =>
        item.shoeId === shoeId && item.size === size
          ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) }
          : item
      )
    );
  }

  function removeFromCart(shoeId, size) {
    setItems((prev) =>
      prev.filter((item) => !(item.shoeId === shoeId && item.size === size))
    );
  }

  function clearCart() {
    setItems([]);
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = {
    items,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
}