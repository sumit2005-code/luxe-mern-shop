import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiShoppingBag, FiSearch, FiUser, FiMenu, FiX, FiHeart, FiLogOut, FiPackage } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const categories = ['Electronics', 'Clothing', 'Shoes', 'Accessories', 'Home', 'Beauty', 'Sports'];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-mark">◆</span>
          <span>LUXE</span>
        </Link>

        {/* Desktop Nav */}
        <div className="navbar__links">
          <div className="navbar__dropdown-trigger">
            <span>Shop</span>
            <div className="navbar__mega-menu">
              {categories.map(cat => (
                <Link key={cat} to={`/products?category=${cat}`} className="navbar__mega-item">
                  {cat}
                </Link>
              ))}
            </div>
          </div>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'active' : ''}>All Products</NavLink>
        </div>

        {/* Actions */}
        <div className="navbar__actions">
          <button className="btn btn-ghost btn-icon" onClick={() => setSearchOpen(true)} aria-label="Search">
            <FiSearch size={18} />
          </button>

          {user ? (
            <div className="navbar__user-menu" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <button className="btn btn-ghost btn-icon" aria-label="Account">
                <FiUser size={18} />
              </button>
              {dropdownOpen && (
                <div className="navbar__user-dropdown">
                  <div className="navbar__user-info">
                    <p className="fw-600">{user.name}</p>
                    <p className="text-muted" style={{ fontSize: '0.8rem' }}>{user.email}</p>
                  </div>
                  <Link to="/profile" onClick={() => setDropdownOpen(false)}>
                    <FiUser size={14} /> My Profile
                  </Link>
                  <Link to="/orders" onClick={() => setDropdownOpen(false)}>
                    <FiPackage size={14} /> My Orders
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setDropdownOpen(false)}>
                      <FiHeart size={14} /> Admin Panel
                    </Link>
                  )}
                  <button onClick={() => { logout(); setDropdownOpen(false); }}>
                    <FiLogOut size={14} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-ghost btn-icon" aria-label="Login">
              <FiUser size={18} />
            </Link>
          )}

          <Link to="/cart" className="navbar__cart-btn btn btn-ghost btn-icon" aria-label="Cart">
            <FiShoppingBag size={18} />
            {cartCount > 0 && <span className="navbar__cart-badge">{cartCount > 99 ? '99+' : cartCount}</span>}
          </Link>

          <button className="btn btn-ghost btn-icon navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="navbar__search-overlay" onClick={() => setSearchOpen(false)}>
          <div className="navbar__search-box" onClick={e => e.stopPropagation()}>
            <form onSubmit={handleSearch}>
              <FiSearch size={20} className="search-icon" />
              <input
                autoFocus
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button type="button" onClick={() => setSearchOpen(false)}><FiX size={20} /></button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          <div className="container">
            {categories.map(cat => (
              <Link key={cat} to={`/products?category=${cat}`} onClick={() => setMenuOpen(false)}>
                {cat}
              </Link>
            ))}
            <Link to="/products" onClick={() => setMenuOpen(false)}>All Products</Link>
            {!user && <Link to="/login" onClick={() => setMenuOpen(false)}>Login / Register</Link>}
            {user && <Link to="/orders" onClick={() => setMenuOpen(false)}>My Orders</Link>}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
