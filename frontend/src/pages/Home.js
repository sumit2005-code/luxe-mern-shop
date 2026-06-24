import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import ProductCard from '../components/ProductCard';
import { FiArrowRight, FiTruck, FiShield, FiRefreshCw, FiHeadphones, FiUsers, FiTrendingUp } from 'react-icons/fi';
import './Home.css';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=85',
  'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1400&q=85',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&q=85',
];

const CATEGORIES = [
  { name: 'Electronics', icon: '⚡', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80', desc: 'Cutting-edge tech' },
  { name: 'Clothing', icon: '👗', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80', desc: 'Style for every day' },
  { name: 'Shoes', icon: '👟', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', desc: 'Walk in comfort' },
  { name: 'Accessories', icon: '💎', img: 'https://images.unsplash.com/photo-1576502200916-3808e07386a5?w=600&q=80', desc: 'Complete any look' },
  { name: 'Home', icon: '🏠', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', desc: 'For your space' },
  { name: 'Beauty', icon: '✨', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', desc: 'Glow naturally' },
];

const FEATURES = [
  { icon: <FiTruck />, title: 'Free Shipping', desc: 'On orders over ₹999' },
  { icon: <FiShield />, title: 'Secure Payment', desc: '100% safe transactions' },
  { icon: <FiRefreshCw />, title: 'Easy Returns', desc: '30-day hassle-free' },
  { icon: <FiHeadphones />, title: '24/7 Support', desc: 'Always here for you' },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroIdx, setHeroIdx] = useState(0);
  const [liveEvents, setLiveEvents] = useState([]);
  const [liveShoppers, setLiveShoppers] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await API.get('/products/featured');
        setProducts(data.products || []);
      } catch {
        // Use placeholder products if API not connected
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  useEffect(() => {
    const fetchLive = async () => {
      try {
        const { data } = await API.get('/live-sales');
        setLiveEvents(data.events || []);
      } catch {
        setLiveEvents([]);
      }
    };
    fetchLive();
    // Simulate a fluctuating "shoppers online now" counter for a live feel
    setLiveShoppers(Math.floor(Math.random() * 80) + 120);
    const interval = setInterval(() => {
      setLiveShoppers(n => Math.max(80, n + Math.floor(Math.random() * 11) - 5));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIdx(i => (i + 1) % HERO_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="home page-enter">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__bg">
          {HERO_IMAGES.map((src, i) => (
            <img key={i} src={src} alt="" className={`hero__bg-img ${i === heroIdx ? 'active' : ''}`} />
          ))}
          <div className="hero__overlay" />
        </div>
        <div className="container hero__content">
          <p className="hero__eyebrow">New Arrivals 2024</p>
          <h1 className="hero__title">
            Discover Your<br />
            <em>Perfect Style</em>
          </h1>
          <p className="hero__subtitle">Curated collections from top brands worldwide.</p>
          <div className="hero__cta">
            <button className="btn btn-accent btn-lg" onClick={() => navigate('/products')}>
              Shop Now <FiArrowRight size={18} />
            </button>
            <button className="btn btn-outline btn-lg hero__btn-outline" onClick={() => navigate('/products?category=Electronics')}>
              Explore
            </button>
          </div>
        </div>
        <div className="hero__dots">
          {HERO_IMAGES.map((_, i) => (
            <button key={i} className={`hero__dot ${i === heroIdx ? 'active' : ''}`} onClick={() => setHeroIdx(i)} />
          ))}
        </div>
      </section>

      {/* ── Features Strip ── */}
      <section className="features-strip">
        <div className="container features-strip__grid">
          {FEATURES.map(f => (
            <div key={f.title} className="features-strip__item">
              <div className="features-strip__icon">{f.icon}</div>
              <div>
                <p className="features-strip__title">{f.title}</p>
                <p className="features-strip__desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Live Activity ── */}
      <section className="live-activity">
        <div className="container live-activity__inner">
          <div className="live-activity__stat">
            <span className="live-activity__pulse-dot" />
            <FiUsers size={16} />
            <span><strong>{liveShoppers}</strong> people shopping right now</span>
          </div>
          {liveEvents.length > 0 && (
            <div className="live-activity__ticker">
              <FiTrendingUp size={14} />
              <div className="live-activity__ticker-track">
                <div className="live-activity__ticker-scroll">
                  {[...liveEvents, ...liveEvents].map((ev, i) => (
                    <span key={i} className="live-activity__ticker-item">
                      <strong>{ev.name}</strong> bought {ev.product} · {ev.timeAgo}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <Link to="/products" className="section-link">View all <FiArrowRight size={14} /></Link>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map(cat => (
              <Link key={cat.name} to={`/products?category=${cat.name}`} className="category-card">
                <div className="category-card__img-wrap">
                  <img src={cat.img} alt={cat.name} />
                  <div className="category-card__overlay" />
                </div>
                <div className="category-card__content">
                  <span className="category-card__icon">{cat.icon}</span>
                  <h3>{cat.name}</h3>
                  <p>{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <Link to="/products" className="section-link">See all <FiArrowRight size={14} /></Link>
          </div>
          {loading ? (
            <div className="products-skeleton">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="product-skeleton-card">
                  <div className="skeleton" style={{ aspectRatio: '4/5' }} />
                  <div style={{ padding: 16 }}>
                    <div className="skeleton" style={{ height: 14, marginBottom: 8, width: '60%' }} />
                    <div className="skeleton" style={{ height: 18, marginBottom: 12 }} />
                    <div className="skeleton" style={{ height: 14, width: '40%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid-4">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          ) : (
            <div className="empty-products">
              <p>Connect your backend and seed some products to see them here!</p>
              <Link to="/products" className="btn btn-accent mt-4">Browse Products</Link>
            </div>
          )}
        </div>
      </section>

      {/* ── Promo Banner ── */}
      <section className="section promo-banner">
        <div className="container">
          <div className="promo-banner__inner">
            <div className="promo-banner__text">
              <span className="badge badge-accent mb-3">Limited Time</span>
              <h2>Up to 50% off<br />Summer Collection</h2>
              <p>Fresh drops every week. Don't miss out.</p>
              <button className="btn btn-primary btn-lg mt-4" onClick={() => navigate('/products')}>
                Shop the Sale <FiArrowRight />
              </button>
            </div>
            <div className="promo-banner__img">
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=80" alt="Sale" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
