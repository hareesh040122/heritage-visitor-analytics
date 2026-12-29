const express = require('express');
const router = express.Router();

const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Generate gallery description using Gemini AI
router.post('/generate-gallery-description', async (req, res) => {
  try {
    const { galleryName, location } = req.body;

    if (!galleryName || !location) {
      return res.status(400).json({
        message: 'Gallery name and location are required'
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: 'Gemini API key is not configured'
      });
    }

    const prompt = `Write an attractive and informative description
    for a heritage gallery named "${galleryName}" located in "${location}".
    Keep it between 60 and 100 words.
    Use simple and engaging English. Do not invent specific historical facts.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt
    });

    res.status(200).json({
      description: response.text
    });

  } catch (error) {
    console.error('Gemini AI Error:', error.message);

    res.status(500).json({
      message: 'Failed to generate gallery description'
    });
  }
});

module.exports = router;