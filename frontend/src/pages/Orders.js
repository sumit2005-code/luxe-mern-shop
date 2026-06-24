import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { FiPackage, FiArrowRight } from 'react-icons/fi';
import './Orders.css';

const STATUS_COLORS = {
  Pending: { bg: '#fff8ed', color: '#d4924a' },
  Processing: { bg: '#eef2fb', color: '#4a6fb5' },
  Shipped: { bg: '#eef2fb', color: '#4a6fb5' },
  Delivered: { bg: 'var(--success-light)', color: 'var(--success)' },
  Cancelled: { bg: 'var(--error-light)', color: 'var(--error)' }
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await API.get('/orders/my');
        setOrders(data.orders || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return (
    <div className="orders-loading"><div className="spinner" /></div>
  );

  if (orders.length === 0) return (
    <main className="orders-empty page-enter">
      <FiPackage size={56} className="text-muted" />
      <h2>No orders yet</h2>
      <p className="text-muted">When you place an order, it will show up here.</p>
      <Link to="/products" className="btn btn-accent btn-lg mt-4">Start Shopping</Link>
    </main>
  );

  return (
    <main className="orders-page page-enter">
      <div className="container">
        <h1>My Orders</h1>
        <div className="orders-list">
          {orders.map(order => {
            const statusStyle = STATUS_COLORS[order.status] || STATUS_COLORS.Pending;
            return (
              <Link key={order._id} to={`/orders/${order._id}`} className="order-card">
                <div className="order-card__main">
                  <div>
                    <p className="order-card__id">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-muted">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                  <span className="badge" style={{ background: statusStyle.bg, color: statusStyle.color }}>
                    {order.status}
                  </span>
                </div>
                <div className="order-card__items">
                  {order.orderItems.slice(0, 4).map((item, i) => (
                    <img key={i} src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'} alt={item.name}
                      onError={e => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'; }} />
                  ))}
                  {order.orderItems.length > 4 && <div className="order-card__more">+{order.orderItems.length - 4}</div>}
                </div>
                <div className="order-card__footer">
                  <p>{order.orderItems.length} item{order.orderItems.length !== 1 ? 's' : ''}</p>
                  <div className="flex-center gap-2">
                    <p className="fw-600">₹{order.totalPrice.toLocaleString()}</p>
                    <FiArrowRight size={14} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default Orders;
