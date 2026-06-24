import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiUser, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi';
import './Auth.css';

const Auth = ({ mode }) => {
  const isLogin = mode === 'login';
  const { login, register, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!isLogin && !form.name.trim()) e.name = 'Name required';
    if (!form.email) e.email = 'Email required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password required';
    else if (form.password.length < 6) e.password = 'At least 6 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});

    const result = isLogin
      ? await login(form.email, form.password)
      : await register(form.name, form.email, form.password);

    if (result.success) navigate(from, { replace: true });
  };

  return (
    <main className="auth-page page-enter">
      <div className="auth-page__split">
        {/* Left image */}
        <div className="auth-page__visual">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80" alt="" />
          <div className="auth-page__visual-overlay">
            <p className="auth-page__visual-quote">
              "Style is a way to say who you are without having to speak."
            </p>
          </div>
        </div>

        {/* Right form */}
        <div className="auth-page__form-wrap">
          <div className="auth-page__form-inner">
            <Link to="/" className="auth-logo">◆ LUXE</Link>

            <h1>{isLogin ? 'Welcome back' : 'Create account'}</h1>
            <p className="auth-subtitle">
              {isLogin ? "Sign in to continue shopping." : "Join us for a better shopping experience."}
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div className="input-icon-wrap">
                    <FiUser className="input-icon" size={16} />
                    <input
                      type="text" placeholder="Your name"
                      className={`form-control ${errors.name ? 'error' : ''}`}
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                  </div>
                  {errors.name && <p className="field-error">{errors.name}</p>}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email</label>
                <div className="input-icon-wrap">
                  <FiMail className="input-icon" size={16} />
                  <input
                    type="email" placeholder="you@example.com"
                    className={`form-control ${errors.email ? 'error' : ''}`}
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  />
                </div>
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-icon-wrap">
                  <FiLock className="input-icon" size={16} />
                  <input
                    type={showPw ? 'text' : 'password'} placeholder="••••••••"
                    className={`form-control ${errors.password ? 'error' : ''}`}
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    style={{ paddingRight: 40 }}
                  />
                  <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}>
                    {showPw ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                  </button>
                </div>
                {errors.password && <p className="field-error">{errors.password}</p>}
              </div>

              <button type="submit" className="btn btn-accent btn-lg auth-submit" disabled={loading}>
                {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
                {!loading && <FiArrowRight size={16} />}
              </button>
            </form>

            <p className="auth-switch">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <Link to={isLogin ? '/register' : '/login'}>
                {isLogin ? 'Register' : 'Sign in'}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Auth;
