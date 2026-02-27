import React from 'react';
import { Link } from 'react-router-dom';
import { OFFICES } from '../data/siteData';
import './Footer.css';

const REGULATORY_LINKS = [
  { label: "NSE", href: "https://nseindia.com" },
  { label: "BSE", href: "https://www.bseindia.com" },
  { label: "SEBI", href: "https://www.sebi.gov.in" },
  { label: "RBI", href: "https://www.rbi.org.in" },
  { label: "CDSL", href: "https://www.cdslindia.com" },
  { label: "NCDEX", href: "https://www.ncdex.com" },
  { label: "MCX", href: "https://www.mcxindia.com" },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          {/* Logo */}
          <div className="footer-logo-wrap">
            <div className="footer-logo">
              <svg width="42" height="48" viewBox="0 0 42 48" fill="none">
                <path d="M6 42 C6 16 21 4 36 10" stroke="#C0392B" strokeWidth="5" strokeLinecap="round"/>
                <path d="M6 42 C26 42 36 28 36 10" stroke="#2E8B8B" strokeWidth="5" strokeLinecap="round"/>
              </svg>
              <div>
                <span style={{ color: '#C0392B', fontSize: 26, fontWeight: 800 }}>Fino</span>
                <span style={{ color: '#2E8B8B', fontSize: 26, fontWeight: 800 }}>wise</span>
                <div style={{ fontSize: 8, letterSpacing: 2, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', fontWeight: 600 }}>
                  BE WISE • BE WHEALTHY • BE HAPPY
                </div>
              </div>
            </div>
          </div>

          {/* Offices Grid */}
          <div className="footer-offices">
            {OFFICES.map((office, i) => (
              <div key={i} className="footer-office">
                <h4 className="office-city">{office.city}</h4>
                <p className="office-address">{office.address}</p>
                <p className="office-phone">Call: {office.phone}</p>
              </div>
            ))}

            {/* Important Links */}
            <div className="footer-links-col">
              <h4 className="office-city">Important Links</h4>
              <Link to="/who-we-are" className="footer-link">About Us</Link>
              <Link to="/contact" className="footer-link">Contact Us</Link>
            </div>
          </div>

          {/* Regulatory Links */}
          <div className="footer-regulatory">
            {REGULATORY_LINKS.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="reg-link">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="footer-disclaimer">
        <div className="container">
          <p>
            <strong>Risk Factors – </strong>
            Investments in Mutual Funds are subject to Market Risks. Read all scheme related documents carefully before investing. 
            Mutual Fund Schemes do not assure or guarantee any returns. Past performances of any Mutual Fund Scheme may or may not be sustained in future. 
            There is no guarantee that the investment objective of any suggested scheme shall be achieved. All existing and prospective investors are advised to 
            check and evaluate the Exit loads and other cost structure (TER) applicable at the time of making the investment before finalizing on any investment 
            decision for Mutual Funds schemes. We deal in Regular Plans only for Mutual Fund Schemes and earn a Trailing Commission on client investments.
          </p>
          <p style={{ marginTop: 10 }}>
            AMFI Registered Mutual Fund Distributor | ARN: 263895 | Date of Registration: 11/07/2022 | Current Validity: 08/02/2026
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© Copyright Finowise Freedom LLP. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/disclosure">Disclosure</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
            <Link to="/disclaimer">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
