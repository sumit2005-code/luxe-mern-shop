const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');

const FIRST_NAMES = ['Aarav', 'Priya', 'Rohan', 'Ananya', 'Vikram', 'Sneha', 'Karan', 'Isha', 'Arjun', 'Meera', 'Aditya', 'Pooja', 'Rahul', 'Divya', 'Sahil'];
const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Surat', 'Lucknow', 'Indore'];

// @route GET /api/live-sales
// @desc  Returns a feed of recent purchases for the "live sales" social-proof widget.
//        Uses real recent orders when available, and fills in with realistic
//        simulated activity (built from real product data) so the feature works
//        immediately on a fresh/empty database too.
router.get('/', async (req, res) => {
  try {
    const realOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('user', 'name')
      .lean();

    const realEvents = realOrders.flatMap(order =>
      (order.orderItems || []).slice(0, 1).map(item => ({
        id: order._id + '-' + item.product,
        name: order.user?.name?.split(' ')[0] || 'Someone',
        city: CITIES[Math.floor(Math.random() * CITIES.length)],
        product: item.name,
        image: item.image,
        price: item.price,
        timeAgo: timeAgo(order.createdAt),
        createdAt: order.createdAt
      }))
    );

    let events = realEvents;

    // Backfill with simulated-but-realistic events from actual catalog products
    if (events.length < 8) {
      const products = await Product.find().limit(20).lean();
      if (products.length > 0) {
        const needed = 8 - events.length;
        const simulated = Array.from({ length: needed }).map((_, i) => {
          const p = products[Math.floor(Math.random() * products.length)];
          return {
            id: 'sim-' + i + '-' + Date.now(),
            name: FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)],
            city: CITIES[Math.floor(Math.random() * CITIES.length)],
            product: p.name,
            image: p.images?.[0] || '',
            price: p.price,
            timeAgo: `${Math.floor(Math.random() * 50) + 1} minutes ago`,
            createdAt: new Date(Date.now() - Math.random() * 1000 * 60 * 60),
            simulated: true
          };
        });
        events = [...events, ...simulated];
      }
    }

    events.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ success: true, events: events.slice(0, 10) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

function timeAgo(date) {
  const seconds = Math.floor((Date.now() - new Date(date)) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

module.exports = router;
