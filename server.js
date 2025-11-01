// Load environment variables
require('dotenv').config();

// Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');
const ebayRoutes = require('./routes/ebayRoutes');
const cartRoutes = require('./routes/cart');
const authRoutes = require('./routes/auth');


//
const { searchEbay, getAllEbayCategories } = require('./controllers/ebayController');

// Initialize app
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Built-in body parser

// Routes
app.use('/api/tasks', taskRoutes);
app.use('/api/ebay-search', ebayRoutes);
app.use('/api/ebay', ebayRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/auth', authRoutes);

//
app.get('/api/categories', getAllEbayCategories);

// Root route
app.get('/', (req, res) => {
  res.send('API Running');
});


// Database connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Start server
const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));