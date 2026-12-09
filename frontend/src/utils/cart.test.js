import { describe, it, expect } from 'vitest';
import { addItemToCart, calculateTotals } from './cart';

const shoe = {
  _id: 'shoe1',
  name: 'Air Runner',
  price: 5000,
  imageUrl: '',
  stock: 5,
};

describe('addItemToCart', () => {
  it('adds a new shoe as a new line', () => {
    const result = addItemToCart([], shoe, 42, 1);

    expect(result).toHaveLength(1);
    expect(result[0].shoeId).toBe('shoe1');
    expect(result[0].size).toBe(42);
    expect(result[0].quantity).toBe(1);
  });

  it('merges the same shoe in the same size into one line', () => {
    const first = addItemToCart([], shoe, 42, 1);
    const second = addItemToCart(first, shoe, 42, 2);

    expect(second).toHaveLength(1);
    expect(second[0].quantity).toBe(3);
  });

  it('keeps different sizes of the same shoe on separate lines', () => {
    const first = addItemToCart([], shoe, 41, 1);
    const second = addItemToCart(first, shoe, 42, 1);

    expect(second).toHaveLength(2);
  });

  it('never lets the quantity go above the stock', () => {
    const first = addItemToCart([], shoe, 42, 9);
    expect(first[0].quantity).toBe(5);

    const second = addItemToCart(first, shoe, 42, 3);
    expect(second[0].quantity).toBe(5);
  });

  it('does not change the original cart', () => {
    const original = [];
    addItemToCart(original, shoe, 42, 1);

    expect(original).toHaveLength(0);
  });
});

describe('calculateTotals', () => {
  it('adds up the item count and the price', () => {
    const items = [
      { price: 5000, quantity: 2 },
      { price: 3000, quantity: 1 },
    ];

    expect(calculateTotals(items)).toEqual({ totalItems: 3, totalPrice: 13000 });
  });

  it('returns zero for an empty cart', () => {
    expect(calculateTotals([])).toEqual({ totalItems: 0, totalPrice: 0 });
  });
});