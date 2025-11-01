const axios = require('axios');
const qs = require('qs');



exports.getFeaturedProducts = async (req, res) => {
  try {
    const token = await getEbayAccessToken();

    // Example: Search in a popular category, sorted by best match
    const categoryId = '293'; // Example: Computers & Tablets
    const limit = 20;

    const apiUrl = `https://api.ebay.com/buy/browse/v1/item_summary/search?category_ids=${categoryId}&limit=${limit}&sort=-best_match`;

    const response = await axios.get(apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const items = response.data.itemSummaries || [];

    res.json({ items });
  } catch (err) {
    console.error('Error fetching featured products:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to fetch featured products' });
  }
};



exports.createTask = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const task = new Task({ title });
    await task.save();

    res.status(201).json(task);
  } catch (err) {
    console.error('Failed to create task:', err);
    res.status(500).json({ error: 'Server error creating task' });
  }
};

const flattenTopCategories = (node) => {
  const result = [];

  if (node.childCategoryTreeNodes) {
    for (const child of node.childCategoryTreeNodes) {
      if (child.category) {
        result.push({
          id: child.category.categoryId,
          name: child.category.categoryName
        });
      }
    }
  }

  return result;
};







exports.getAllEbayCategories = async (req, res) => {
  try {
    const token = await getEbayAccessToken();

    const response = await axios.get(
      'https://api.ebay.com/commerce/taxonomy/v1/category_tree/0',
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Only flatten top-level categories to avoid overload
    const root = response.data.rootCategoryNode;

    const categories = [];

    if (root.childCategoryTreeNodes) {
      for (const node of root.childCategoryTreeNodes) {
        if (node.category) {
          categories.push({
            id: node.category.categoryId,
            name: node.category.categoryName
          });
        }
      }
    }

    return res.json({ categories });
  } catch (err) {
  console.error('Error fetching eBay categories:');

  if (err.response) {
    console.error('Status:', err.response.status);
    console.error('Data:', err.response.data);
  } else {
    console.error(err.message);
  }

  if (!res.headersSent) {
    res.status(500).json({ error: 'Failed to fetch categories from eBay' });
  }
}
};








const getEbayAccessToken = async () => {
  const tokenUrl = 'https://api.ebay.com/identity/v1/oauth2/token';
  const clientId = process.env.EBAY_CLIENT_ID;
  const clientSecret = process.env.EBAY_CLIENT_SECRET;

  const data = qs.stringify({
    grant_type: 'client_credentials',
    scope: 'https://api.ebay.com/oauth/api_scope'
  });

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const response = await axios.post(tokenUrl, data, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${auth}`
    }
  });

  return response.data.access_token;
};



exports.searchEbay = async (req, res) => {
  try {
    const token = await getEbayAccessToken();
    console.log('Received query params:', req.query);

    const searchQuery = req.query.q;
    const categoryId = req.query.categoryId;



    let apiUrl = 'https://api.ebay.com/buy/browse/v1/item_summary/search?limit=50';

    if (!searchQuery) {
      return res.status(400).json({ error: 'Missing search query (`q`) parameter.' });
    }

    if (searchQuery) {
      apiUrl += `&q=${encodeURIComponent(searchQuery)}`;
    } 

    if (categoryId) {
      apiUrl += `&category_ids=${encodeURIComponent(categoryId)}`;
    }
    
    // ✅ Log the full URL and inputs
    console.log('🟡 Incoming request:', { searchQuery, categoryId });
    console.log('🔵 Final eBay URL:', apiUrl);

    const response = await axios.get(apiUrl, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    res.json(response.data.itemSummaries || []);
  } catch (err) {
    console.error('Error fetching from eBay:', err.message);
    res.status(500).json({ error: 'Failed to fetch data from eBay' });
  }
  console.log('eBay API Response:', response.data);
};