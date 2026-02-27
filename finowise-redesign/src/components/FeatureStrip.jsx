import React from 'react';
import { FEATURE_STRIPS } from '../data/siteData';
import './FeatureStrip.css';

const FeatureStrip = () => (
  <section className="feature-strip">
    <div className="container">
      <div className="feature-strip-grid">
        {FEATURE_STRIPS.map((f, i) => (
          <div key={i} className="feature-strip-item">
            <div className="feature-strip-icon">{f.icon}</div>
            <p className="feature-strip-text">{f.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeatureStrip;
