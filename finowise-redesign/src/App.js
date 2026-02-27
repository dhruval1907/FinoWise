import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BlueprintPage from './pages/BlueprintPage';
import ContactPage from './pages/ContactPage';
import InnerPage from './pages/InnerPage';
import ConsultationCTA from './components/ConsultationCTA';
import IntroAnimation from './components/IntroAnimation';
import { PRODUCTS } from './data/siteData';
import './index.css';

const ProductPage = ({ slug }) => {
  const product = PRODUCTS.find(p => p.link === `/${slug}`);
  return (
    <>
      <InnerPage
        title={product?.title || 'Product'}
        breadcrumb="Our Products"
        heroImage="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80"
      >
        <div style={{ maxWidth: 740 }}>
          <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20, borderLeft: '4px solid #1F8A70', paddingLeft: 16, color: '#0B3C5D' }}>
            {product?.title}
          </h2>
          <p style={{ fontSize: 15.5, color: '#666', lineHeight: 1.9, marginBottom: 24 }}>
            {product?.desc} Our financial advisors work with you to understand your risk appetite, investment horizon, and financial goals to recommend the most suitable options.
          </p>
          <p style={{ fontSize: 15.5, color: '#666', lineHeight: 1.9, marginBottom: 32 }}>
            At Finowise Freedom Group, we provide unbiased, client-first advice. We compare options across providers and select what's best for you — not what earns us the highest commission.
          </p>
          <button className="btn-green" onClick={() => window.location.href = '/contact'}>
            Talk to an Expert →
          </button>
        </div>
      </InnerPage>
      <ConsultationCTA />
    </>
  );
};

const ResourcePage = ({ title, content }) => (
  <>
    <InnerPage title={title} breadcrumb="Resources">
      <p style={{ fontSize: 15.5, color: '#666', lineHeight: 1.9, maxWidth: 740 }}>
        {content || `${title} content coming soon. Please contact us for more information.`}
      </p>
    </InnerPage>
    <ConsultationCTA />
  </>
);

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}
      <Router>
        <TopBar />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/who-we-are"      element={<AboutPage type="who-we-are" />} />
          <Route path="/what-we-do"      element={<AboutPage type="what-we-do" />} />
          <Route path="/why-we-do"       element={<AboutPage type="why-we-do" />} />
          <Route path="/basic-freedom-blueprint"         element={<BlueprintPage slug="basic-freedom-blueprint" />} />
          <Route path="/comprehensive-freedom-blueprint" element={<BlueprintPage slug="comprehensive-freedom-blueprint" />} />
          <Route path="/golden-age-freedom-blueprint"    element={<BlueprintPage slug="golden-age-freedom-blueprint" />} />
          <Route path="/fire-blueprint"                  element={<BlueprintPage slug="fire-blueprint" />} />
          <Route path="/nri-freedom-blueprint"           element={<BlueprintPage slug="nri-freedom-blueprint" />} />
          <Route path="/nextgen-blueprint"               element={<BlueprintPage slug="nextgen-blueprint" />} />
          <Route path="/financial-wellness"              element={<BlueprintPage slug="financial-wellness" />} />
          <Route path="/mutual-funds"        element={<ProductPage slug="mutual-funds" />} />
          <Route path="/pms"                 element={<ProductPage slug="pms" />} />
          <Route path="/aif"                 element={<ProductPage slug="aif" />} />
          <Route path="/fixed-income"        element={<ProductPage slug="fixed-income" />} />
          <Route path="/insurance"           element={<ProductPage slug="insurance" />} />
          <Route path="/loans"               element={<ProductPage slug="loans" />} />
          <Route path="/estate-planning"     element={<ProductPage slug="estate-planning" />} />
          <Route path="/investment-universe" element={<ProductPage slug="investment-universe" />} />
          <Route path="/words-of-wisdom" element={<ResourcePage title="Words Of Wisdom" content="Curated financial wisdom, quotes, and insights from our experts to guide your financial journey." />} />
          <Route path="/faqs"            element={<ResourcePage title="FAQs" content="Answers to the most common questions about mutual funds, insurance, financial planning, and our services." />} />
          <Route path="/unclaimed"       element={<ResourcePage title="Find Unclaimed Amount" content="Use our curated links to search for unclaimed mutual fund investments, insurance policies, shares, and bank deposits." />} />
          <Route path="/important-links" element={<ResourcePage title="Important Links" content="Direct links to SEBI, AMFI, NSE, BSE, RBI, Income Tax, and other important regulatory and government portals." />} />
          <Route path="/contact"     element={<ContactPage />} />
          <Route path="/disclosure"  element={<ResourcePage title="Disclosure" />} />
          <Route path="/privacy-policy" element={<ResourcePage title="Privacy Policy" />} />
          <Route path="/terms-of-use"  element={<ResourcePage title="Terms of Use" />} />
          <Route path="/disclaimer"    element={<ResourcePage title="Disclaimer" />} />
          <Route path="*" element={
            <InnerPage title="Page Not Found">
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: 72, marginBottom: 20 }}>🔍</div>
                <p style={{ color: '#666', marginBottom: 24 }}>The page you're looking for doesn't exist.</p>
                <button className="btn-green" onClick={() => window.location.href = '/'}>← Back to Home</button>
              </div>
            </InnerPage>
          } />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
