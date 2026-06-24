const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Stripe is initialized lazily so the server still boots if the key is a placeholder
const getStripe = () => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || key.includes('XXXX')) return null;
  return require('stripe')(key);
};

// @route POST /api/payment/create-intent
// @desc  Create a Stripe PaymentIntent for the given amount (in INR)
router.post('/create-intent', protect, async (req, res) => {
  try {
    const stripe = getStripe();
    const { amount } = req.body; // amount in rupees

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    if (!stripe) {
      // Demo mode — no real Stripe key configured. Return a fake client secret
      // so the frontend test-mode card flow still works end-to-end visually.
      return res.json({
        success: true,
        demo: true,
        clientSecret: 'demo_secret_' + Math.random().toString(36).slice(2),
        message: 'Stripe key not configured — running in demo mode'
      });
    }

    // Stripe expects the smallest currency unit (paise for INR)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'inr',
      automatic_payment_methods: { enabled: true },
      metadata: { userId: req.user._id.toString() }
    });

    res.json({ success: true, clientSecret: paymentIntent.client_secret, demo: false });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/payment/config
// @desc  Expose the publishable key to the frontend
router.get('/config', (req, res) => {
  const pubKey = process.env.STRIPE_PUBLISHABLE_KEY || '';
  res.json({
    publishableKey: pubKey,
    demo: !pubKey || pubKey.includes('XXXX')
  });
});

module.exports = router;
