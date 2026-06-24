// Run with: node seed.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound.',
    price: 7999, originalPrice: 11999, category: 'Electronics', brand: 'SonicWave',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80'],
    stock: 25, featured: true
  },
  {
    name: 'Minimalist Leather Backpack',
    description: 'Handcrafted full-grain leather backpack with padded laptop compartment. Perfect for work or travel.',
    price: 4599, originalPrice: 5999, category: 'Accessories', brand: 'Urban Trail',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80'],
    stock: 15, featured: true
  },
  {
    name: 'Classic Running Sneakers',
    description: 'Lightweight breathable sneakers engineered for comfort, with responsive cushioning for everyday runs.',
    price: 3499, originalPrice: 4499, category: 'Shoes', brand: 'StrideFlex',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80'],
    stock: 40, featured: true
  },
  {
    name: 'Oversized Cotton Hoodie',
    description: 'Soft, breathable cotton-blend hoodie with a relaxed fit. A timeless staple for any wardrobe.',
    price: 1899, originalPrice: 2499, category: 'Clothing', brand: 'Loomwear',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80'],
    stock: 60, featured: true
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Track your health 24/7 with heart rate monitoring, GPS, and a 7-day battery life.',
    price: 5999, originalPrice: 7999, category: 'Electronics', brand: 'PulseTech',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'],
    stock: 30, featured: true
  },
  {
    name: 'Ceramic Pour-Over Coffee Set',
    description: 'Elegant hand-glazed ceramic pour-over set for the perfect cup of coffee every morning.',
    price: 2299, originalPrice: 0, category: 'Home', brand: 'Brewhouse',
    images: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80'],
    stock: 20, featured: true
  },
  {
    name: 'Natural Glow Skincare Set',
    description: 'A 4-step skincare routine using natural botanical ingredients for radiant, healthy skin.',
    price: 1799, originalPrice: 2299, category: 'Beauty', brand: 'PureBloom',
    images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80'],
    stock: 35, featured: true
  },
  {
    name: 'Polarized Aviator Sunglasses',
    description: 'Classic aviator sunglasses with UV400 protection and a durable metal frame.',
    price: 1299, originalPrice: 1899, category: 'Accessories', brand: 'SunStyle',
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80'],
    stock: 50, featured: true
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    let admin = await User.findOne({ email: 'admin@luxe.com' });
    if (!admin) {
      admin = await User.create({ name: 'Admin', email: 'admin@luxe.com', password: 'admin123', role: 'admin' });
      console.log('Created admin user: admin@luxe.com / admin123');
    }

    const withSeller = products.map(p => ({ ...p, seller: admin._id }));
    await Product.insertMany(withSeller);
    console.log(`Seeded ${products.length} products`);

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
