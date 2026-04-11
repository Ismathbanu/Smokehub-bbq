import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaBuilding, FaGlassCheers, FaCalendarCheck, FaBriefcase,
  FaUsers, FaLeaf, FaMapMarkerAlt, FaWhatsapp, FaPhoneAlt,
  FaCheckCircle
} from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';

const services = [
  {
    icon: <FaGlassCheers size={28} />,
    title: 'Corporate Lunch & Dinner Buffets',
    desc: 'Treat your team to an unlimited buffet experience with live grills, global cuisines, and indulgent desserts. Impress clients and celebrate milestones in style.',
  },
  {
    icon: <FaUsers size={28} />,
    title: 'Team Outings & Celebrations',
    desc: 'Perfect for team bonding, success parties, and festive celebrations in a vibrant, lively setting that your team will remember.',
  },
  {
    icon: <FaCalendarCheck size={28} />,
    title: 'Bulk & Group Reservations',
    desc: 'Hassle-free booking for small teams to large corporate groups. We handle all the setup so you can focus on what matters.',
  },
  {
    icon: <FaBriefcase size={28} />,
    title: 'Custom Packages',
    desc: 'Flexible packages tailored to your company needs, budget, and group size. From intimate client lunches to large-scale annual events.',
  },
];

const whyUs = [
  'Spacious seating for large groups of 20 to 200+',
  'Quick, efficient service for time-conscious professionals',
  'Extensive Veg & Non-Veg options for all preferences',
  'Easily accessible prime locations across Chennai & Madurai',
  'Dedicated event coordinator for group bookings',
  'Customized menu planning & dietary accommodations',
  'Competitive group pricing and corporate rate cards',
  'AV setup & decor arrangements on request',
];

const idealFor = [
  'Team Lunches & Dinners',
  'Client Meetings & Entertaining',
  'Office Parties & Celebrations',
  'Annual Gatherings & Offsites',
  "Startup 'We-Got-Funded' Parties 🎉",
  'HR Events & Onboarding Dinners',
];

