const express = require('express');
const Shoe = require('../models/Shoe');

const router = express.Router();

// Add a new shoe
router.post('/', async (req, res) => {
  try {
    const shoe = await Shoe.create(req.body);
    res.status(201).json(shoe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all shoes
router.get('/', async (req, res) => {
  try {
    const shoes = await Shoe.find().sort({ createdAt: -1 });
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

module.exports = router;