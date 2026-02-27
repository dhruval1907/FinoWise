import React, { useState } from 'react';
import InnerPage from './InnerPage';
import { OFFICES } from '../data/siteData';
import './ContactPage.css';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <InnerPage
      title="Contact Us"
      breadcrumb="Contact"
      heroImage="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80"
    >
      <div className="contact-layout">
        {/* Form */}
        <div className="contact-form-wrap">
          <h2 className="contact-form-title">Send Us a Message</h2>
          <p className="contact-form-sub">Schedule a free consultation or ask us anything. We'll respond within 24 hours.</p>

          {submitted ? (
            <div className="contact-success">
              <div className="success-icon">✅</div>
              <h3>Thank you for reaching out!</h3>
              <p>We'll get back to you within 24 hours to schedule your free consultation.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" required placeholder="Your full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" required placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input type="email" required placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                  <option value="">Select a subject</option>
                  <option>Mutual Fund Investment</option>
                  <option>Insurance Planning</option>
                  <option>Retirement Planning</option>
                  <option>FIRE Planning</option>
                  <option>NRI Investment</option>
                  <option>Estate Planning</option>
                  <option>Free WHealth Check</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="How can we help you?" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" className="btn-red contact-submit">
                Schedule Free Consultation →
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div className="contact-info">
          <div className="contact-info-card">
            <h3>Get In Touch</h3>
            <div className="ci-items">
              <div className="ci-item">
                <div className="ci-icon">📞</div>
                <div>
                  <div className="ci-label">Phone</div>
                  <a href="tel:+919137654191">+91 91376 54191</a>
                </div>
              </div>
              <div className="ci-item">
                <div className="ci-icon">✉</div>
                <div>
                  <div className="ci-label">Email</div>
                  <a href="mailto:connect@finowise.in">connect@finowise.in</a>
                </div>
              </div>
              <div className="ci-item">
                <div className="ci-icon">🏢</div>
                <div>
                  <div className="ci-label">Registration</div>
                  <div>AMFI Reg. | ARN: 263895</div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-offices">
            <h3>Our Offices</h3>
            {OFFICES.map((o, i) => (
              <div key={i} className="co-office">
                <div className="co-city">{o.city}</div>
                <div className="co-addr">{o.address}</div>
                <div className="co-phone">{o.phone}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </InnerPage>
  );
};

export default ContactPage;
