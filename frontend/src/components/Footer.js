import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-mark">◆</span> LUXE
          </div>
          <p>Modern shopping, thoughtfully crafted for every style.</p>
          <div className="footer__social">
            {['Twitter', 'Instagram', 'Pinterest', 'Facebook'].map(s => (
              <a key={s} href="#!" aria-label={s} className="footer__social-btn">{s[0]}</a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4>Shop</h4>
          {['Electronics', 'Clothing', 'Shoes', 'Accessories', 'Home & Living', 'Beauty'].map(c => (
            <Link key={c} to={`/products?category=${c}`}>{c}</Link>
          ))}
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/press">Press</Link>
          <Link to="/sustainability">Sustainability</Link>
        </div>

        <div className="footer__col">
          <h4>Support</h4>
          <Link to="/help">Help Center</Link>
          <Link to="/returns">Returns</Link>
          <Link to="/shipping">Shipping Info</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} LUXE. All rights reserved.</p>
        <div className="footer__legal">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/cookies">Cookies</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
