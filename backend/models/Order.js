const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    shoe: { type: mongoose.Schema.Types.ObjectId, ref: 'Shoe', required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    size: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: { type: [orderItemSchema], required: true },
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    total: { type: Number, required: true },
    paymentMethod: { type: String, default: 'cash_on_delivery' },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'delivered', 'cancelled'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);