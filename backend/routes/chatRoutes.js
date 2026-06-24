const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// ── Simple rule-based assistant (works with zero configuration) ──
// If OPENAI_API_KEY is set in .env, we use it for smarter, more natural replies.
// Otherwise we fall back to intent matching + live product lookups, so the
// chat box is fully functional out of the box for local testing/demo.

const FAQ = [
  { keys: ['shipping', 'delivery'], reply: "We offer free shipping on orders over ₹999. Standard delivery takes 3–5 business days." },
  { keys: ['return', 'refund', 'exchange'], reply: "You can return any item within 30 days of delivery for a full refund — no questions asked." },
  { keys: ['payment', 'pay', 'card', 'upi'], reply: "We accept Credit/Debit cards, UPI, Net Banking, and Cash on Delivery. Card payments are securely processed via Stripe." },
  { keys: ['track', 'order status', 'where is my order'], reply: "You can track any order from the 'My Orders' page in your account — it shows live status from Processing to Delivered." },
  { keys: ['discount', 'coupon', 'offer', 'sale'], reply: "Check out our current promotions on the homepage — we regularly run seasonal sales up to 50% off!" },
  { keys: ['contact', 'support', 'help', 'human'], reply: "I'm here to help! For anything I can't answer, email support@luxe.com and our team will respond within 24 hours." },
  { keys: ['size', 'sizing', 'fit'], reply: "Each product page includes a size guide. If you're between sizes, we generally recommend sizing up for the most comfortable fit." },
  { keys: ['cancel'], reply: "Orders can be cancelled within 1 hour of placing them from the 'My Orders' page, as long as they haven't shipped yet." },
];

const GREETINGS = ['hi', 'hello', 'hey', 'yo', 'hola'];

async function findProductMatch(message) {
  const words = message.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  if (words.length === 0) return [];
  try {
    const regexes = words.map(w => new RegExp(w, 'i'));
    const products = await Product.find({
      $or: [
        { name: { $in: regexes } },
        { category: { $in: regexes } },
        { brand: { $in: regexes } },
        { tags: { $in: regexes } }
      ]
    }).limit(3);
    return products;
  } catch {
    return [];
  }
}

async function ruleBasedReply(message) {
  const lower = message.toLowerCase().trim();

  if (GREETINGS.some(g => lower === g || lower.startsWith(g + ' ') || lower.startsWith(g + '!'))) {
    return { reply: "Hey there! 👋 I'm LUXE's shopping assistant. Ask me about products, orders, shipping, or returns.", products: [] };
  }

  for (const item of FAQ) {
    if (item.keys.some(k => lower.includes(k))) {
      return { reply: item.reply, products: [] };
    }
  }

  if (/find|show|looking for|search|recommend|suggest/.test(lower)) {
    const products = await findProductMatch(lower);
    if (products.length > 0) {
      return {
        reply: `I found ${products.length} item${products.length > 1 ? 's' : ''} that might be what you're looking for:`,
        products
      };
    }
    return { reply: "I couldn't find an exact match — try browsing our Products page, or tell me a category like Electronics, Clothing, or Shoes.", products: [] };
  }

  // Generic product keyword fallback
  const products = await findProductMatch(lower);
  if (products.length > 0) {
    return { reply: "Here's what I found related to that:", products };
  }

  return {
    reply: "I'm not totally sure about that one — but I can help with orders, shipping, returns, payments, or finding products. What would you like to know?",
    products: []
  };
}

async function groqReply(message, history) {
  const apiKey = process.env.GROQ_API_KEY;

  const systemPrompt = `You are a friendly, concise shopping assistant for "LUXE", an online ecommerce store selling Electronics, Clothing, Shoes, Accessories, Home goods, Beauty, Sports, and Books. Keep replies short (2-3 sentences max), warm, and helpful. Don't invent specific order numbers, tracking info, or prices — direct users to their Orders page or support@luxe.com for account-specific questions.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-6).map(h => ({ role: h.role === 'bot' ? 'assistant' : 'user', content: h.text })),
    { role: 'user', content: message }
  ];

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages,
      max_tokens: 200,
      temperature: 0.6
    })
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq API error: ${err}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || "Sorry, I didn't catch that — could you rephrase?";
}

// @route POST /api/chat
router.post('/', async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (apiKey && apiKey.length > 10) {
      try {
        const reply = await groqReply(message, history);
        const products = /find|show|looking for|recommend|suggest/.test(message.toLowerCase())
          ? await findProductMatch(message)
          : [];
        return res.json({ success: true, reply, products, mode: 'groq-ai' });
      } catch (err) {
        // Fall through to rule-based if Groq call fails
      }
    }

    const { reply, products } = await ruleBasedReply(message);
    res.json({ success: true, reply, products, mode: 'rule-based' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
