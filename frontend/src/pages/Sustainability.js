import React from 'react';
import './StaticPage.css';

const Sustainability = () => (
  <main className="static-page page-enter">
    <div className="static-page__hero">
      <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1400&q=80" alt="Sustainability" />
      <div className="static-page__hero-overlay">
        <h1>Our Commitment to the Planet</h1>
        <p>Style and sustainability aren't opposites — they're the future.</p>
      </div>
    </div>

    <div className="container static-page__body">
      <div className="static-page__intro">
        <span className="static-page__eyebrow">Sustainability</span>
        <h2>We take our impact seriously.</h2>
        <p>From packaging to last-mile delivery, we make choices that are better for people and the planet.</p>
      </div>

      <div className="static-page__values">
        {[
          { icon: '📦', title: '100% Recyclable Packaging', desc: 'Every box, bag, and wrap we use is made from recycled or sustainably sourced materials.' },
          { icon: '🌱', title: 'Carbon-Offset Shipping', desc: 'We partner with verified offset programs to make every delivery climate-neutral.' },
          { icon: '🔁', title: 'Circular Returns', desc: 'Returned items are refurbished and re-listed rather than landfilled.' },
          { icon: '🏭', title: 'Ethical Sourcing', desc: 'All supplier partners sign our code of conduct for fair wages and safe conditions.' },
        ].map(v => (
          <div key={v.title} className="value-card">
            <span className="value-card__icon">{v.icon}</span>
            <h3>{v.title}</h3>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>

      <div className="static-page__stats">
        {[
          { number: '0', label: 'Single-use plastics' },
          { number: '92%', label: 'Packaging recycled' },
          { number: '50K', label: 'Trees planted in 2023' },
          { number: 'Net Zero', label: 'Target by 2030' },
        ].map(s => (
          <div key={s.label} className="stat-item">
            <p className="stat-item__number">{s.number}</p>
            <p className="stat-item__label">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </main>
);

export default Sustainability;