const Corporate = () => {
  return (
    <div>
      {/* Page Hero */}
      <div
        className="page-hero"
        style={{ backgroundImage: `url('/hero_bg_1775665988184.png')` }}
      >
        <div className="page-hero-content px-3">
          <span className="section-eyebrow">For Businesses</span>
          <h1
            className="text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900 }}
          >
            Corporate &amp;{' '}
            <span style={{ color: 'var(--fire-orange)' }}>Group Dining</span>
          </h1>
          <p
            className="mt-3"
            style={{ color: 'var(--text-gray)', maxWidth: '600px', margin: '12px auto 0' }}
          >
            Elevate your corporate dining experience at Smoke BBQ — where great food meets
            seamless service for unforgettable team events.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <section style={{ backgroundColor: 'var(--dark-bg)' }}>
        <Container>
          <ScrollReveal direction="up" delay={0.1}>
            <div className="text-center mb-5">
              <span className="section-eyebrow">What We Offer</span>
              <h2 className="section-title">Corporate Dining Services</h2>
              <div className="flame-divider" />
            </div>
          </ScrollReveal>
          <Row className="g-4">
            {services.map((svc, idx) => (
              <Col md={6} key={idx}>
                <ScrollReveal direction="up" delay={0.15 + idx * 0.1}>
                  <div className="fire-card p-4 h-100 d-flex gap-4">
                    <div
                      style={{
                        width: '60px',
                        height: '60px',
                        minWidth: '60px',
                        borderRadius: '8px',
                        background: 'rgba(255,107,0,0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--fire-orange)',
                      }}
                    >
                      {svc.icon}
                    </div>
                    <div>
                      <h5
                        className="text-white mb-2"
                        style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem' }}
                      >
                        {svc.title}
                      </h5>
                      <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
                        {svc.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Why Choose + Ideal For */}
      <section style={{ backgroundColor: '#0d0d0d' }}>
        <Container>
          <Row className="g-5">
            <Col lg={6}>
              <ScrollReveal direction="left" delay={0.2}>
                <span className="section-eyebrow">Why Smoke BBQ?</span>
                <h2
                  className="text-white mb-4"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}
                >
                  WHY CHOOSE US FOR{' '}
                  <span style={{ color: 'var(--fire-orange)' }}>CORPORATE?</span>
                </h2>
                <div className="flame-divider-left" />
                <ul className="list-unstyled mt-4">
                  {whyUs.map((item, i) => (
                    <li
                      key={i}
                      className="d-flex align-items-start gap-3 mb-3"
                      style={{ color: 'var(--text-gray)', fontSize: '0.95rem' }}
                    >
                      <FaCheckCircle
                        style={{ color: 'var(--fire-orange)', marginTop: '3px', flexShrink: 0 }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </Col>
            <Col lg={6}>
              <ScrollReveal direction="right" delay={0.3}>
                <span className="section-eyebrow">Ideal Events</span>
                <h2
                  className="text-white mb-4"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}
                >
                  PERFECT FOR{' '}
                  <span style={{ color: 'var(--fire-orange)' }}>ANY OCCASION</span>
                </h2>
                <div className="flame-divider-left" />
                <div className="mt-4 d-flex flex-wrap gap-3">
                  {idealFor.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        background: 'rgba(255,107,0,0.08)',
                        border: '1px solid rgba(255,107,0,0.2)',
                        borderRadius: '4px',
                        padding: '10px 18px',
                        color: 'var(--text-white)',
                        fontSize: '0.88rem',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 600,
                        letterSpacing: '0.5px',
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                {/* Locations repeat */}
                <div
                  className="mt-5 p-4"
                  style={{
                    background: 'rgba(255,107,0,0.05)',
                    border: '1px solid rgba(255,107,0,0.2)',
                    borderRadius: '8px',
                  }}
                >
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <FaMapMarkerAlt style={{ color: 'var(--fire-orange)' }} />
                    <h6
                      className="text-white mb-0"
                      style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '2px' }}
                    >
                      AVAILABLE AT ALL BRANCHES
                    </h6>
                  </div>
                  <div className="d-flex flex-wrap gap-3">
                    {['T Nagar', 'Chromepet', 'Madurai'].map((branch) => (
                      <span
                        key={branch}
                        style={{
                          color: 'var(--fire-orange)',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                        }}
                      >
                        📍 {branch}
                      </span>
                    ))}
                  </div>
                  <p
                    className="mt-3 mb-0"
                    style={{ color: 'var(--text-dim)', fontSize: '0.83rem' }}
                  >
                    Consistent quality and dedicated group service across all three locations.
                  </p>
                </div>
              </ScrollReveal>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section - Advanced Parallax & Premium UI */}
      <section
        style={{
          position: 'relative',
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.85)), url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1920&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          padding: '160px 0',
          borderTop: '1px solid rgba(255,107,0,0.15)',
          overflow: 'hidden'
        }}
      >
        {/* Subtle radial glow to center the focus */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, rgba(255,107,0,0.1), transparent 70%)', zIndex: 1 }}></div>

        <Container style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal direction="up" delay={0.2}>
            <div 
              style={{ 
                background: 'rgba(5,5,5,0.4)', 
                backdropFilter: 'blur(12px)', 
                padding: '80px 40px', 
                borderRadius: '32px', 
                border: '1px solid rgba(255,107,0,0.2)',
                boxShadow: '0 40px 100px rgba(0,0,0,0.9)'
              }}
              className="text-center"
            >
              <span className="section-eyebrow" style={{ color: 'var(--fire-orange)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '6px', fontSize: '1rem', display: 'block', marginBottom: '20px' }}>
                FOR EXCLUSIVE CORPORATE BOOKINGS
              </span>
              <h2
                className="text-white mb-4"
                style={{ 
                  fontFamily: 'var(--font-heading)', 
                  fontSize: 'clamp(2.8rem, 7vw, 4.5rem)', 
                  fontWeight: 900,
                  textShadow: '0 10px 40px rgba(0,0,0,1)',
                  lineHeight: 1.05,
                  letterSpacing: '-1px'
                }}
              >
                Plan Your Next <br />
                <span style={{ color: 'var(--fire-orange)', position: 'relative' }}>
                  Corporate Gathering
                  <div style={{ position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)', width: '100px', height: '4px', background: 'var(--fire-orange)', borderRadius: '2px' }}></div>
                </span>
              </h2>
              <p
                style={{
                  color: 'rgba(255,255,255,0.9)', 
                  maxWidth: '800px',
                  margin: '40px auto 60px',
                  fontSize: '1.25rem',
                  lineHeight: 1.8,
                  fontWeight: 400,
                  textShadow: '0 2px 15px rgba(0,0,0,0.8)'
                }}
              >
                Experience the perfect blend of luxury dining and seamless professional service. 
                Our team handles every detail — you focus on the networking.
              </p>
              
              <div className="d-flex flex-wrap gap-4 justify-content-center">
                <Link 
                  to="/reservations" 
                  className="btn-custom-glow" 
                  style={{ 
                    padding: '18px 45px', 
                    fontSize: '1.1rem', 
                    fontWeight: 800, 
                    borderRadius: '50px',
                    background: 'var(--fire-orange)',
                    color: '#fff',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    boxShadow: '0 15px 45px rgba(255,107,0,0.4)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(255,107,0,0.6)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 15px 45px rgba(255,107,0,0.4)'; }}
                >
                  <FaCalendarCheck className="me-2" /> Book Event
                </Link>
                
                <a 
                  href="tel:+919876543210" 
                  className="btn-custom-outline-glow"
                  style={{ 
                    padding: '18px 45px', 
                    fontSize: '1.1rem', 
                    fontWeight: 800, 
                    borderRadius: '50px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    color: '#fff',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'all 0.3s ease',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    backdropFilter: 'blur(5px)'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--fire-orange)'; e.currentTarget.style.color = 'var(--fire-orange)'; e.currentTarget.style.background = 'rgba(255,107,0,0.05)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'transparent'; }}
                >
                  <FaPhoneAlt className="me-2" /> Call Sales
                </a>
                
                <a
                  href="https://wa.me/919876543210?text=Hi%2C%20I'm%20interested%20in%20a%20corporate%20booking%20at%20Smoke%20BBQ"
                  target="_blank"
                  rel="noreferrer"
                  style={{ 
                    padding: '18px 45px', 
                    fontSize: '1.1rem', 
                    fontWeight: 800, 
                    borderRadius: '50px',
                    background: '#25D366',
                    color: '#fff',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 15px 45px rgba(37,211,102,0.3)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 55px rgba(37,211,102,0.5)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 15px 45px rgba(37,211,102,0.3)'; }}
                >
                  <FaWhatsapp className="me-2" /> WhatsApp
                </a>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
};

export default Corporate;
