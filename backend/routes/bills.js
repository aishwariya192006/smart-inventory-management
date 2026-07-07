const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');
const Item = require('../models/Item');

// Get all bills
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find().populate('items.item').sort({ createdAt: -1 });
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new bill
router.post('/', async (req, res) => {
  try {
    const { customerName, items, totalAmount } = req.body;

    // Create the bill
    const bill = new Bill({ customerName, items, totalAmount });
    const newBill = await bill.save();

    // Decrement inventory quantities
    for (let i = 0; i < items.length; i++) {
      const soldItem = items[i];
      const itemRecord = await Item.findById(soldItem.item);
      
      if (!itemRecord) {
        throw new Error(`Item not found: ${soldItem.item}`);
      }

      if (itemRecord.quantity < soldItem.quantity) {
        throw new Error(`Insufficient quantity for item: ${itemRecord.name}`);
      }

      itemRecord.quantity -= soldItem.quantity;
      await itemRecord.save();
    }

    res.status(201).json(newBill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
