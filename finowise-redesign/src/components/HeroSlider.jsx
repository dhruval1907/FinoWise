import React, { useState, useEffect, useCallback } from 'react';
import { HERO_SLIDES } from '../data/siteData';
import './HeroSlider.css';

const illustrations = [
  <svg key="0" viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="280" fill="#F5F7FA" rx="12"/>
    <line x1="40" y1="240" x2="40" y2="40" stroke="#E2E8F0" strokeWidth="1.5"/>
    <line x1="40" y1="240" x2="360" y2="240" stroke="#E2E8F0" strokeWidth="1.5"/>
    <line x1="40" y1="200" x2="360" y2="200" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4"/>
    <line x1="40" y1="160" x2="360" y2="160" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4"/>
    <line x1="40" y1="120" x2="360" y2="120" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4"/>
    <line x1="40" y1="80" x2="360" y2="80" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4"/>
    <polyline points="60,210 120,180 180,160 220,130 270,90 340,60" stroke="#1F8A70" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <polygon points="60,210 120,180 180,160 220,130 270,90 340,60 340,240 60,240" fill="rgba(31,138,112,0.08)"/>
    <circle cx="60" cy="210" r="5" fill="#1F8A70"/>
    <circle cx="120" cy="180" r="5" fill="#1F8A70"/>
    <circle cx="180" cy="160" r="5" fill="#1F8A70"/>
    <circle cx="220" cy="130" r="5" fill="#1F8A70"/>
    <circle cx="270" cy="90" r="5" fill="#1F8A70"/>
    <circle cx="340" cy="60" r="5" fill="#1F8A70"/>
    <text x="50" y="265" fontSize="11" fill="#999" fontFamily="Poppins,sans-serif">Jan</text>
    <text x="110" y="265" fontSize="11" fill="#999" fontFamily="Poppins,sans-serif">Mar</text>
    <text x="170" y="265" fontSize="11" fill="#999" fontFamily="Poppins,sans-serif">May</text>
    <text x="215" y="265" fontSize="11" fill="#999" fontFamily="Poppins,sans-serif">Jul</text>
    <text x="260" y="265" fontSize="11" fill="#999" fontFamily="Poppins,sans-serif">Sep</text>
    <text x="325" y="265" fontSize="11" fill="#999" fontFamily="Poppins,sans-serif">Dec</text>
  </svg>,

  <svg key="1" viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="280" fill="#F5F7FA" rx="12"/>
    <path d="M130 50 A90 90 0 0 1 210.4 85 L130 140 Z" fill="#0B3C5D"/>
    <path d="M210.4 85 A90 90 0 0 1 196.8 220 L130 140 Z" fill="#1F8A70"/>
    <path d="M196.8 220 A90 90 0 0 1 63.2 220 L130 140 Z" fill="#4ECDC4"/>
    <path d="M63.2 220 A90 90 0 0 1 49.6 85 L130 140 Z" fill="#E2E8F0"/>
    <path d="M49.6 85 A90 90 0 0 1 130 50 L130 140 Z" fill="#B0C9DC"/>
    <circle cx="130" cy="140" r="40" fill="white"/>
    <text x="115" y="135" fontSize="10" fill="#666" fontFamily="Poppins,sans-serif">Return</text>
    <text x="110" y="150" fontSize="14" fontWeight="700" fill="#0B3C5D" fontFamily="Poppins,sans-serif">+18.4%</text>
    <rect x="260" y="80" width="28" height="120" fill="#0B3C5D" rx="4"/>
    <rect x="298" y="100" width="28" height="100" fill="#1F8A70" rx="4"/>
    <rect x="336" y="60" width="28" height="140" fill="#4ECDC4" rx="4"/>
  </svg>,

  <svg key="2" viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="280" fill="#F5F7FA" rx="12"/>
    <rect x="50" y="220" width="22" height="20" fill="#B0C9DC" rx="4"/>
    <rect x="82" y="202" width="22" height="38" fill="#B0C9DC" rx="4"/>
    <rect x="114" y="184" width="22" height="56" fill="#B0C9DC" rx="4"/>
    <rect x="146" y="162" width="22" height="78" fill="#B0C9DC" rx="4"/>
    <rect x="178" y="140" width="22" height="100" fill="#B0C9DC" rx="4"/>
    <rect x="210" y="115" width="22" height="125" fill="#0B3C5D" rx="4"/>
    <rect x="242" y="88" width="22" height="152" fill="#0B3C5D" rx="4"/>
    <rect x="274" y="58" width="22" height="182" fill="#0B3C5D" rx="4"/>
    <rect x="306" y="35" width="22" height="205" fill="#0B3C5D" rx="4"/>
    <rect x="338" y="12" width="22" height="228" fill="#0B3C5D" rx="4"/>
    <polyline points="61,230 93,212 125,195 157,173 189,151 221,128 253,100 285,69 317,46 349,23" stroke="#1F8A70" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <text x="140" y="270" fontSize="12" fontWeight="600" fill="#0B3C5D" fontFamily="Poppins,sans-serif">SIP Growth Over 10 Years</text>
  </svg>,
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const goTo = useCallback((idx) => {
    setCurrent(idx);
    setAnimKey(k => k + 1);
  }, []);

  const prev = () => goTo((current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => goTo((current + 1) % HERO_SLIDES.length);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [current]);

  const slide = HERO_SLIDES[current];
  const illustration = illustrations[current % illustrations.length];

  return (
    <section className="hero-slider-white">
      <div className="container">
        <div className="hero-inner" key={animKey}>
          <div className="hero-left">
            <div className="hero-eyebrow-badge">
              <span className="hero-badge-dot" />
              <span>{slide.eyebrow}</span>
            </div>
            <h1 className="hero-title-white">
              {slide.title.split('\n').map((line, i) => (
                <span key={i} className={`hero-title-line hero-line-${i}`}>{line}</span>
              ))}
            </h1>
            <p className="hero-description">
              Expert financial guidance to help you navigate the complexities of wealth creation and financial freedom.
            </p>
            <div className="hero-cta-group">
              <button className="btn-navy hero-cta-primary">
                {slide.cta}
              </button>
              <button className="btn-outline-navy hero-cta-secondary">
                Explore Solutions
              </button>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-illustration">
              {illustration}
            </div>
          </div>
        </div>
      </div>

      <div className="hero-controls-white">
        <button className="hero-arrow-white" onClick={prev} aria-label="Previous">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <div className="hero-dots-white">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} className={`hero-dot-white ${i === current ? 'active' : ''}`} onClick={() => goTo(i)} />
          ))}
        </div>
        <button className="hero-arrow-white" onClick={next} aria-label="Next">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;
