import React, { useState, useEffect } from 'react';
import './IntroAnimation.css';

const IntroAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState('letters'); // letters -> sweep -> fade
  const letters = ['F', 'I', 'N', 'O', 'W', 'I', 'S', 'E'];

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('sweep'), 2200);
    const t2 = setTimeout(() => setPhase('fade'), 3600);
    const t3 = setTimeout(() => onComplete && onComplete(), 4400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div className={`intro-overlay ${phase === 'fade' ? 'intro-fade-out' : ''}`}>
      {/* Particle dots */}
      <div className="intro-particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="intro-particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }} />
        ))}
      </div>

      {/* Main text */}
      <div className="intro-content">
        <div className="intro-brand">
          {letters.map((letter, i) => (
            <span
              key={i}
              className="intro-letter"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Light sweep */}
        {phase === 'sweep' && <div className="intro-sweep" />}

        <div className="intro-tagline">
          <span className="intro-tagline-text">BE WISE • BE WHEALTHY • BE HAPPY</span>
        </div>
      </div>
    </div>
  );
};

export default IntroAnimation;
