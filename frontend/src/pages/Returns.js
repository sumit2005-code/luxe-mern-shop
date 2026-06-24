import React from 'react';
import './StaticPage.css';

const STEPS = [
  { num: '01', title: 'Go to My Orders', desc: 'Log in and find the order containing the item you want to return.' },
  { num: '02', title: 'Select Items', desc: 'Choose the item(s) and the reason for return. Takes less than 60 seconds.' },
  { num: '03', title: 'We Pick It Up', desc: 'Our courier partner will collect the item from your address — free of charge.' },
  { num: '04', title: 'Get Your Refund', desc: 'Refund is processed within 5–7 business days to your original payment method.' },
];

const Returns = () => (
  <main className="static-page page-enter">
    <div className="static-page__header-block">
      <span className="static-page__eyebrow">Returns & Refunds</span>
      <h1>30-Day Hassle-Free Returns</h1>
      <p>Not happy? We'll make it right — no questions asked.</p>
    </div>

    <div className="container static-page__body">
      <div className="returns-steps">
        {STEPS.map(s => (
          <div key={s.num} className="returns-step">
            <div className="returns-step__num">{s.num}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="static-page__policy-block">
        <h3>Return Policy Details</h3>
        <ul>
          <li>Items must be unused, unwashed, and in original packaging.</li>
          <li>Return window: <strong>30 days</strong> from the date of delivery.</li>
          <li>Electronics must include all original accessories and packaging.</li>
          <li>Customised or personalised items are non-returnable.</li>
          <li>Refund is issued to your original payment method (card, UPI, or bank account for COD).</li>
        </ul>
      </div>

      <div className="static-page__cta-block">
        <h3>Need to start a return?</h3>
        <p>Go to your account → My Orders → Select the order.</p>
        <a href="/orders" className="btn btn-accent" style={{ marginTop: 16, display: 'inline-flex' }}>My Orders</a>
      </div>
    </div>
  </main>
);

export default Returns;
