const express = require('express');
const Order = require('../models/Order');
const Shoe = require('../models/Shoe');
const { protect, adminOnly } = require('../middleware/auth');
const { sendOrderAlert } = require('../utils/notify');

const router = express.Router();

// Place an order (customer must be logged in)
router.post('/', protect, async (req, res) => {
  try {
    const { items, customerName, phone, address } = req.body;

    if (!customerName || !phone || !address) {
      return res
        .status(400)
        .json({ message: 'Name, phone and address are required' });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    // Build the order lines using prices and stock from the database
    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const quantity = Number(item.quantity);
      const size = Number(item.size);

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: 'Invalid quantity' });
      }

      const shoe = await Shoe.findById(item.shoeId).catch(() => null);
      if (!shoe) {
        return res.status(404).json({ message: 'A shoe in your cart was not found' });
      }

      if (!shoe.sizes.includes(size)) {
        return res
          .status(400)
          .json({ message: `Size ${size} is not available for ${shoe.name}` });
      }

      if (shoe.stock < quantity) {
        return res
          .status(400)
          .json({ message: `Not enough stock for ${shoe.name}` });
      }

      orderItems.push({
        shoe: shoe._id,
        name: shoe.name,
        price: shoe.price,
        size,
        quantity,
      });
      total += shoe.price * quantity;
    }

    // Everything checked out, so reduce the stock
    for (const line of orderItems) {
      await Shoe.findByIdAndUpdate(line.shoe, { $inc: { stock: -line.quantity } });
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      customerName,
      phone,
      address,
      total,
    });
        // Notify Bena. No await, so the customer is not kept waiting.
    sendOrderAlert(order);
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// A customer's own orders
router.get('/mine', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// All orders (admin only)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const orders = await Order.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Change an order's status (admin only)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['pending', 'confirmed', 'delivered', 'cancelled'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Cancelling puts the shoes back in stock
    if (status === 'cancelled' && order.status !== 'cancelled') {
      for (const line of order.items) {
        await Shoe.findByIdAndUpdate(line.shoe, { $inc: { stock: line.quantity } });
      }
    }

    // Un-cancelling takes them out of stock again
    if (order.status === 'cancelled' && status !== 'cancelled') {
      for (const line of order.items) {
        const shoe = await Shoe.findById(line.shoe);
        if (!shoe || shoe.stock < line.quantity) {
          return res
            .status(400)
            .json({ message: `Not enough stock to restore ${line.name}` });
        }
      }
      for (const line of order.items) {
        await Shoe.findByIdAndUpdate(line.shoe, { $inc: { stock: -line.quantity } });
      }
    }

    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: 'Invalid order id' });
  }
});

module.exports = router;