import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api';
import { FiCheck, FiPackage, FiTruck, FiHome } from 'react-icons/fi';
import './OrderDetail.css';

const STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];
const STEP_ICONS = [FiPackage, FiPackage, FiTruck, FiHome];

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await API.get(`/orders/${id}`);
        setOrder(data.order);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (loading) return <div className="orders-loading"><div className="spinner" /></div>;
  if (!order) return (
    <div className="orders-empty">
      <h2>Order not found</h2>
      <Link to="/orders" className="btn btn-accent mt-4">Back to Orders</Link>
    </div>
  );

  const currentStep = order.status === 'Cancelled' ? -1 : STEPS.indexOf(order.status);

  return (
    <main className="order-detail page-enter">
      <div className="container">
        <Link to="/orders" className="back-link">← Back to Orders</Link>

        <div className="order-detail__header">
          <div>
            <h1>Order #{order._id.slice(-8).toUpperCase()}</h1>
            <p className="text-muted">Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <span className="badge badge-accent" style={{ fontSize: '0.8rem', padding: '6px 16px' }}>{order.status}</span>
        </div>

        {/* Tracker */}
        {order.status !== 'Cancelled' && (
          <div className="order-tracker">
            {STEPS.map((s, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <div key={s} className={`tracker-step ${i <= currentStep ? 'active' : ''}`}>
                  <div className="tracker-step__icon">
                    {i < currentStep ? <FiCheck size={16} /> : <Icon size={16} />}
                  </div>
                  <span>{s}</span>
                  {i < STEPS.length - 1 && <div className="tracker-line" />}
                </div>
              );
            })}
          </div>
        )}

        <div className="order-detail__grid">
          {/* Items */}
          <div className="order-detail__items">
            <h3>Items</h3>
            {order.orderItems.map((item, i) => (
              <div key={i} className="order-detail__item">
                <img src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'} alt={item.name}
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'; }} />
                <div>
                  <p className="fw-600">{item.name}</p>
                  <p className="text-muted">Qty: {item.quantity} × ₹{item.price.toLocaleString()}</p>
                </div>
                <p className="fw-600">₹{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>

          {/* Side info */}
          <div className="order-detail__side">
            <div className="order-detail__card">
              <h4>Shipping Address</h4>
              <p>{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.address}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country}</p>
              <p className="mt-2">{order.shippingAddress.phone}</p>
            </div>
            <div className="order-detail__card">
              <h4>Payment</h4>
              <p>{order.paymentMethod}</p>
              <p className={order.isPaid ? 'text-success' : 'text-muted'}>
                {order.isPaid ? 'Paid' : 'Payment pending'}
              </p>
            </div>
            <div className="order-detail__card">
              <h4>Order Summary</h4>
              <div className="cart-summary__rows">
                <div className="cart-summary__row"><span>Subtotal</span><span>₹{order.itemsPrice.toLocaleString()}</span></div>
                <div className="cart-summary__row"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `₹${order.shippingPrice}`}</span></div>
                <div className="cart-summary__row"><span>Tax</span><span>₹{order.taxPrice.toLocaleString()}</span></div>
                <div className="cart-summary__divider" />
                <div className="cart-summary__row cart-summary__total"><span>Total</span><span>₹{order.totalPrice.toLocaleString()}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default OrderDetail;
