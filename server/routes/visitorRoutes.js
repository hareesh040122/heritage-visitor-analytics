const express = require('express');
const router = express.Router();

const Visitor = require('../models/Visitor');

// Create Visitor
router.post('/', async (req, res) => {
  try {
    const visitor = await Visitor.create(req.body);

    res.status(201).json({
      message: 'Visitor created successfully',
      visitor
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to create visitor',
      error: error.message
    });
  }
});

// Get All Visitors
router.get('/', async (req, res) => {
  try {
    const visitors = await Visitor.find();

    res.status(200).json(visitors);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch visitors',
      error: error.message
    });
  }
});

module.exports = router;