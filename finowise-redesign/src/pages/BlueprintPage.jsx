import React from 'react';
import InnerPage from './InnerPage';
import ConsultationCTA from '../components/ConsultationCTA';
import { USP_BLUEPRINTS } from '../data/siteData';
import './BlueprintPage.css';

const BLUEPRINT_DETAILS = {
  'basic-freedom-blueprint': {
    id: 'basic',
    color: '#C0392B',
    features: ['Goal Identification & Mapping', 'Emergency Fund Creation', 'SIP & Investment Initiation', 'Basic Insurance Coverage', 'Budget & Cash Flow Planning', 'Debt Management Strategy'],
    process: ['Discovery Session', 'Financial Health Check', 'Goal Setting', 'Plan Creation', 'Implementation'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
  },
  'comprehensive-freedom-blueprint': {
    id: 'comprehensive',
    color: '#1A4A4A',
    features: ['7-Event Financial Framework', 'Complete Goal Roadmap', 'Portfolio Construction', 'Tax Optimization', 'Insurance Review', 'Annual Review & Rebalancing'],
    process: ['Discovery', 'Analysis', 'Strategy', 'Implementation', 'Monitoring', 'Optimization', 'Transformation'],
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
  },
  'golden-age-freedom-blueprint': {
    id: 'golden',
    color: '#B7770D',
    features: ['Retirement Corpus Building', 'Regular Income Streams', 'Healthcare Expense Planning', 'Inflation-Adjusted Strategy', 'NPS & Pension Optimization', 'Estate Planning Integration'],
    process: ['Retirement Goal Setting', 'Corpus Calculation', 'Investment Allocation', 'Income Planning', 'Legacy Planning'],
    image: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=800&q=80',
  },
  'fire-blueprint': {
    id: 'fire',
    color: '#C0392B',
    features: ['Financial Independence Path', 'Early Retirement Strategy', 'Passive Income Creation', 'Risk Mitigation Plan', 'Lean / Fat FIRE Planning', 'Sequence-of-Returns Management'],
    process: ['FIRE Number Calculation', 'Savings Rate Optimization', 'Investment Strategy', 'Income Stream Setup', 'FIRE Date Planning'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
  },
  'nri-freedom-blueprint': {
    id: 'nri',
    color: '#0891B2',
    features: ['NRI Tax Optimization', 'Cross-Border Investment', 'FEMA & RBI Compliance', 'Repatriation Strategies', 'India Real Estate Guidance', 'Dual Residency Planning'],
    process: ['NRI Profile Assessment', 'Regulatory Review', 'Investment Mapping', 'Tax Planning', 'Implementation'],
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80',
  },
  'nextgen-blueprint': {
    id: 'nextgen',
    color: '#059669',
    features: ['Child Education Planning', 'Generational Wealth Transfer', 'Estate Planning', 'Long-term Equity Building', 'Sukanya Samriddhi Optimization', 'Financial Literacy for Youth'],
    process: ['Family Goals Session', 'Future Cost Planning', 'Investment Strategy', 'Trust & Will Planning', 'Review & Update'],
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&q=80',
  },
  'financial-wellness': {
    id: 'wellness',
    color: '#7C3AED',
    features: ['Financial Health Audit', 'Debt Management', 'Mindset Transformation', 'Monthly Coaching', 'Behavioral Finance Education', 'Ongoing Support & Accountability'],
    process: ['Financial Health Assessment', 'Problem Identification', 'Wellness Plan', 'Coaching Sessions', 'Progress Review'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
  },
};

const BlueprintPage = ({ slug }) => {
  const details = BLUEPRINT_DETAILS[slug];
  const blueprintData = details ? USP_BLUEPRINTS.find(b => b.id === details.id) : null;

  if (!blueprintData) {
    return (
      <InnerPage title="Blueprint" breadcrumb="Our USP">
        <p>Blueprint details coming soon.</p>
      </InnerPage>
    );
  }

  return (
    <>
      <InnerPage title={blueprintData.title} breadcrumb="Our USP" heroImage={details.image}>
        <div className="bp-layout">
          {/* Main content */}
          <div className="bp-main">
            <div className="bp-intro">
              <h2 className="bp-heading" style={{ borderLeftColor: details.color }}>
                About {blueprintData.title}
              </h2>
              <p className="bp-desc">{blueprintData.desc}</p>
              <p className="bp-desc">
                This comprehensive program is designed to provide you with a complete, step-by-step roadmap to achieve your specific financial goals. Our expert advisors will work closely with you to understand your unique situation and create a personalized strategy.
              </p>
              <button className="btn-red bp-cta" style={{ background: details.color, borderColor: details.color }}>
                Schedule a Free Consultation
              </button>
            </div>

            {/* Key Features */}
            <div className="bp-features">
              <h3 className="bp-section-title">Key Features</h3>
              <div className="bp-features-grid">
                {details.features.map((feature, i) => (
                  <div key={i} className="bp-feature-item">
                    <div className="bpf-icon" style={{ background: details.color + '18', color: details.color }}>✓</div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Process */}
            <div className="bp-process">
              <h3 className="bp-section-title">Our Process</h3>
              <div className="bp-process-steps">
                {details.process.map((step, i) => (
                  <div key={i} className="bp-step">
                    <div className="bps-num" style={{ background: details.color }}>{i + 1}</div>
                    <div className="bps-label">{step}</div>
                    {i < details.process.length - 1 && <div className="bps-arrow">→</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="bp-sidebar">
            <div className="bp-sidebar-card" style={{ borderTopColor: details.color }}>
              <h4 className="bpsc-title">Get Started Today</h4>
              <p className="bpsc-desc">Our experts are ready to help you create your personalized freedom blueprint.</p>
              <div className="bpsc-contact">
                <div className="bpsc-item">📞 +91 91376 54191</div>
                <div className="bpsc-item">✉ connect@finowise.in</div>
              </div>
              <button className="btn-red w-full" style={{ background: details.color, borderColor: details.color, width: '100%', justifyContent: 'center' }}>
                Free Consultation
              </button>
            </div>

            <div className="bp-sidebar-img">
              <img src={details.image} alt={blueprintData.title} />
            </div>
          </div>
        </div>
      </InnerPage>
      <ConsultationCTA />
    </>
  );
};

export default BlueprintPage;
