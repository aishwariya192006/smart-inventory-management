const mongoose = require('mongoose');

const warrantySchema = new mongoose.Schema({
  item: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Item',
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  serialNumber: {
    type: String,
    required: true
  },
  purchaseDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  expirationDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['Active', 'Expired', 'Claimed'],
    default: 'Active'
  }
}, { timestamps: true });

module.exports = mongoose.model('Warranty', warrantySchema);
