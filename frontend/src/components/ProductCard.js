import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiShoppingBag, FiHeart, FiEye, FiStar } from 'react-icons/fi';
import './ProductCard.css';

const Stars = ({ rating }) => (
  <div className="stars">
    {[1, 2, 3, 4, 5].map(i => (
      <FiStar key={i} size={11} className={i <= Math.round(rating) ? 'star' : 'star-empty'} fill={i <= Math.round(rating) ? 'currentColor' : 'none'} />
    ))}
  </div>
);

const PLACEHOLDER = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);

  const img = product.images?.[imgIdx] || PLACEHOLDER;
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-card card">
      {/* Image */}
      <div className="product-card__img-wrap">
        <Link to={`/products/${product._id}`}>
          <img
            src={img}
            alt={product.name}
            className="product-card__img"
            onError={e => { e.target.src = PLACEHOLDER; }}
            onMouseEnter={() => product.images?.length > 1 && setImgIdx(1)}
            onMouseLeave={() => setImgIdx(0)}
          />
        </Link>

        {/* Overlays */}
        {discount > 0 && <span className="product-card__discount">-{discount}%</span>}
        {product.stock === 0 && <span className="product-card__out-of-stock">Out of Stock</span>}

        {/* Actions */}
        <div className="product-card__actions">
          <button
            className={`product-card__action-btn ${liked ? 'liked' : ''}`}
            onClick={() => setLiked(!liked)}
            aria-label="Wishlist"
          >
            <FiHeart size={16} fill={liked ? 'currentColor' : 'none'} />
          </button>
          <Link to={`/products/${product._id}`} className="product-card__action-btn" aria-label="Quick view">
            <FiEye size={16} />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="card-body product-card__body">
        {product.brand && <p className="product-card__brand">{product.brand}</p>}
        <Link to={`/products/${product._id}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>

        {product.numReviews > 0 && (
          <div className="product-card__rating">
            <Stars rating={product.ratings} />
            <span className="product-card__reviews">({product.numReviews})</span>
          </div>
        )}

        <div className="product-card__footer">
          <div className="product-card__price">
            <span className="product-card__price-current">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="product-card__price-original">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            className="product-card__add-btn btn btn-primary btn-sm"
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
          >
            <FiShoppingBag size={13} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
