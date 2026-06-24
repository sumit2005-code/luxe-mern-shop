import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { FiShoppingBag, FiX } from 'react-icons/fi';
import './LiveSalesFeed.css';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80';

const LiveSalesFeed = () => {
  const [events, setEvents] = useState([]);
  const [current, setCurrent] = useState(null);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const idxRef = useRef(0);
  const timersRef = useRef([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await API.get('/live-sales');
        setEvents(data.events || []);
      } catch {
        setEvents([]);
      }
    };
    fetchEvents();
    const refreshInterval = setInterval(fetchEvents, 60000);
    return () => clearInterval(refreshInterval);
  }, []);

  useEffect(() => {
    if (events.length === 0 || dismissed) return;

    const showNext = () => {
      setCurrent(events[idxRef.current % events.length]);
      setVisible(true);
      idxRef.current += 1;

      const hideTimer = setTimeout(() => setVisible(false), 5000);
      timersRef.current.push(hideTimer);
    };

    const initialTimer = setTimeout(showNext, 2500);
    const interval = setInterval(showNext, 8000);
    timersRef.current.push(initialTimer);

    return () => {
      clearInterval(interval);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [events, dismissed]);

  if (dismissed || !current) return null;

  return (
    <div className={`live-sale-toast ${visible ? 'show' : ''}`}>
      <Link to="/products" className="live-sale-toast__link">
        <div className="live-sale-toast__icon-wrap">
          <FiShoppingBag size={14} />
        </div>
        <img
          src={current.image || PLACEHOLDER}
          alt=""
          className="live-sale-toast__img"
          onError={e => { e.target.src = PLACEHOLDER; }}
        />
        <div className="live-sale-toast__text">
          <p>
            <strong>{current.name}</strong> from {current.city} just bought
          </p>
          <p className="live-sale-toast__product">{current.product}</p>
          <p className="live-sale-toast__time">{current.timeAgo}</p>
        </div>
      </Link>
      <button
        className="live-sale-toast__close"
        onClick={(e) => { e.preventDefault(); setVisible(false); }}
        aria-label="Dismiss"
      >
        <FiX size={13} />
      </button>
    </div>
  );
};

export default LiveSalesFeed;
