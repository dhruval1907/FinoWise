import React from 'react';
import './FinowiseMeaning.css';

const FinowiseMeaning = () => {
  return (
    <section className="meaning-section section-pad">
      <div className="container">
        <div className="section-label">Finowise Freedom Group</div>
        <h2 className="meaning-heading">Be Wise &gt;&gt; Be WHealthy &gt;&gt; Be Happy</h2>
        <p className="meaning-sub">The word FINOWISE is a combination of three words</p>

        <div className="meaning-grid">
          {/* Left - Content */}
          <div className="meaning-content">
            <h3 className="meaning-fin">FIN – O – WISE</h3>
            <div className="meaning-words">
              <div className="meaning-word">
                <span className="mw-key red">'FIN'</span>
                <span className="mw-desc">means <strong>Financial</strong></span>
              </div>
              <div className="meaning-word">
                <span className="mw-key teal">'O'</span>
                <span className="mw-desc">means <strong>Ocean</strong></span>
              </div>
              <div className="meaning-word">
                <span className="mw-key red">'Wise'</span>
                <span className="mw-desc">
                  means <em>"Just not being smart, intelligent, knowledgeable but also have the Right Mindset, Attitude and Approach towards Money"</em>
                </span>
              </div>
            </div>
            <p className="meaning-final">
              In simple words, one should be wise enough in the financial ocean to achieve <strong>Financial Freedom.</strong>
            </p>
            <div className="meaning-dots">
              <span></span><span></span><span></span>
            </div>
          </div>

          {/* Right - Logo visual */}
          <div className="meaning-visual">
            <div className="meaning-logo-card">
              <div className="mlc-icon">
                <svg width="80" height="90" viewBox="0 0 80 90" fill="none">
                  <path d="M10 80 C10 30 40 5 70 15" stroke="#C0392B" strokeWidth="6" strokeLinecap="round"/>
                  <path d="M10 80 C50 80 70 55 70 15" stroke="#1A4A4A" strokeWidth="6" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="mlc-name">
                <span style={{ color: '#C0392B' }}>Fino</span>
                <span style={{ color: '#1A4A4A' }}>wise</span>
              </div>
              <div className="mlc-sub">BE WISE • BE WHEALTHY • BE HAPPY</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinowiseMeaning;
