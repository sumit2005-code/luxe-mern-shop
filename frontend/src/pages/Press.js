import React from 'react';
import './StaticPage.css';

const PRESS = [
  { outlet: 'TechCrunch', headline: '"LUXE is redefining what a modern ecommerce experience looks like"', date: 'March 2024' },
  { outlet: 'Forbes India', headline: '"The startup that grew 400% in 18 months without a single ad"', date: 'January 2024' },
  { outlet: 'Economic Times', headline: '"LUXE hits ₹100Cr GMV — and they\'re just getting started"', date: 'November 2023' },
  { outlet: 'Inc42', headline: '"How LUXE is winning Gen-Z shoppers with design and trust"', date: 'September 2023' },
];

const Press = () => (
  <main className="static-page page-enter">
    <div className="static-page__header-block">
      <span className="static-page__eyebrow">Press</span>
      <h1>LUXE in the news</h1>
      <p>For press inquiries, contact <strong>press@luxe.com</strong></p>
    </div>

    <div className="container static-page__body">
      <div className="press-grid">
        {PRESS.map(p => (
          <div key={p.headline} className="press-card card">
            <div className="card-body">
              <p className="press-card__outlet">{p.outlet}</p>
              <h3 className="press-card__headline">"{p.headline}"</h3>
              <p className="press-card__date text-muted">{p.date}</p>
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 12, paddingLeft: 0 }}>Read article →</button>
            </div>
          </div>
        ))}
      </div>

      <div className="static-page__cta-block">
        <h3>Media Kit</h3>
        <p>Download our logos, brand assets, and product screenshots for press use.</p>
        <button className="btn btn-accent" style={{ marginTop: 16 }}>Download Media Kit</button>
      </div>
    </div>
  </main>
);

export default Press;
