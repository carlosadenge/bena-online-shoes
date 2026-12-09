const express = require('express');
const Shoe = require('../models/Shoe');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Stops special characters in a search from breaking the query
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Add a new shoe
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const shoe = await Shoe.create(req.body);
    res.status(201).json(shoe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all shoes, with optional filters
// Example: /api/shoes?brand=Nike&category=men&size=42&minPrice=2000&maxPrice=8000&search=air
router.get('/', async (req, res) => {
  try {
    const { brand, category, size, minPrice, maxPrice, search } = req.query;
    const filter = {};

    if (brand) filter.brand = new RegExp(`^${escapeRegex(brand)}$`, 'i');
    if (category) filter.category = category;
    if (size) filter.sizes = Number(size);
    if (search) filter.name = new RegExp(escapeRegex(search), 'i');

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const shoes = await Shoe.find(filter).sort({ createdAt: -1 });
    res.json(shoes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get one shoe by id
router.get('/:id', async (req, res) => {
  try {
    const shoe = await Shoe.findById(req.params.id);
    if (!shoe) {
      return res.status(404).json({ message: 'Shoe not found' });
    }
    res.json(shoe);
  } catch (err) {
    res.status(400).json({ message: 'Invalid shoe id' });
  }
});

// Update a shoe
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const shoe = await Shoe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!shoe) {
      return res.status(404).json({ message: 'Shoe not found' });
    }
    res.json(shoe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a shoe
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const shoe = await Shoe.findByIdAndDelete(req.params.id);
    if (!shoe) {
      return res.status(404).json({ message: 'Shoe not found' });
    }
    res.json({ message: 'Shoe deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;