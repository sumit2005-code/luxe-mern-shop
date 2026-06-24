import React, { useState } from 'react';
import './StaticPage.css';

const FAQS = [
  { q: 'How do I track my order?', a: 'Go to My Orders in your account. Each order shows a live status from Processing → Shipped → Delivered.' },
  { q: 'Can I change or cancel my order?', a: 'Orders can be cancelled within 1 hour of placing them, before they are shipped. Go to My Orders and tap Cancel.' },
  { q: 'What payment methods do you accept?', a: 'We accept Credit/Debit cards (Visa, Mastercard, Amex) via Stripe, UPI, Net Banking, and Cash on Delivery.' },
  { q: 'How long does delivery take?', a: 'Standard delivery takes 3–5 business days. Express (1–2 days) is available at checkout for select pincodes.' },
  { q: 'Is my payment information secure?', a: 'Yes. Card payments are processed by Stripe, which is PCI-DSS Level 1 certified. We never store your card details.' },
  { q: 'Do you ship internationally?', a: 'Currently we ship across India. International shipping is coming soon — sign up for updates!' },
  { q: 'How do I return an item?', a: 'Initiate a return from My Orders within 30 days of delivery. We arrange a free pickup and process your refund within 5–7 days.' },
];

const HelpCenter = () => {
  const [open, setOpen] = useState(null);

  return (
    <main className="static-page page-enter">
      <div className="static-page__header-block">
        <span className="static-page__eyebrow">Help Center</span>
        <h1>How can we help?</h1>
        <p>Find quick answers below, or reach us at <strong>support@luxe.com</strong></p>
      </div>

      <div className="container static-page__body">
        <div className="faq-list">
          {FAQS.map((item, i) => (
            <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
              <button className="faq-item__q" onClick={() => setOpen(open === i ? null : i)}>
                {item.q}
                <span className="faq-item__chevron">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <div className="faq-item__a">{item.a}</div>}
            </div>
          ))}
        </div>

        <div className="static-page__cta-block">
          <h3>Still need help?</h3>
          <p>Our support team is available 24/7.</p>
          <a href="/contact" className="btn btn-accent" style={{ marginTop: 16, display: 'inline-flex' }}>Contact Us</a>
        </div>
      </div>
    </main>
  );
};

export default HelpCenter;
