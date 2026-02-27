import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../data/siteData';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <svg width="36" height="36" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="17" fill="#1F8A70" opacity="0.1"/>
              <path d="M10 26 C10 14 18 8 26 10" stroke="#C0392B" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
              <path d="M10 26 C18 26 26 20 26 10" stroke="#1A4A4A" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-fino" style={{color:"#0B3C5D"}}>Fino</span>
            <span className="logo-wise" style={{color:"#1F8A70"}}>wise</span>
            <span className="logo-sub">BE WISE • BE WHEALTHY • BE HAPPY</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="navbar-menu">
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className={`navbar-item ${item.children ? 'has-dropdown' : ''}`}>
              {item.path ? (
                <Link
                  to={item.path}
                  className={`navbar-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className="navbar-link">
                  {item.label}
                  <svg width="10" height="10" viewBox="0 0 10 10" style={{ marginLeft: 4 }}>
                    <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                  </svg>
                </span>
              )}
              {item.children && (
                <div className="navbar-dropdown">
                  {item.children.map((child) => (
                    <Link key={child.path} to={child.path} className="dropdown-link">
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Login CTA */}
        <div className="navbar-actions">
          <a href="http://login.finowise.in" target="_blank" rel="noopener noreferrer" className="btn-login">
            LOGIN
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`ham-line ${mobileOpen ? 'open' : ''}`}></span>
          <span className={`ham-line ${mobileOpen ? 'open' : ''}`}></span>
          <span className={`ham-line ${mobileOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="mobile-item">
              {item.path ? (
                <Link to={item.path} className="mobile-link">{item.label}</Link>
              ) : (
                <div>
                  <button
                    className="mobile-link mobile-toggle"
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  >
                    {item.label} <span>{openDropdown === item.label ? '▲' : '▼'}</span>
                  </button>
                  {openDropdown === item.label && (
                    <div className="mobile-sub">
                      {item.children.map((child) => (
                        <Link key={child.path} to={child.path} className="mobile-sub-link">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          <a href="http://login.finowise.in" className="btn-login" style={{ margin: '12px 16px', display: 'inline-block' }}>LOGIN</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
