import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import { useAppContext } from '../context/AppContext';

export default function Navbar() {
  const { totalItems } = useCartContext();
  const { user, logout, theme, toggleTheme, openSurprise } = useAppContext();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogoutClick = () => {
    logout();
    closeMobileMenu();
    navigate('/');
  };

  const handleSurpriseMe = () => {
    closeMobileMenu();
    openSurprise();
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="brand-logo" onClick={closeMobileMenu} aria-label="CraveKart Home">
          <span className="logo-icon" aria-hidden="true">🍔</span>
          <span className="logo-text">Crave<span className="logo-highlight">Kart</span></span>
        </Link>

        <div className="header-quick-tools">
          <button
            type="button"
            className="theme-toggle-btn mobile-theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            type="button"
            className="mobile-nav-toggle"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
          </button>
        </div>

        <nav className={`main-nav ${isMobileMenuOpen ? 'nav-open' : ''}`} aria-label="Main Navigation">
          <ul className="nav-list">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                onClick={closeMobileMenu}
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/menu"
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                onClick={closeMobileMenu}
              >
                Menu
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                onClick={closeMobileMenu}
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                onClick={closeMobileMenu}
              >
                Contact
              </NavLink>
            </li>
            {user && (
              <li className="nav-item">
                <NavLink
                  to="/account"
                  end
                  className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                  onClick={closeMobileMenu}
                >
                  My Account
                </NavLink>
              </li>
            )}
            {user && (
              <li className="nav-item">
                <NavLink
                  to="/account/orders"
                  className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                  onClick={closeMobileMenu}
                >
                  My Orders
                </NavLink>
              </li>
            )}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="btn-surprise-nav"
              onClick={handleSurpriseMe}
            >
              🎲 Surprise Me
            </button>

            <button
              type="button"
              className="theme-toggle-btn desktop-theme-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            <Link
              to="/cart"
              className="cart-btn"
              onClick={closeMobileMenu}
              aria-label={`Shopping cart with ${totalItems} items`}
            >
              <span className="cart-icon" aria-hidden="true">🛒</span>
              <span className="cart-text">Cart</span>
              {totalItems > 0 && (
                <span className="cart-badge" aria-label={`${totalItems} items in cart`}>
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="user-profile-menu">
                <Link to="/account" className="user-greeting" title={user.email} onClick={closeMobileMenu}>
                  👋 Hi, <strong>{user.name.split(' ')[0]}</strong>
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-sm logout-btn"
                  onClick={handleLogoutClick}
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="btn btn-primary-sm"
                onClick={closeMobileMenu}
              >
                Sign In
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
