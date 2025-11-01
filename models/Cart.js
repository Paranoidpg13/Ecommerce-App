const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
  itemId: String,
  title: String,
  image: Object,
  price: Object,
  quantity: Number,
});

const CartSchema = new mongoose.Schema({
  userId: String, // if you're using authentication
  items: [CartItemSchema],
});

module.exports = mongoose.model('Cart', CartSchema);