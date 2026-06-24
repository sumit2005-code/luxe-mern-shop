import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements, PaymentElement, useStripe, useElements
} from '@stripe/react-stripe-js';
import API from '../api';
import { FiLock, FiCreditCard } from 'react-icons/fi';
import './StripeCheckoutForm.css';

const stripePromise = (() => {
  const key = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY;
  if (!key || key.includes('XXXX')) return null;
  return loadStripe(key);
})();

// ── Inner form that uses Stripe hooks (must be inside <Elements>) ──
const InnerForm = ({ amount, onSuccess, onError, isDemo }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [demoCard, setDemoCard] = useState({ number: '4242 4242 4242 4242', expiry: '12/34', cvc: '123', name: '' });

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate processing delay for realism in demo/test mode
    setTimeout(() => {
      setSubmitting(false);
      onSuccess({ id: 'demo_pi_' + Date.now(), status: 'succeeded' });
    }, 1400);
  };

  const handleStripeSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required'
    });

    setSubmitting(false);

    if (error) {
      onError(error.message || 'Payment failed');
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      onSuccess(paymentIntent);
    } else {
      onError('Payment was not completed');
    }
  };

  if (isDemo) {
    return (
      <form onSubmit={handleDemoSubmit} className="stripe-form">
        <div className="demo-banner">
          <FiCreditCard size={15} />
          Test mode — no real charge will be made. Use the pre-filled test card.
        </div>
        <div className="form-group">
          <label className="form-label">Card Number</label>
          <input className="form-control" value={demoCard.number} readOnly />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Expiry</label>
            <input className="form-control" value={demoCard.expiry} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">CVC</label>
            <input className="form-control" value={demoCard.cvc} readOnly />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Name on Card</label>
          <input className="form-control" placeholder="Your name" value={demoCard.name}
            onChange={e => setDemoCard(c => ({ ...c, name: e.target.value }))} required />
        </div>
        <button type="submit" className="btn btn-accent btn-lg stripe-submit" disabled={submitting}>
          <FiLock size={15} />
          {submitting ? 'Processing…' : `Pay ₹${amount.toLocaleString()}`}
        </button>
        <p className="stripe-secure-note">Secured by Stripe · 256-bit SSL encryption</p>
      </form>
    );
  }

  return (
    <form onSubmit={handleStripeSubmit} className="stripe-form">
      <PaymentElement />
      <button type="submit" className="btn btn-accent btn-lg stripe-submit" disabled={!stripe || submitting}>
        <FiLock size={15} />
        {submitting ? 'Processing…' : `Pay ₹${amount.toLocaleString()}`}
      </button>
      <p className="stripe-secure-note">Secured by Stripe · 256-bit SSL encryption</p>
    </form>
  );
};

// ── Outer wrapper: fetches client secret, sets up Elements provider ──
const StripeCheckoutForm = ({ amount, onSuccess, onError }) => {
  const [clientSecret, setClientSecret] = useState(null);
  const [isDemo, setIsDemo] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const { data } = await API.post('/payment/create-intent', { amount });
        setClientSecret(data.clientSecret);
        setIsDemo(!!data.demo || !stripePromise);
      } catch (err) {
        onError(err.response?.data?.message || 'Could not initialize payment');
      } finally {
        setLoading(false);
      }
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amount]);

  if (loading) {
    return <div className="stripe-loading"><div className="spinner" /></div>;
  }

  if (isDemo || !stripePromise || !clientSecret) {
    return <InnerForm amount={amount} onSuccess={onSuccess} onError={onError} isDemo />;
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe', variables: { colorPrimary: '#c8956c', fontFamily: 'Inter, sans-serif', borderRadius: '12px' } } }}>
      <InnerForm amount={amount} onSuccess={onSuccess} onError={onError} isDemo={false} />
    </Elements>
  );
};

export default StripeCheckoutForm;
