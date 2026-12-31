const express = require('express');
const router = express.Router();

const Gallery = require('../models/Gallery');
const upload = require('../config/upload');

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

// POST - Upload gallery image
router.post('/:id/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: 'Please select an image to upload'
      });
    }

    const gallery = await Gallery.findByIdAndUpdate(
      req.params.id,
      { image: `/uploads/${req.file.filename}` },
      { new: true, runValidators: true }
    );

    if (!gallery) {
      return res.status(404).json({
        message: 'Gallery not found'
      });
    }

    res.status(200).json({
      message: 'Image uploaded successfully',
      gallery
    });
  } catch (error) {
    res.status(500).json({
      message: 'Image upload failed',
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

// DELETE - Delete a gallery safely
router.delete('/:id', async (req, res) => {
  try {
    const mongoose = require('mongoose');

    // Validate gallery ID
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid gallery ID'
      });
    }

    // Find gallery
    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      return res.status(404).json({
        message: 'Gallery not found'
      });
    }

    // Check whether visits exist
    const Visit = require('../models/Visit');

    const existingVisits = await Visit.findOne({
      gallery: req.params.id
    });

    if (existingVisits) {
      return res.status(400).json({
        message: 'Cannot delete this gallery because visit records exist'
      });
    }

    // Delete gallery
    await Gallery.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: 'Gallery deleted successfully'
    });

  } catch (error) {
    console.error('Gallery Delete Error:', error.message);

    return res.status(500).json({
      message: 'Failed to delete gallery'
    });
  }
});

module.exports = router;