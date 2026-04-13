import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaQuoteRight, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const reviews = [
  {
    name: 'Rahul S.',
    role: 'Food Enthusiast',
    text: 'The live grill experience is absolutely unparalleled! From the moment you walk in, the aroma hits you. The buffet spread is insane — starters, mains, and desserts. Easily the best premium BBQ in Chennai!',
    rating: 5,
    branch: 'T Nagar',
  },
  {
    name: 'Priya M.',
    role: 'Corporate Manager',
    text: "Booked the entire corporate package for our team of 40. Everything was seamless — the food quality, service, and ambiance were 5-star. The live grill at each table was an absolute show-stopper. Highly recommended.",
    rating: 5,
    branch: 'Chromepet',
  },
  {
    name: 'Dr. Vivek K.',
    role: 'Frequent Diner',
    text: 'The ambiance is incredibly luxurious. Dark rich interiors, precise lighting, and sizzling grills on every table — it feels exclusively elite. The mutton seekh kebab and coastal fish are absolute masterpieces!',
    rating: 5,
    branch: 'Madurai',
  },
];

const Reviews = () => {
  return (
    <section id="reviews" style={{ backgroundColor: '#070707', padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
      
      {/* Ambient background glow */}
      <div
        style={{
          position: 'absolute',
          top: '0%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100vw',
          height: '400px',
          background: 'radial-gradient(ellipse at top, rgba(200,10,10,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container className="position-relative z-1">
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center mb-5 pb-3">
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 800,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: '#ff3333',
                display: 'block',
                marginBottom: '10px'
              }}
            >
              Testimonials
            </span>
            <h2
              style={{
                fontSize: 'clamp(2.4rem, 4vw, 3.8rem)',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.1,
                marginBottom: '20px',
                letterSpacing: '-1px'
              }}
            >
              Stories Of <span className="premium-glow-text">Taste</span>
            </h2>
            <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, transparent, #ff3333, transparent)', margin: '0 auto' }} />
          </div>
        </ScrollReveal>

        <Row className="g-4 justify-content-center">
          {reviews.map((rev, idx) => (
            <Col lg={4} md={6} key={idx}>
              <ScrollReveal direction="up" delay={0.15 + idx * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  style={{
                    backgroundColor: 'rgba(20,20,20, 0.6)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,50,50,0.1)',
                    borderTop: '3px solid #cc0000',
                    borderRadius: '12px',
                    padding: '40px 30px',
                    height: '100%',
                    position: 'relative',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  }}
                >
                  {/* Decorative faint quote mark */}
                  <FaQuoteRight
                    size={60}
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '25px',
                      color: 'rgba(255,0,0,0.05)',
                      pointerEvents: 'none'
                    }}
                  />

                  {/* Stars & Location Tag */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                    <div style={{ display: 'flex', gap: '3px' }}>
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={15} style={{ color: '#ffcc00', filter: 'drop-shadow(0 0 4px rgba(255,200,0,0.4))' }} />
                      ))}
                    </div>
                    <span 
                      style={{ 
                        fontSize: '0.7rem', 
                        fontWeight: 800, 
                        color: 'rgba(255,255,255,0.5)', 
                        background: 'rgba(255,51,51,0.1)', 
                        padding: '4px 10px', 
                        borderRadius: '4px',
                        border: '1px solid rgba(255,51,51,0.2)',
                        letterSpacing: '1px',
                        textTransform: 'uppercase'
                      }}
                    >
                      📍 {rev.branch}
                    </span>
                  </div>

                  {/* Review Text */}
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.85)',
                      fontSize: '1rem',
                      lineHeight: 1.8,
                      fontStyle: 'italic',
                      marginBottom: '35px',
                      fontWeight: 300,
                      minHeight: '130px'
                    }}
                  >
                    "{rev.text}"
                  </p>

                  {/* Reviewer Info */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #440000, #cc0000)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 900,
                        fontSize: '1.2rem',
                        boxShadow: '0 4px 15px rgba(200,0,0,0.4)'
                      }}
                    >
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <h5 style={{ color: '#ffffff', fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 800, margin: '0 0 4px 0' }}>
                        {rev.name}
                      </h5>
                      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', margin: 0 }}>
                        {rev.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            </Col>
          ))}
        </Row>

        {/* Aggregate rating */}
        <ScrollReveal direction="up" delay={0.4}>
          <div className="text-center" style={{ marginTop: '70px', padding: '30px', background: 'rgba(20,20,20,0.4)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} size={24} style={{ color: '#ffcc00', filter: 'drop-shadow(0 0 8px rgba(255,200,0,0.5))' }} />
              ))}
            </div>
            <p style={{ color: '#e0e0e0', fontSize: '1.05rem', margin: 0 }}>
              <span style={{ color: '#ffffff', fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.4rem', marginRight: '5px' }}>4.9/5</span>
              Based on <strong style={{ color: '#ff3333' }}>2,000+</strong> pristine verified reviews on Google & Zomato
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
};

export default Reviews;
