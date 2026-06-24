import React from 'react';
import './StaticPage.css';

const ROLES = [
  { title: 'Senior Frontend Engineer', dept: 'Engineering', location: 'Remote', type: 'Full-time' },
  { title: 'Product Designer (UI/UX)', dept: 'Design', location: 'Bangalore', type: 'Full-time' },
  { title: 'Growth Marketing Manager', dept: 'Marketing', location: 'Mumbai', type: 'Full-time' },
  { title: 'Backend Engineer — Node.js', dept: 'Engineering', location: 'Remote', type: 'Full-time' },
  { title: 'Customer Success Lead', dept: 'Support', location: 'Delhi', type: 'Full-time' },
  { title: 'Data Analyst', dept: 'Analytics', location: 'Hybrid', type: 'Full-time' },
];

const Careers = () => (
  <main className="static-page page-enter">
    <div className="static-page__header-block">
      <span className="static-page__eyebrow">Careers</span>
      <h1>Build the future of shopping with us</h1>
      <p>We're a small team doing big things. If you love great products, great design, and making a real impact — you'll fit right in.</p>
    </div>

    <div className="container static-page__body">
      <div className="static-page__intro">
        <h2>Open Roles</h2>
      </div>
      <div className="careers-grid">
        {ROLES.map(r => (
          <div key={r.title} className="career-card card">
            <div className="card-body">
              <div className="career-card__dept">{r.dept}</div>
              <h3 className="career-card__title">{r.title}</h3>
              <div className="career-card__meta">
                <span>📍 {r.location}</span>
                <span>🕐 {r.type}</span>
              </div>
              <button className="btn btn-outline btn-sm" style={{ marginTop: 16 }}>Apply Now</button>
            </div>
          </div>
        ))}
      </div>

      <div className="static-page__cta-block">
        <h3>Don't see your role?</h3>
        <p>Send your resume and a note about what you'd build at LUXE to <strong>careers@luxe.com</strong></p>
      </div>
    </div>
  </main>
);

export default Careers;
