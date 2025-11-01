const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const authMiddleware = require('../middleware/authMiddleware');


// Example protected route
router.get('/:userId', authMiddleware, async (req, res) => {
  const userId = req.params.userId;

  if (req.userId !== userId) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  // Your DB logic here (fetch cart)
  res.json({ items: [] }); // Replace with real data
});

// Get cart
router.get('/:userId', async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId });
  res.json(cart || { userId: req.params.userId, items: [] });
});

// Add/update item in cart
router.post('/:userId', async (req, res) => {
  const { item, quantity } = req.body;

  let cart = await Cart.findOne({ userId: req.params.userId });
  if (!cart) {
    cart = new Cart({ userId: req.params.userId, items: [] });
  }

  const existing = cart.items.find(i => i.itemId === item.itemId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ ...item, quantity });
  }

  await cart.save();
  res.json(cart);
});

// Clear cart
router.delete('/:userId', async (req, res) => {
  await Cart.deleteOne({ userId: req.params.userId });
  res.sendStatus(204);
});

// PATCH: Update quantity
router.patch('/:userId/item/:itemId', async (req, res) => {
  const { userId, itemId } = req.params;
  const { action } = req.body; // 'increase' or 'decrease'

  const cart = await Cart.findOne({ userId });
  if (!cart) return res.status(404).json({ error: 'Cart not found' });

  const item = cart.items.find(i => i.itemId === itemId);
  if (!item) return res.status(404).json({ error: 'Item not found' });

  if (action === 'increase') {
    item.quantity += 1;
  } else if (action === 'decrease') {
    item.quantity -= 1;
    if (item.quantity <= 0) {
      cart.items = cart.items.filter(i => i.itemId !== itemId);
    }
  }

  await cart.save();
  res.json(cart);
});

module.exports = router;

