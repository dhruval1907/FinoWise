import React from 'react';
import './InnerPage.css';

const InnerPage = ({ title, breadcrumb, children, heroImage }) => {
  return (
    <main className="inner-page">
      {/* Page Hero Banner */}
      <div
        className="inner-hero"
        style={{ backgroundImage: heroImage ? `url(${heroImage})` : undefined }}
      >
        <div className="inner-hero-overlay" />
        <div className="container inner-hero-content">
          <nav className="breadcrumb-nav">
            <a href="/">Home</a>
            <span>›</span>
            {breadcrumb && (
              <>
                <span>{breadcrumb}</span>
                <span>›</span>
              </>
            )}
            <span className="active">{title}</span>
          </nav>
          <h1 className="inner-hero-title">{title}</h1>
        </div>
      </div>

      {/* Page Content */}
      <div className="inner-content">
        <div className="container">
          {children}
        </div>
      </div>
    </main>
  );
};

export default InnerPage;
