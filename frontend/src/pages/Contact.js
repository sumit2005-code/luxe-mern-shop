import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import './StaticPage.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent! We'll reply within 24 hours.");
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <main className="static-page page-enter">
      <div className="static-page__header-block">
        <span className="static-page__eyebrow">Contact</span>
        <h1>Get in touch</h1>
        <p>We typically reply within 24 hours on business days.</p>
      </div>

      <div className="container static-page__body">
        <div className="contact-layout">
          <div className="contact-info">
            <h3>Reach us directly</h3>
            <div className="contact-item">
              <FiMail size={18} />
              <div>
                <p className="fw-600">Email</p>
                <p className="text-muted">support@luxe.com</p>
              </div>
            </div>
            <div className="contact-item">
              <FiPhone size={18} />
              <div>
                <p className="fw-600">Phone</p>
                <p className="text-muted">+91 98765 43210 (Mon–Sat, 9am–7pm)</p>
              </div>
            </div>
            <div className="contact-item">
              <FiMapPin size={18} />
              <div>
                <p className="fw-600">Office</p>
                <p className="text-muted">LUXE HQ, Indiranagar, Bangalore 560038</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a message</h3>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input className="form-control" required value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <select className="form-control" value={form.subject}
                onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}>
                <option value="">Select a topic…</option>
                <option>Order Issue</option>
                <option>Return / Refund</option>
                <option>Payment Problem</option>
                <option>Product Question</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows={5} required value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
            </div>
            <button type="submit" className="btn btn-accent btn-lg" disabled={sending}>
              <FiSend size={15} />
              {sending ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Contact;
