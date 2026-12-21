
const express = require('express');
const router = express.Router();

const Visitor = require('../models/Visitor');

// GET all visitors
router.get('/', async (req, res) => {
  try {
    const visitors = await Visitor.find();

    res.status(200).json({
      count: visitors.length,
      visitors
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch visitors',
      error: error.message
    });
  }
});

// GET visitor by ID
router.get('/:id', async (req, res) => {
  try {
    const visitor = await Visitor.findById(req.params.id);

    if (!visitor) {
      return res.status(404).json({
        message: 'Visitor not found'
      });
    }

    res.status(200).json(visitor);
  } catch (error) {
    res.status(400).json({
      message: 'Invalid visitor ID',
      error: error.message
    });
  }
});

// CREATE visitor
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


// UPDATE visitor - PUT API
router.put('/:id', async (req, res) => {
  try {
    const visitor = await Visitor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!visitor) {
      return res.status(404).json({
        message: 'Visitor not found'
      });
    }

    res.status(200).json({
      message: 'Visitor updated successfully',
      visitor
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to update visitor',
      error: error.message
    });
  }
});

// DELETE visitor
router.delete('/:id', async (req, res) => {
  try {
    const visitor = await Visitor.findByIdAndDelete(req.params.id);

    if (!visitor) {
      return res.status(404).json({
        message: 'Visitor not found'
      });
    }

    res.status(200).json({
      message: 'Visitor deleted successfully',
      visitor
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to delete visitor',
      error: error.message
    });
  }
});

module.exports = router;
