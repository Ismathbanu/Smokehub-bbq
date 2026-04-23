import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaWhatsapp, FaDirections } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const locationsData = [
  {
    name: 'T Nagar',
    city: 'Chennai',
    address: 'No. 28, Pondy Bazaar, T Nagar, Chennai - 600 017',
    phone: '044 4631 0909',
    timings: '12:00 PM – 11:30 PM (All Days)',
    tag: 'Flagship Restaurant',
    bgImage: '/branch_tnagar.png',
  },
  {
    name: 'Chromepet',
    city: 'Chennai',
    address: 'No. 5, GST Road, Chromepet, Chennai - 600 044',
    phone: '044 4631 0909',
    timings: '12:00 PM – 11:30 PM (All Days)',
    tag: 'Family Dining',
    bgImage: '/branch_chromepet.png',
  },
  {
    name: 'Madurai',
    city: 'Madurai',
    address: 'No. 14, Bypass Road, Anna Nagar, Madurai - 625 020',
    phone: '044 4631 0909',
    timings: '12:00 PM – 11:00 PM (All Days)',
    tag: 'Temple City Elite',
    bgImage: '/branch_madurai.png',
  },
];

const Locations = ({ minimal = false }) => {
  return (
    <section id="locations" style={{ padding: minimal ? '80px 0' : '100px 0', backgroundColor: 'var(--bg-primary)', position: 'relative' }}>
      
      {/* Ambient glowing orb - made noticeably brighter */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vw',
          height: '70vw',
          background: 'radial-gradient(circle, rgba(220,10,10,0.12) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <Container className="position-relative z-1">
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 800,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'var(--accent-color)',
                display: 'block',
                marginBottom: '10px'
              }}
            >
              Our Coverage
            </span>
            <h2
              style={{
                fontSize: 'clamp(2.6rem, 4vw, 4.2rem)',
                fontWeight: 900,
                color: 'var(--text-main)',
                lineHeight: 1.1,
                marginBottom: '20px',
                letterSpacing: '-1px',
                textShadow: 'none'
              }}
            >
              Find a <span className="premium-glow-text" style={{ fontSize: '1.2em' }}>Smoke Hub</span>
            </h2>
            <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, transparent, var(--accent-color), transparent)', margin: '0 auto 24px', borderRadius: '4px' }} />
            <p style={{ color: 'var(--text-sub)', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
              Three iconic locations. One legendary grilling experience.
              Choose your nearest branch and let the feast begin.
            </p>
          </div>
        </ScrollReveal>

        <Row className="justify-content-center g-5">
          {locationsData.map((loc, idx) => (
            <Col lg={4} md={6} key={idx}>
              <ScrollReveal direction="up" delay={0.2 + idx * 0.15}>
                <motion.div
                  whileHover="hover"
                  initial="rest"
                  style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    height: '100%',
                    minHeight: '480px',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    group: 'true'
                  }}
                >
                  {/* Background Image Panel */}
                  <motion.div
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.1 }
                    }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      top: 0, left: 0, right: 0,
                      height: '55%', /* Image only fills top half to keep bottom clean */
                      backgroundImage: `url(${loc.bgImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      filter: 'brightness(1.25) saturate(1.1)', /* Brighten the visual */
                      zIndex: 0
                    }}
                  />

                  {/* Gradient to blend image to text panel */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '25%', left: 0, right: 0, height: '30%',
                      background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
                      zIndex: 1
                    }}
                  />

                  {/* Top Tag - Brightened */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '16px',
                      right: '16px',
                      background: 'rgba(200,0,0,0.85)',
                      backdropFilter: 'blur(5px)',
                      border: '1px solid rgba(255,255,255,0.4)',
                      padding: '8px 16px',
                      borderRadius: '30px',
                      zIndex: 2,
                      boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
                    }}
                  >
                    <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {loc.tag}
                    </span>
                  </div>

                  {/* Clean Content Panel - Opaque so text is perfectly readable */}
                  <div style={{ position: 'relative', zIndex: 2, background: 'var(--bg-secondary)', padding: '25px', borderTop: '2px solid var(--border-glow)' }}>
                    <h3 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-heading)', fontSize: '2.1rem', fontWeight: 900, marginBottom: '6px' }}>
                      {loc.name}
                    </h3>
                    <p style={{ color: 'var(--accent-color)', fontSize: '0.9rem', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px' }}>
                      {loc.city}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '30px' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                        <div style={{ padding: '8px', background: 'rgba(var(--accent-color-rgb), 0.15)', borderRadius: '8px', color: 'var(--accent-color)', marginTop: '-4px' }}>
                          <FaMapMarkerAlt size={16} />
                        </div>
                        <span style={{ color: 'var(--text-sub)', fontSize: '0.95rem', lineHeight: 1.5, fontWeight: 500 }}>
                          {loc.address}
                        </span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <div style={{ padding: '8px', background: 'rgba(var(--accent-color-rgb), 0.15)', borderRadius: '8px', color: 'var(--accent-color)' }}>
                          <FaPhoneAlt size={16} />
                        </div>
                        <span style={{ color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: 500 }}>
                          {loc.phone}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <div style={{ padding: '8px', background: 'rgba(var(--accent-color-rgb), 0.15)', borderRadius: '8px', color: 'var(--accent-color)' }}>
                          <FaClock size={16} />
                        </div>
                        <span style={{ color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: 500 }}>
                          {loc.timings}
                        </span>
                      </div>
                    </div>

                    {!minimal && (
                      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                        <Link
                          to="/reservations"
                          style={{
                            flex: 1,
                            textAlign: 'center',
                            background: 'var(--accent-color)',
                            color: '#fff',
                            textDecoration: 'none',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: 800,
                            fontSize: '0.8rem',
                            letterSpacing: '1px',
                            textTransform: 'uppercase',
                            padding: '14px 0',
                            borderRadius: '6px',
                            transition: 'all 0.3s ease',
                            border: '1px solid rgba(255,100,100,0.3)',
                            boxShadow: '0 6px 20px rgba(220,0,0,0.35)',
                          }}
                          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(220,0,0,0.5)'; }}
                          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(220,0,0,0.35)'; }}
                        >
                          Book Table
                        </Link>
                        <a
                          href={`https://wa.me/91${loc.phone.replace(/\D/g, '').slice(-10)}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            background: '#25D366',
                            color: '#fff',
                            textDecoration: 'none',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: 800,
                            fontSize: '0.8rem',
                            letterSpacing: '1px',
                            textTransform: 'uppercase',
                            padding: '14px 20px',
                            borderRadius: '6px',
                            border: 'none',
                            boxShadow: '0 6px 20px rgba(37,211,102,0.35)',
                            transition: 'all 0.3s ease',
                          }}
                          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(37,211,102,0.5)'; }}
                          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(37,211,102,0.35)'; }}
                        >
                          <FaWhatsapp size={16} /> Chat
                        </a>
                      </div>
                    )}
                    
                    {minimal && (
                      <motion.div
                         variants={{
                           rest: { x: 0 },
                           hover: { x: 5 }
                         }}
                      >
                         <Link to="/contact" style={{ color: 'var(--accent-color)', fontSize: '0.95rem', textDecoration: 'none', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}>
                           Get Directions <FaDirections />
                         </Link>
                      </motion.div>
                    )}
                  </div>

                  {/* Bottom red accent line */}
                  <motion.div
                    variants={{
                      rest: { height: '0px', opacity: 0 },
                      hover: { height: '6px', opacity: 1 }
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'var(--accent-color)',
                      zIndex: 3,
                      boxShadow: '0 -4px 15px rgba(var(--accent-color-rgb), 0.5)'
                    }}
                  />
                </motion.div>
              </ScrollReveal>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Locations;
