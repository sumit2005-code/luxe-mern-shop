const express = require('express');
const router = express.Router();

// Cart is managed on client side with localStorage
// These routes are for syncing cart with server if needed

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Cart is managed client-side' });
});

module.exports = router;
