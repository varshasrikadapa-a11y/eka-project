const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Create uploads folder if not exists
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// In-memory storage
let designs = [];

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// GET all designs
app.get('/designs', (req, res) => {
  res.json(designs);
});

// POST new design
app.post('/designs', upload.single('image'), (req, res) => {
  const { name, price, description } = req.body;
  const imagePath = req.file ? `/uploads/${req.file.filename}` : '';
  
  const newDesign = {
    id: Date.now(),
    name,
    price: parseInt(price),
    image: imagePath,
    description
  };

  designs.push(newDesign);
  res.json(newDesign);
});

// GET boutiques - Google Places API
app.get('/boutiques', async (req, res) => {
  try {
    const API_KEY = process.env.GOOGLE_PLACES_API_KEY;
    if (!API_KEY || API_KEY === 'YOUR_GOOGLE_API_KEY') {
      return res.status(500).json({ error: 'Please set GOOGLE_PLACES_API_KEY in backend/.env' });
    }

    // Hyderabad location: lat 17.3850, lng 78.4867, radius 50000m (~Hyderabad city)
    const response = await axios.get('https://maps.googleapis.com/maps/api/place/nearbysearch/json', {
      params: {
        location: '17.3850,78.4867',
        radius: 50000,
        keyword: 'boutique',
        key: API_KEY
      }
    });

    const places = response.data.results.slice(0, 10).map(place => ({
      id: place.place_id,
      name: place.name,
      address: place.vicinity || place.formatted_address,
      rating: place.rating || 0,
      photo_reference: place.photos?.[0]?.photo_reference || null,
      photo_url: place.photos?.[0] ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${place.photos[0].photo_reference}&key=${API_KEY}` : null
    }));

    res.json(places);
  } catch (error) {
    console.error('Google Places API error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch boutiques' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

