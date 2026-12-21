
const express = require('express');
const router = express.Router();

const Gallery = require('../models/Gallery');

// GET all galleries
router.get('/', async (req, res) => {
  try {
    const galleries = await Gallery.find();

    res.status(200).json({
      count: galleries.length,
      galleries
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch galleries',
      error: error.message
    });
  }
});

// GET gallery by ID
router.get('/:id', async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      return res.status(404).json({
        message: 'Gallery not found'
      });
    }

    res.status(200).json(gallery);
  } catch (error) {
    res.status(400).json({
      message: 'Invalid gallery ID',
      error: error.message
    });
  }
});

// POST - Create a new gallery
router.post('/', async (req, res) => {
  try {
    const gallery = await Gallery.create(req.body);

    res.status(201).json({
      message: 'Gallery created successfully',
      gallery
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to create gallery',
      error: error.message
    });
  }
});


// PUT - Update an existing gallery
router.put('/:id', async (req, res) => {
  try {
    const gallery = await Gallery.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!gallery) {
      return res.status(404).json({
        message: 'Gallery not found'
      });
    }

    res.status(200).json({
      message: 'Gallery updated successfully',
      gallery
    });
  } catch (error) {
    res.status(400).json({
      message: 'Failed to update gallery',
      error: error.message
    });
  }
});


module.exports = router;
