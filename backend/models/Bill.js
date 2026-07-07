const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  customerName: { type: String, default: 'Walk-in Customer' },
  items: [
    {
      item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true }
    }
  ],
  totalAmount: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Bill', billSchema);
