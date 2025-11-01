const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();
const { getFeaturedProducts } = require('../controllers/ebayController');

router.get('/featured', getFeaturedProducts);



router.get('/', async (req, res) => {
  const query = req.query.q;
  const categoryId = req.query.categoryId || req.query.category_ids;
  
  if (!query && !categoryId) {
    return res.status(400).json({ error: 'Missing search query or categoryId' });
  }

  try {
    // Get eBay application token
    const credentials = Buffer.from(
      `${process.env.EBAY_CLIENT_ID}:${process.env.EBAY_CLIENT_SECRET}`
    ).toString('base64');

    const tokenRes = await axios.post(
      'https://api.ebay.com/identity/v1/oauth2/token',
      new URLSearchParams({
        grant_type: 'client_credentials',
        scope: 'https://api.ebay.com/oauth/api_scope',
      }),
      {
        headers: {
          Authorization: `Basic ${credentials}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    const token = tokenRes.data.access_token;
    
    const params = { limit: 20 };
    if (categoryId) params.category_ids = categoryId;
    if (query) params.q = query;

    const ebayRes = await axios.get(
      'https://api.ebay.com/buy/browse/v1/item_summary/search',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params

      }
    );

    res.json({ itemSummaries: ebayRes.data.itemSummaries || [] });
  } catch (err) {
    console.error('eBay API error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to fetch eBay data' });
  }
});

module.exports = router;