import React from 'react';
import './StaticPage.css';

const SHIPPING_OPTIONS = [
  { name: 'Standard Delivery', time: '3–5 Business Days', price: '₹99', free: 'Free over ₹999' },
  { name: 'Express Delivery', time: '1–2 Business Days', price: '₹199', free: 'Free over ₹2,999' },
  { name: 'Same-Day Delivery', time: 'By 9 PM today', price: '₹299', free: 'Select cities only' },
];

const Shipping = () => (
  <main className="static-page page-enter">
    <div className="static-page__header-block">
      <span className="static-page__eyebrow">Shipping Information</span>
      <h1>Fast, reliable delivery across India</h1>
      <p>We partner with top logistics providers to ensure your orders arrive on time, every time.</p>
    </div>

    <div className="container static-page__body">
      <div className="shipping-table">
        {SHIPPING_OPTIONS.map(opt => (
          <div key={opt.name} className="shipping-row">
            <div>
              <h3>{opt.name}</h3>
              <p className="text-muted">{opt.free}</p>
            </div>
            <div className="shipping-row__time">{opt.time}</div>
            <div className="shipping-row__price">{opt.price}</div>
          </div>
        ))}
      </div>

      <div className="static-page__policy-block">
        <h3>Shipping Policy</h3>
        <ul>
          <li>Orders placed before <strong>2 PM</strong> are dispatched the same day (business days).</li>
          <li>Tracking details are emailed and visible in My Orders within 24 hours of dispatch.</li>
          <li>We currently ship to <strong>all 28 states and 8 union territories</strong> of India.</li>
          <li>Remote pincodes may take 1–2 additional days.</li>
          <li>Shipping charges are calculated at checkout based on your pincode and order total.</li>
        </ul>
      </div>

      <div className="static-page__cta-block">
        <h3>Questions about your shipment?</h3>
        <p>Contact us at <strong>support@luxe.com</strong> or chat with our assistant.</p>
      </div>
    </div>
  </main>
);

export default Shipping;
