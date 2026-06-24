import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = cartTotal > 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18);
  const total = cartTotal + shipping + tax;

  if (cart.length === 0) return (
    <main className="cart-empty page-enter">
      <div className="cart-empty__content">
        <FiShoppingBag size={56} className="cart-empty__icon" />
        <h2>Your cart is empty</h2>
        <p>Start shopping to fill it up.</p>
        <Link to="/products" className="btn btn-accent btn-lg mt-4">
          Browse Products <FiArrowRight />
        </Link>
      </div>
    </main>
  );

  return (
    <main className="cart-page page-enter">
      <div className="container">
        <div className="cart-page__header">
          <h1>Shopping Cart</h1>
          <button className="btn btn-ghost" onClick={clearCart}>Clear all</button>
        </div>

        <div className="cart-page__body">
          {/* Items */}
          <div className="cart-items">
            {cart.map(item => (
              <div key={item._id} className="cart-item">
                <img
                  src={item.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80'}
                  alt={item.name}
                  className="cart-item__img"
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80'; }}
                />
                <div className="cart-item__info">
                  <p className="cart-item__brand">{item.brand}</p>
                  <Link to={`/products/${item._id}`}>
                    <h3 className="cart-item__name">{item.name}</h3>
                  </Link>
                  <p className="cart-item__price">₹{item.price.toLocaleString()}</p>
                </div>
                <div className="cart-item__controls">
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity - 1)}>
                      <FiMinus size={13} />
                    </button>
                    <span>{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}>
                      <FiPlus size={13} />
                    </button>
                  </div>
                  <p className="cart-item__subtotal">₹{(item.price * item.quantity).toLocaleString()}</p>
                  <button className="btn btn-ghost btn-icon cart-item__remove" onClick={() => removeFromCart(item._id)}>
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <div className="cart-summary__card">
              <h3>Order Summary</h3>
              <div className="cart-summary__rows">
                <div className="cart-summary__row">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="cart-summary__row">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-success' : ''}>
                    {shipping === 0 ? 'Free' : `₹${shipping}`}
                  </span>
                </div>
                <div className="cart-summary__row">
                  <span>GST (18%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>
                <div className="cart-summary__divider" />
                <div className="cart-summary__row cart-summary__total">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>
              {shipping > 0 && (
                <p className="cart-summary__free-shipping">
                  Add ₹{(999 - cartTotal).toLocaleString()} more for free shipping
                </p>
              )}
              <button className="btn btn-accent btn-lg" style={{ width: '100%' }}
                onClick={() => navigate('/checkout')}>
                Proceed to Checkout <FiArrowRight />
              </button>
              <Link to="/products" className="cart-summary__continue">
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
