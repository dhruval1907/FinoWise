import React, { useState, useEffect } from 'react';
import './WorkshopGallery.css';

const WORKSHOP_IMAGES = [
  { src: "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=900&q=80", alt: "Financial Transformation Workshop - Speaker" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80", alt: "Workshop - Audience" },
  { src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=900&q=80", alt: "Workshop Group Session" },
  { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80", alt: "Financial Planning Workshop" },
  { src: "https://images.unsplash.com/photo-1560523159-4a9692d222ef?w=900&q=80", alt: "Team Workshop" },
  { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80", alt: "Financial Education Workshop" },
];

const WorkshopGallery = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + WORKSHOP_IMAGES.length) % WORKSHOP_IMAGES.length);
  const next = () => setCurrent((c) => (c + 1) % WORKSHOP_IMAGES.length);

  useEffect(() => {
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [current]);

  return (
    <section className="workshop-section section-pad">
      <div className="container">
        <div className="section-label">Finowise Freedom Group</div>
        <h2 className="workshop-heading">Financial Transformation Workshop</h2>

        {/* Gallery slider */}
        <div className="workshop-slider">
          <button className="workshop-arrow left" onClick={prev} aria-label="Previous">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>

          <div className="workshop-track">
            {[-1, 0, 1].map((offset) => {
              const idx = (current + offset + WORKSHOP_IMAGES.length) % WORKSHOP_IMAGES.length;
              const img = WORKSHOP_IMAGES[idx];
              return (
                <div key={idx} className={`workshop-slide ${offset === 0 ? 'center' : 'side'}`}>
                  <img src={img.src} alt={img.alt} />
                </div>
              );
            })}
          </div>

          <button className="workshop-arrow right" onClick={next} aria-label="Next">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>

          {/* Dots */}
          <div className="workshop-dots">
            {WORKSHOP_IMAGES.map((_, i) => (
              <button key={i} className={`workshop-dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="workshop-cta-banner">
          <div className="wcta-text">
            <p>Do you want to get your</p>
            <p className="wcta-highlight">Personal Freedom Free WHealth Check Report ?</p>
          </div>
          <button className="btn-red wcta-btn">SCHEDULE A FREE CONSULTATION</button>
        </div>
      </div>
    </section>
  );
};

export default WorkshopGallery;
