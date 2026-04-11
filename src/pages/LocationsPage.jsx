import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const branches = [
  {
    name: 'T Nagar',
    city: 'Chennai',
    tag: 'Flagship Branch',
    address: 'No. 28, Pondy Bazaar, T Nagar, Chennai – 600 017',
    phone: '+91 98765 43210',
    email: 'tnagar@smokebbq.in',
    timings: 'All Days: 12:00 PM – 11:30 PM',
    note: 'Valet parking available. Rooftop seating on request.',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.0!2d80.2!3d13.04!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAyJzI0LjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1',
    color: 'var(--fire-orange)',
  },
  {
    name: 'Chromepet',
    city: 'Chennai',
    tag: 'Family Dining',
    address: 'No. 5, GST Road, Chromepet, Chennai – 600 044',
    phone: '+91 98765 43211',
    email: 'chromepet@smokebbq.in',
    timings: 'All Days: 12:00 PM – 11:30 PM',
    note: 'Multi-level dining. Exclusive family & private rooms.',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d80.14!3d12.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU3JzAwLjAiTiA4MMKwMDgnMjQuMCJF!5e0!3m2!1sen!2sin!4v1',
    color: 'var(--fire-amber)',
  },
  {
    name: 'Madurai',
    city: 'Madurai',
    tag: 'Temple City Branch',
    address: 'No. 14, Bypass Road, Anna Nagar, Madurai – 625 020',
    phone: '+91 98765 43212',
    email: 'madurai@smokebbq.in',
    timings: 'All Days: 12:00 PM – 11:00 PM',
    note: 'Largest seating capacity. Ideal for large gatherings.',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.0!2d78.12!3d9.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTUnNDguMCJOIDc4wrAwNyc0OC4wIkU!5e0!3m2!1sen!2sin!4v1',
    color: 'var(--fire-red)',
  },
];

const LocationsPage = () => {
  return (
    <div style={{ backgroundColor: 'var(--dark-bg)' }}>
      {/* Page Hero */}
      <div
        className="page-hero"
        style={{ backgroundImage: `url('/hero_bg_1775665988184.png')` }}
      >
        <div className="page-hero-content px-3">
          <span className="section-eyebrow">Find Us Near You</span>
          <h1
            className="text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900 }}
          >
            Our <span style={{ color: 'var(--fire-orange)' }}>Locations</span>
          </h1>
          <p className="mt-3" style={{ color: 'var(--text-gray)', maxWidth: '550px', margin: '12px auto 0' }}>
            Three branches. One legendary BBQ experience. Find the Smoke BBQ nearest to you.
          </p>
        </div>
      </div>

      {/* Branch Cards */}
      <section>
        <Container>
          {branches.map((branch, idx) => (
            <ScrollReveal key={idx} direction="up" delay={0.1 + idx * 0.15}>
              <div
                className="mb-5 p-0 overflow-hidden"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,107,0,0.15)',
                  borderRadius: '12px',
                }}
              >
                <Row className="g-0">
                  {/* Map */}
                  <Col lg={5} className={idx % 2 !== 0 ? 'order-lg-2' : ''}>
                    <div style={{ height: '100%', minHeight: '320px' }}>
                      <iframe
                        src={branch.mapEmbed}
                        width="100%"
                        height="100%"
                        style={{ border: 0, minHeight: '320px', filter: 'grayscale(0.3) contrast(1.1)' }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`${branch.name} Map`}
                      />
                    </div>
                  </Col>

                  {/* Info */}
                  <Col lg={7} className="p-4 p-lg-5 d-flex flex-column justify-content-center">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          letterSpacing: '2px',
                          textTransform: 'uppercase',
                          color: branch.color,
                          background: `${branch.color}18`,
                          padding: '5px 14px',
                          borderRadius: '20px',
                        }}
                      >
                        {branch.tag}
                      </span>
                    </div>

                    <h2
                      className="text-white mb-1"
                      style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem' }}
                    >
                      {branch.name}
                    </h2>
                    <p style={{ color: branch.color, marginBottom: '24px', fontWeight: 600 }}>{branch.city}</p>

                    <div className="d-flex flex-column gap-3 mb-4">
                      <div className="d-flex align-items-start gap-3">
                        <FaMapMarkerAlt style={{ color: branch.color, marginTop: '3px', flexShrink: 0 }} />
                        <span style={{ color: 'var(--text-gray)', fontSize: '0.95rem' }}>{branch.address}</span>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <FaPhoneAlt style={{ color: branch.color, flexShrink: 0 }} />
                        <a href={`tel:${branch.phone}`} style={{ color: 'var(--text-gray)', textDecoration: 'none', fontSize: '0.95rem' }}>
                          {branch.phone}
                        </a>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <FaEnvelope style={{ color: branch.color, flexShrink: 0 }} />
                        <a href={`mailto:${branch.email}`} style={{ color: 'var(--text-gray)', textDecoration: 'none', fontSize: '0.95rem' }}>
                          {branch.email}
                        </a>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <FaClock style={{ color: branch.color, flexShrink: 0 }} />
                        <span style={{ color: 'var(--text-gray)', fontSize: '0.95rem' }}>{branch.timings}</span>
                      </div>
                    </div>

                    <p
                      style={{
                        color: 'var(--text-dim)',
                        fontSize: '0.85rem',
                        fontStyle: 'italic',
                        marginBottom: '28px',
                        paddingLeft: '28px',
                        borderLeft: `2px solid ${branch.color}55`,
                      }}
                    >
                      {branch.note}
                    </p>

                    <div className="d-flex gap-3 flex-wrap mt-2">
                      <Link 
                        to="/reservations" 
                        style={{
                          background: 'linear-gradient(135deg, #ff2222, #b30000)',
                          color: '#fff',
                          textDecoration: 'none',
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 800,
                          fontSize: '0.9rem',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          padding: '12px 28px',
                          borderRadius: '6px',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 8px 25px rgba(200,0,0,0.4)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(200,0,0,0.6)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(200,0,0,0.4)'; }}
                      >
                        <span style={{ fontSize: '1.2rem' }}>📅</span> Book Table
                      </Link>
                      
                      <a
                        href={`https://wa.me/91${branch.phone.replace(/\D/g, '').slice(-10)}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          background: 'linear-gradient(135deg, #25D366, #128C7E)',
                          color: '#fff',
                          textDecoration: 'none',
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 800,
                          fontSize: '0.9rem',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          padding: '12px 24px',
                          borderRadius: '6px',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 8px 25px rgba(37, 211, 102, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(37, 211, 102, 0.5)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 211, 102, 0.3)'; }}
                      >
                        <FaWhatsapp size={18} /> WhatsApp
                      </a>
                      
                      <a 
                        href={`tel:${branch.phone}`} 
                        style={{
                          background: 'rgba(20,20,20,0.6)',
                          color: '#fff',
                          textDecoration: 'none',
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 800,
                          fontSize: '0.9rem',
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          padding: '12px 24px',
                          borderRadius: '6px',
                          border: '2px solid rgba(255,50,50,0.7)',
                          transition: 'all 0.3s ease',
                          backdropFilter: 'blur(5px)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,50,50,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(20,20,20,0.6)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                      >
                        <FaPhoneAlt size={16} style={{ color: '#ff3333' }} /> Call
                      </a>
                    </div>
                  </Col>
                </Row>
              </div>
            </ScrollReveal>
          ))}
        </Container>
      </section>
    </div>
  );
};

export default LocationsPage;
