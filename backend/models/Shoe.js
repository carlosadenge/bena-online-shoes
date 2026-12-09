const mongoose = require('mongoose');

const shoeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['men', 'women', 'kids'],
      required: true,
    },
    price: { type: Number, required: true, min: 0 },
    sizes: [Number],
    colors: [String],
    description: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    stock: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Shoe', shoeSchema);