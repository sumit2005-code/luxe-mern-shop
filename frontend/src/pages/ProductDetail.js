import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api';
import { useCart } from '../context/CartContext';
import { FiShoppingBag, FiHeart, FiStar, FiTruck, FiShield, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './ProductDetail.css';

const Stars = ({ rating, size = 14 }) => (
  <div className="stars">
    {[1,2,3,4,5].map(i => (
      <FiStar key={i} size={size} fill={i <= Math.round(rating) ? 'currentColor' : 'none'}
        className={i <= Math.round(rating) ? 'star' : 'star-empty'} />
    ))}
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data.product);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return (
    <div className="product-detail-loading">
      <div className="spinner" />
    </div>
  );

  if (!product) return (
    <div className="product-detail-error">
      <h2>Product not found</h2>
      <Link to="/products" className="btn btn-accent mt-4">Back to Products</Link>
    </div>
  );

  const images = product.images?.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'];

  const discount = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <main className="product-detail page-enter">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link> /
          <Link to="/products">Products</Link> /
          <Link to={`/products?category=${product.category}`}>{product.category}</Link> /
          <span>{product.name}</span>
        </nav>

        <div className="product-detail__grid">
          {/* Gallery */}
          <div className="product-detail__gallery">
            <div className="product-detail__main-img">
              <img src={images[activeImg]} alt={product.name}
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'; }} />
              {images.length > 1 && (
                <>
                  <button className="gallery-nav left" onClick={() => setActiveImg(i => (i - 1 + images.length) % images.length)}>
                    <FiChevronLeft />
                  </button>
                  <button className="gallery-nav right" onClick={() => setActiveImg(i => (i + 1) % images.length)}>
                    <FiChevronRight />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="product-detail__thumbs">
                {images.map((img, i) => (
                  <button key={i} className={`product-detail__thumb ${i === activeImg ? 'active' : ''}`}
                    onClick={() => setActiveImg(i)}>
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-detail__info">
            {product.brand && <p className="product-detail__brand">{product.brand}</p>}
            <h1 className="product-detail__name">{product.name}</h1>

            {product.numReviews > 0 && (
              <div className="product-detail__rating">
                <Stars rating={product.ratings} size={16} />
                <span>{product.ratings.toFixed(1)} ({product.numReviews} reviews)</span>
              </div>
            )}

            <div className="product-detail__price-row">
              <span className="product-detail__price">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="product-detail__original">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="badge badge-accent">{discount}% off</span>
                </>
              )}
            </div>

            <p className="product-detail__desc">{product.description}</p>

            {/* Stock */}
            <div className="product-detail__stock">
              {product.stock > 10
                ? <span className="badge badge-success">In Stock</span>
                : product.stock > 0
                ? <span className="badge" style={{ background: '#fff8ed', color: '#d4924a' }}>Only {product.stock} left</span>
                : <span className="badge badge-error">Out of Stock</span>
              }
            </div>

            {/* Quantity */}
            <div className="product-detail__qty">
              <label>Quantity</label>
              <div className="qty-control">
                <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  disabled={qty >= product.stock}>+</button>
              </div>
            </div>

            {/* CTA */}
            <div className="product-detail__cta">
              <button className="btn btn-accent btn-lg product-detail__add"
                onClick={() => addToCart(product, qty)}
                disabled={product.stock === 0}>
                <FiShoppingBag /> Add to Cart
              </button>
              <button
                className={`btn btn-outline btn-icon btn-lg ${liked ? 'liked-btn' : ''}`}
                onClick={() => setLiked(!liked)}>
                <FiHeart size={18} fill={liked ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="product-detail__trust">
              <div className="trust-item">
                <FiTruck size={16} />
                <span>Free shipping on orders over ₹999</span>
              </div>
              <div className="trust-item">
                <FiShield size={16} />
                <span>Secure & encrypted payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
