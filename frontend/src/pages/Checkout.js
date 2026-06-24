import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../api';
import StripeCheckoutForm from '../components/StripeCheckoutForm';
import { toast } from 'react-toastify';
import { FiCheck, FiCreditCard, FiSmartphone, FiHome, FiTruck } from 'react-icons/fi';
import './Checkout.css';

const PAYMENT_METHODS = [
  { value: 'Card', label: 'Credit / Debit Card', icon: <FiCreditCard size={16} />, needsStripe: true },
  { value: 'UPI', label: 'UPI', icon: <FiSmartphone size={16} />, needsStripe: false },
  { value: 'Net Banking', label: 'Net Banking', icon: <FiHome size={16} />, needsStripe: false },
  { value: 'Cash on Delivery', label: 'Cash on Delivery', icon: <FiTruck size={16} />, needsStripe: false },
];
const STEPS = ['Shipping', 'Payment', 'Review'];

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [cardPaid, setCardPaid] = useState(null); // stores stripe paymentIntent once confirmed

  const [shipping, setShipping] = useState({
    fullName: user?.name || '', address: '', city: '',
    postalCode: '', country: 'India', phone: ''
  });
  const [payment, setPayment] = useState('UPI');

  const shippingFee = cartTotal > 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18);
  const total = cartTotal + shippingFee + tax;

  const selectedMethod = PAYMENT_METHODS.find(m => m.value === payment);

  const handleShipping = (e) => {
    e.preventDefault();
    setStep(1);
  };

  const createOrder = async (extra = {}) => {
    const orderItems = cart.map(i => ({
      product: i._id, name: i.name,
      image: i.images?.[0] || '', price: i.price, quantity: i.quantity
    }));
    const paymentMethodLabel = payment === 'Card' ? 'Credit Card' : payment;
    const { data } = await API.post('/orders', {
      orderItems, shippingAddress: shipping, paymentMethod: paymentMethodLabel,
      itemsPrice: cartTotal, shippingPrice: shippingFee, taxPrice: tax, totalPrice: total
    });

    // Mark as paid immediately for card/UPI/net-banking (simulated gateways in this demo)
    if (extra.paymentIntentId || payment !== 'Cash on Delivery') {
      try {
        await API.put(`/orders/${data.order._id}/pay`, {
          id: extra.paymentIntentId || 'sim_' + Date.now(),
          status: 'succeeded',
          update_time: new Date().toISOString(),
          email_address: user.email,
          paymentIntentId: extra.paymentIntentId
        });
      } catch { /* non-fatal for demo */ }
    }

    return data.order;
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const order = await createOrder(cardPaid ? { paymentIntentId: cardPaid.id } : {});
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  const handleStripeSuccess = (paymentIntent) => {
    setCardPaid(paymentIntent);
    toast.success('Card charged successfully (test mode)');
    setStep(2);
  };

  const handleStripeError = (msg) => {
    toast.error(msg || 'Payment failed — please try again');
  };

  if (!user) {
    navigate('/login', { state: { from: '/checkout' } });
    return null;
  }

  return (
    <main className="checkout-page page-enter">
      <div className="container">
        {/* Steps */}
        <div className="checkout-steps">
          {STEPS.map((s, i) => (
            <div key={s} className={`checkout-step ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
              <div className="checkout-step__circle">
                {i < step ? <FiCheck size={14} /> : i + 1}
              </div>
              <span>{s}</span>
            </div>
          ))}
        </div>

        <div className="checkout-layout">
          {/* Left: Steps content */}
          <div className="checkout-content">
            {step === 0 && (
              <form onSubmit={handleShipping} className="checkout-form">
                <h2>Shipping Address</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className="form-control" required value={shipping.fullName}
                      onChange={e => setShipping(s => ({ ...s, fullName: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-control" required value={shipping.phone}
                      onChange={e => setShipping(s => ({ ...s, phone: e.target.value }))} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input className="form-control" required value={shipping.address}
                    onChange={e => setShipping(s => ({ ...s, address: e.target.value }))} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input className="form-control" required value={shipping.city}
                      onChange={e => setShipping(s => ({ ...s, city: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Postal Code</label>
                    <input className="form-control" required value={shipping.postalCode}
                      onChange={e => setShipping(s => ({ ...s, postalCode: e.target.value }))} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Country</label>
                  <input className="form-control" required value={shipping.country}
                    onChange={e => setShipping(s => ({ ...s, country: e.target.value }))} />
                </div>
                <button type="submit" className="btn btn-accent btn-lg checkout-next">Continue to Payment</button>
              </form>
            )}

            {step === 1 && (
              <div className="checkout-form">
                <h2>Payment Method</h2>
                <div className="payment-options">
                  {PAYMENT_METHODS.map(m => (
                    <label key={m.value} className={`payment-option ${payment === m.value ? 'selected' : ''}`}>
                      <input type="radio" name="payment" value={m.value} checked={payment === m.value}
                        onChange={() => { setPayment(m.value); setCardPaid(null); }} />
                      <span className="payment-option__radio" />
                      {m.icon}
                      <span>{m.label}</span>
                    </label>
                  ))}
                </div>

                {/* Stripe card form appears inline when Card is selected */}
                {selectedMethod?.needsStripe && (
                  <div className="stripe-inline-wrap">
                    {cardPaid ? (
                      <div className="card-paid-confirm">
                        <FiCheck size={18} />
                        <span>Card charged successfully — continue to review your order.</span>
                      </div>
                    ) : (
                      <StripeCheckoutForm amount={total} onSuccess={handleStripeSuccess} onError={handleStripeError} />
                    )}
                  </div>
                )}

                <div className="checkout-btns">
                  <button className="btn btn-outline" onClick={() => setStep(0)}>← Back</button>
                  {(!selectedMethod?.needsStripe || cardPaid) && (
                    <button className="btn btn-accent btn-lg checkout-next" onClick={() => setStep(2)}>
                      Review Order
                    </button>
                  )}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="checkout-form">
                <h2>Review Order</h2>
                <div className="review-items">
                  {cart.map(i => (
                    <div key={i._id} className="review-item">
                      <img src={i.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'} alt={i.name}
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'; }} />
                      <div>
                        <p className="fw-600">{i.name}</p>
                        <p className="text-muted">Qty: {i.quantity}</p>
                      </div>
                      <p className="fw-600">₹{(i.price * i.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <div className="review-payment-summary">
                  <span>Payment method</span>
                  <span className="fw-600">{selectedMethod?.label}{cardPaid ? ' · Paid ✓' : ''}</span>
                </div>
                <div className="checkout-btns">
                  <button className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn btn-accent btn-lg" onClick={handlePlaceOrder} disabled={loading}>
                    {loading ? 'Placing Order...' : `Place Order · ₹${total.toLocaleString()}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Summary */}
          <div className="checkout-summary">
            <h3>Summary</h3>
            <div className="cart-summary__rows">
              <div className="cart-summary__row"><span>Items ({cart.length})</span><span>₹{cartTotal.toLocaleString()}</span></div>
              <div className="cart-summary__row"><span>Shipping</span><span>{shippingFee === 0 ? 'Free' : `₹${shippingFee}`}</span></div>
              <div className="cart-summary__row"><span>Tax</span><span>₹{tax.toLocaleString()}</span></div>
              <div className="cart-summary__divider" />
              <div className="cart-summary__row cart-summary__total"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
