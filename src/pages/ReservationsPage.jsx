import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaFire } from 'react-icons/fa';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';

const branches = [
  {
    name: 'T Nagar',
    phone: '+91 98765 43210',
    address: 'No. 28, Pondy Bazaar, T Nagar, Chennai – 17',
    color: '#ff2222'
  },
  {
    name: 'Chromepet',
    phone: '+91 98765 43211',
    address: 'No. 5, GST Road, Chromepet, Chennai – 44',
    color: '#cc0000'
  },
  {
    name: 'Anna Nagar',
    phone: '+91 98765 43212',
    address: 'No. 14, Bypass Road, Madurai – 20',
    color: '#ff4444'
  }
];

const ReservationsPage = () => {
  return (
    <div style={{ backgroundColor: '#050505', color: '#fff', minHeight: '100vh', overflow: 'hidden' }}>
      
      {/* 1. TOP HERO BANNER - MATCHING REFERENCE IMAGE */}
      <section 
        style={{ 
          background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.85)), url('/hd_sizzling_grill.png') center/cover`,
          padding: '140px 0 100px',
          textAlign: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          position: 'relative'
        }}
      >
        <Container>
          <ScrollReveal direction="up">
            <span style={{ 
              color: '#ff2222', 
              letterSpacing: '6px', 
              fontWeight: 900, 
              textTransform: 'uppercase', 
              display: 'block', 
              marginBottom: '20px', 
              fontSize: '0.9rem' 
            }}>
              RESERVE YOUR SPOT
            </span>
            <h1 style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: 'clamp(3rem, 8vw, 6.5rem)', 
              fontWeight: 900, 
              color: '#fff',
              margin: '0 0 24px', 
              lineHeight: 1,
              letterSpacing: '-2px'
            }}>
              BOOK YOUR <span style={{ color: '#ff0000' }}>TABLE</span>
            </h1>
            <p style={{ 
              color: 'rgba(255,255,255,0.9)', 
              maxWidth: '750px', 
              margin: '0 auto 40px', 
              fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
              lineHeight: 1.6,
              fontWeight: 500
            }}>
              Reserve your table now and experience the grill like never before. We confirm within 30 minutes.
            </p>

            {/* Trust Signals with Green Checkmarks */}
            <div className="d-flex flex-wrap justify-content-center gap-4 mt-5">
              {[
                'Instant confirmation',
                'Free cancellation 24h before',
                'WhatsApp updates'
              ].map((text, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '0.95rem', fontWeight: 600 }}>
                  <span style={{ 
                    background: '#25D366', 
                    color: '#fff', 
                    width: '20px', 
                    height: '20px', 
                    borderRadius: '4px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontSize: '12px'
                  }}>✓</span>
                  {text}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </section>
      {/* 2. SPLIT CONTACT SECTION */}
      <Row className="g-0">
        
        {/* ── LEFT SIDE: THE IMAGE ── */}
        <Col lg={6} className="position-relative d-none d-lg-block">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            style={{ height: '100%', width: '100%', position: 'relative' }}
          >
            <img 
              src="/hd_sizzling_grill.png" 
              alt="Sizzling Smoke Hub Grill" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute' }} 
            />
            {/* Dark Scrim / Vignette */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to right, rgba(5,5,5,0) 60%, rgba(5,5,5,1) 100%), linear-gradient(to top, rgba(5,5,5,0.4) 0%, transparent 40%)'
            }} />
            
            {/* Brand Overlay */}
            <div style={{ position: 'absolute', top: '50px', left: '50px', zIndex: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FaFire size={32} color="#ff3333" />
                <span style={{ 
                  fontFamily: 'var(--font-heading)', 
                  fontSize: '1.8rem', 
                  fontWeight: 900, 
                  letterSpacing: '2px',
                  textTransform: 'uppercase'
                }}>
                  Smoke <span style={{ color: '#ff3333' }}>Hub</span>
                </span>
              </div>
            </div>
          </motion.div>
        </Col>

        {/* ── RIGHT SIDE: THE CONTENT ── */}
        <Col lg={6} className="d-flex align-items-center" style={{ padding: '60px 5%' }}>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ width: '100%', maxWidth: '550px', margin: '0 auto' }}
          >
            <div className="d-flex flex-column gap-5">
              {branches.map((branch, i) => (
                <ScrollReveal key={i} direction="up" delay={0.4 + (i * 0.1)}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: '30px',
                    borderBottom: '1px solid rgba(255,255,255,0.08)'
                  }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', marginBottom: '4px', letterSpacing: '0.5px' }}>
                        {branch.name}
                      </h3>
                      <div className="d-flex align-items-center gap-4 mt-1">
                        <a 
                          href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                          style={{ 
                            color: '#fff', 
                            fontSize: '1.3rem', 
                            fontWeight: 900, 
                            fontFamily: 'var(--font-heading)', 
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                          }}
                        >
                          <FaPhoneAlt size={16} color="#ff3333" /> {branch.phone}
                        </a>
                      </div>
                    </div>

                    <div className="d-flex gap-3">
                       <a 
                          href={`https://wa.me/${branch.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            width: '50px',
                            height: '50px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.borderColor = '#25D366'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                       >
                         <FaWhatsapp size={22} />
                       </a>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <footer style={{ marginTop: '60px' }}>
              <div style={{ 
                background: 'linear-gradient(90deg, rgba(255,50,50,0.1), transparent)', 
                padding: '20px 30px', 
                borderRadius: '8px',
                borderLeft: '4px solid #ff3333'
              }}>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: 0, fontStyle: 'italic' }}>
                   "True hospitality consists of giving the best of yourself to your guests."<br/>
                   — Experience the Heat at Smoke Hub.
                </p>
              </div>
            </footer>
          </motion.div>
        </Col>
      </Row>
    </div>
  );
};

export default ReservationsPage;
