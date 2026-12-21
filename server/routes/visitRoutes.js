
const express = require('express');
const router = express.Router();

const Visit = require('../models/Visit');

// GET all visits
router.get('/', async (req, res) => {
  try {
    const visits = await Visit.find()
      .populate('visitor')
      .populate('gallery');

    res.status(200).json({
      count: visits.length,
      visits
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch visits',
      error: error.message
    });
  }
});

// GET visit by ID
router.get('/:id', async (req, res) => {
  try {
    const visit = await Visit.findById(req.params.id)
      .populate('visitor')
      .populate('gallery');

    if (!visit) {
      return res.status(404).json({
        message: 'Visit not found'
      });
    }

    res.status(200).json(visit);
  } catch (error) {
    res.status(400).json({
      message: 'Invalid visit ID',
      error: error.message
    });
  }
});


 

// POST - Create a new visit
router.post('/', async (req, res) => {
  try {
    const visit = await Visit.create(req.body);

    const populatedVisit = await Visit.findById(visit._id)
      .populate('visitor')
      .populate('gallery');

    res.status(201).json({
      message: 'Visit created successfully',
      visit: populatedVisit
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to create visit',
      error: error.message
    });
  }
});


// PUT - Update an existing visit
router.put('/:id', async (req, res) => {
  try {
    const visit = await Visit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!visit) {
      return res.status(404).json({
        message: 'Visit not found'
      });
    }

    res.status(200).json({
      message: 'Visit updated successfully',
      visit
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to update visit',
      error: error.message
    });
  }
});


module.exports = router;
