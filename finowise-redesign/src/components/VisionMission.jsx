import React from 'react';
import './VisionMission.css';

const VisionMission = () => {
  return (
    <section className="vm-section section-pad">
      {/* City skyline background */}
      <div className="vm-bg-pattern" />

      <div className="container">
        <div className="section-label">Finowise Freedom Group</div>
        <h2 className="vm-heading">Vision &amp; Mission</h2>

        <div className="vm-grid">
          {/* Vision */}
          <div className="vm-block">
            <div className="vm-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80"
                alt="Vision - Financial Planning"
                className="vm-circle-img"
              />
            </div>
            <div className="vm-text">
              <h3 className="vm-label red">Vision</h3>
              <p className="vm-desc">
                Empowering people to live and experience Happy and Freedom Life
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="vm-block">
            <div className="vm-text mission-text">
              <h3 className="vm-label red">Mission</h3>
              <p className="vm-desc">
                We are on a Mission to Educate, Inspire and Empower People to Live and Experience a 
                Happy &amp; Freedom Life by Empowering Them to Get the right Amount of Money at the Right 
                Point of Time Through Our Unique Programs, Products, Process, Strategies, Services and Solutions.
              </p>
              <div className="vm-divider"></div>
            </div>
            <div className="vm-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80"
                alt="Mission"
                className="vm-circle-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
