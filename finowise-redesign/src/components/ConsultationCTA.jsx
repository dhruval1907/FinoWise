import React from 'react';
import { Link } from 'react-router-dom';
import './ConsultationCTA.css';

const ConsultationCTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-bg-shapes">
        <div className="cta-shape cta-shape-1" />
        <div className="cta-shape cta-shape-2" />
      </div>
      <div className="container">
        <div className="cta-inner">
          <div className="cta-text">
            <h2 className="cta-heading">
              Let's initiate your financial consultation adventure.
            </h2>
            <p className="cta-sub">Kickstart your financial success with our expert consultation.</p>
          </div>
          <Link to="/contact" className="cta-button">
            Schedule a free<br />consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ConsultationCTA;
