import React from 'react';
import InnerPage from './InnerPage';
import ConsultationCTA from '../components/ConsultationCTA';
import './AboutPage.css';

const AboutPage = ({ type }) => {
  const content = {
    'who-we-are': {
      title: 'Who We Are',
      breadcrumb: 'About Us',
      img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=80',
      heading: 'About Finowise Freedom Group',
      body: [
        'Finowise Freedom Group is a professionally managed financial advisory firm, registered with AMFI as a Mutual Fund Distributor (ARN: 263895).',
        'The word FINOWISE is a combination of three powerful words — FIN (Financial), O (Ocean), and WISE. Being WISE means not just being smart, intelligent, and knowledgeable, but also having the Right Mindset, Attitude, and Approach towards Money.',
        'In simple words, one should be wise enough in the financial ocean to achieve Financial Freedom.',
        'We are a team of passionate financial professionals who believe that every individual deserves the opportunity to live life on their own terms — financially free, happy, and secure.',
      ],
    },
    'what-we-do': {
      title: 'What We Do',
      breadcrumb: 'About Us',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80',
      heading: 'Our Services & Solutions',
      body: [
        'At Finowise, we offer a comprehensive range of financial services designed to take you from where you are today to where you want to be — financially free and happy.',
        'We provide personalized investment advisory, insurance planning, estate planning, and financial wellness programs tailored to your unique life situation and goals.',
        'Our unique approach combines financial products with education, empowering you to make informed decisions and take ownership of your financial future.',
      ],
    },
    'why-we-do': {
      title: 'Why We Do, What We Do',
      breadcrumb: 'About Us',
      img: 'https://images.unsplash.com/photo-1491336477066-31156b5e4f35?w=700&q=80',
      heading: 'Our Purpose',
      body: [
        'We are on a Mission to Educate, Inspire and Empower People to Live and Experience a Happy & Freedom Life.',
        'We ensure that our clients get the right amount of money available at the right time. We consistently educate, inspire, empower and transform peoples\' lives.',
        'We adhere to all professional ethics with utmost integrity and dedication — because we believe that trust is the foundation of every lasting financial relationship.',
      ],
    },
  };

  const page = content[type] || content['who-we-are'];

  return (
    <>
      <InnerPage title={page.title} breadcrumb={page.breadcrumb} heroImage={page.img}>
        <div className="about-layout">
          <div className="about-text">
            <h2 className="about-heading">{page.heading}</h2>
            {page.body.map((para, i) => (
              <p key={i} className="about-para">{para}</p>
            ))}

            {type === 'who-we-are' && (
              <div className="about-stats">
                {[['2000+', 'Happy Clients'], ['₹500Cr+', 'Assets Managed'], ['5', 'Pan-India Offices'], ['7', 'Unique Blueprints']].map(([val, lbl]) => (
                  <div key={lbl} className="about-stat">
                    <div className="as-val">{val}</div>
                    <div className="as-lbl">{lbl}</div>
                  </div>
                ))}
              </div>
            )}

            {type === 'what-we-do' && (
              <div className="about-services">
                {['Mutual Funds', 'PMS / Mini PMS', 'AIF', 'Fixed Income', 'Life Insurance', 'Health Insurance', 'Loans', 'Estate Planning'].map((s) => (
                  <span key={s} className="service-tag">{s}</span>
                ))}
              </div>
            )}

            {type === 'why-we-do' && (
              <div className="why-pillars">
                {[['📚', 'Educate', 'We make complex finance simple and understandable for everyone.'],
                  ['💡', 'Inspire', 'We motivate clients to take charge of their financial destiny.'],
                  ['💪', 'Empower', 'We give clients the tools, knowledge, and plan to succeed.']].map(([icon, title, desc]) => (
                  <div key={title} className="why-pillar">
                    <div className="wp-icon">{icon}</div>
                    <div className="wp-title">{title}</div>
                    <div className="wp-desc">{desc}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="about-img-col">
            <img src={page.img} alt={page.title} className="about-img" />
            <div className="about-badge">
              <div className="ab-val">AMFI</div>
              <div className="ab-lbl">Registered</div>
              <div className="ab-arn">ARN: 263895</div>
            </div>
          </div>
        </div>
      </InnerPage>
      <ConsultationCTA />
    </>
  );
};

export default AboutPage;
