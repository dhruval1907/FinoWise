import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { USP_BLUEPRINTS } from '../data/siteData';
import './USPSection.css';

const USPSection = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('usp-card-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="usp-section section-pad" style={{ background: '#F5F7FA' }}>
      <div className="container">
        <div className="section-label">Our USP</div>
        <h2 className="usp-heading">Comprehensive, personalized financial solutions for you</h2>
        <p className="usp-sub">From your first investment to your golden years — we have a blueprint for every stage of your financial journey.</p>

        <div className="usp-grid">
          {USP_BLUEPRINTS.map((item, i) => (
            <div
              key={item.id}
              className="usp-card"
              ref={(el) => (cardRefs.current[i] = el)}
              style={{ transitionDelay: `${(i % 3) * 0.15}s` }}
            >
              <div className="usp-card-img">
                <img src={item.img} alt={item.title} />
                <div className="usp-card-badge">{item.short}</div>
              </div>
              <div className="usp-card-body">
                <h3 className="usp-card-title">{item.title}</h3>
                <p className="usp-card-desc">{item.desc}</p>
                <Link to={item.link} className="usp-know-more">
                  Know More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default USPSection;
