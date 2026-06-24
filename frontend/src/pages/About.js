import React from 'react';
import './StaticPage.css';

const About = () => (
  <main className="static-page page-enter">
    <div className="static-page__hero">
      <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80" alt="About LUXE" />
      <div className="static-page__hero-overlay">
        <h1>Our Story</h1>
        <p>Built on the belief that great style should be accessible to everyone.</p>
      </div>
    </div>

    <div className="container static-page__body">
      <div className="static-page__intro">
        <span className="static-page__eyebrow">About LUXE</span>
        <h2>Shopping, reimagined for the modern world.</h2>
        <p>LUXE was founded in 2020 with a simple idea — bring together the best products from the world's top brands and deliver them to your door with speed, care, and transparency.</p>
      </div>

      <div className="static-page__values">
        {[
          { icon: '🌍', title: 'Global Reach', desc: 'Products sourced from 50+ countries, delivered to your doorstep.' },
          { icon: '✅', title: 'Curated Quality', desc: 'Every product is hand-selected and verified before listing.' },
          { icon: '♻️', title: 'Sustainable', desc: 'Packaging that is 100% recyclable and carbon-offset shipping.' },
          { icon: '❤️', title: 'Customer First', desc: '30-day hassle-free returns and 24/7 support, always.' },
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
          { number: '2M+', label: 'Happy Customers' },
          { number: '50K+', label: 'Products Listed' },
          { number: '120+', label: 'Countries Served' },
          { number: '4.9★', label: 'Average Rating' },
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

export default About;
