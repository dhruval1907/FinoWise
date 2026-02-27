import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/siteData';
import './TestimonialsSlider.css';

const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFD700">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

const TestimonialsSlider = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [current]);

  const t = TESTIMONIALS[current];

  return (
    <section className="testimonials-section section-pad">
      {/* Dark bg with subtle pattern */}
      <div className="testimonials-bg" />

      <div className="container">
        <div className="testimonials-header">
          <div>
            <p className="testimonials-label">TESTIMONIALS</p>
            <h2 className="testimonials-heading">
              Celebrating Our Clients'<br />Financial Success.
            </h2>
          </div>
          <button className="btn-outline-white">See More Feedback</button>
        </div>

        {/* Slider */}
        <div className="testimonials-card" key={current}>
          {/* Stars */}
          <div className="t-stars">
            {Array.from({ length: t.stars }).map((_, i) => <StarIcon key={i} />)}
          </div>

          <blockquote className="t-quote">
            "{t.text}"
          </blockquote>

          <div className="t-author">
            <div className="t-avatar">
              {t.name.split(' ').slice(-1)[0][0]}
            </div>
            <div>
              <div className="t-name">{t.name}</div>
              {t.role && <div className="t-role">{t.role}</div>}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="t-controls">
          <button className="t-arrow" onClick={prev}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>

          <div className="t-dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`t-dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>

          <button className="t-arrow" onClick={next}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;
