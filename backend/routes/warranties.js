const express = require('express');
const router = express.Router();
const Warranty = require('../models/Warranty');
const Item = require('../models/Item');

// Get all warranties
router.get('/', async (req, res) => {
  try {
    const warranties = await Warranty.find().populate('item');
    res.json(warranties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a warranty
router.post('/', async (req, res) => {
  const warranty = new Warranty({
    item: req.body.item,
    customerName: req.body.customerName,
    serialNumber: req.body.serialNumber,
    purchaseDate: req.body.purchaseDate,
    expirationDate: req.body.expirationDate,
    status: req.body.status || 'Active'
  });

  try {
    const newWarranty = await warranty.save();
    const populated = await Warranty.findById(newWarranty._id).populate('item');
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a warranty
router.put('/:id', async (req, res) => {
  try {
    const warranty = await Warranty.findById(req.params.id);
    if (!warranty) return res.status(404).json({ message: 'Warranty not found' });

    if (req.body.item != null) warranty.item = req.body.item;
    if (req.body.customerName != null) warranty.customerName = req.body.customerName;
    if (req.body.serialNumber != null) warranty.serialNumber = req.body.serialNumber;
    if (req.body.purchaseDate != null) warranty.purchaseDate = req.body.purchaseDate;
    if (req.body.expirationDate != null) warranty.expirationDate = req.body.expirationDate;
    if (req.body.status != null) warranty.status = req.body.status;

    const updatedWarranty = await warranty.save();
    const populated = await Warranty.findById(updatedWarranty._id).populate('item');
    res.json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a warranty
router.delete('/:id', async (req, res) => {
  try {
    const warranty = await Warranty.findByIdAndDelete(req.params.id);
    if (!warranty) return res.status(404).json({ message: 'Warranty not found' });
    res.json({ message: 'Warranty deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
