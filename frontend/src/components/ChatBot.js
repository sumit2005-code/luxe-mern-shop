import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { FiMessageCircle, FiX, FiSend, FiShoppingBag } from 'react-icons/fi';
import './ChatBot.css';

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80';

const SUGGESTIONS = [
  'Track my order',
  'Return policy?',
  'Show me electronics',
  'Payment options',
];

const WELCOME = {
  role: 'bot',
  text: "Hi! 👋 I'm the LUXE assistant. Ask me about products, orders, shipping, or returns.",
  products: []
};

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [hasNewBadge, setHasNewBadge] = useState(true);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const toggleOpen = () => {
    setOpen(o => !o);
    setHasNewBadge(false);
  };

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { role: 'user', text: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    try {
      const { data } = await API.post('/chat', {
        message: trimmed,
        history: messages.slice(-8)
      });
      setMessages(prev => [...prev, { role: 'bot', text: data.reply, products: data.products || [] }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'bot',
        text: "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
        products: []
      }]);
    } finally {
      setTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating launcher button */}
      <button className={`chatbot-fab ${open ? 'open' : ''}`} onClick={toggleOpen} aria-label="Chat with us">
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
        {!open && hasNewBadge && <span className="chatbot-fab__badge">1</span>}
      </button>

      {/* Chat panel */}
      <div className={`chatbot-panel ${open ? 'open' : ''}`}>
        <div className="chatbot-panel__header">
          <div className="chatbot-panel__avatar">L</div>
          <div>
            <p className="chatbot-panel__title">LUXE Assistant</p>
            <p className="chatbot-panel__status"><span className="status-dot" /> Online now</p>
          </div>
          <button className="chatbot-panel__close" onClick={toggleOpen} aria-label="Close chat">
            <FiX size={18} />
          </button>
        </div>

        <div className="chatbot-panel__body" ref={bodyRef}>
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg chat-msg--${m.role}`}>
              <div className="chat-msg__bubble">{m.text}</div>
              {m.products && m.products.length > 0 && (
                <div className="chat-msg__products">
                  {m.products.map(p => (
                    <Link key={p._id} to={`/products/${p._id}`} className="chat-product-card" onClick={() => setOpen(false)}>
                      <img
                        src={p.images?.[0] || PLACEHOLDER_IMG}
                        alt={p.name}
                        onError={e => { e.target.src = PLACEHOLDER_IMG; }}
                      />
                      <div>
                        <p className="chat-product-card__name">{p.name}</p>
                        <p className="chat-product-card__price">₹{p.price?.toLocaleString()}</p>
                      </div>
                      <FiShoppingBag size={14} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="chat-msg chat-msg--bot">
              <div className="chat-msg__bubble chat-typing">
                <span /><span /><span />
              </div>
            </div>
          )}
        </div>

        {messages.length <= 1 && (
          <div className="chatbot-panel__suggestions">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => sendMessage(s)}>{s}</button>
            ))}
          </div>
        )}

        <form className="chatbot-panel__input" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Type a message…"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button type="submit" disabled={!input.trim()} aria-label="Send">
            <FiSend size={16} />
          </button>
        </form>
      </div>
    </>
  );
};

export default ChatBot;
