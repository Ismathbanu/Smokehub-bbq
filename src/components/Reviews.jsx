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
    <section id="reviews" style={{ backgroundColor: 'var(--bg-primary)', padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      
      {/* Ambient background glow */}
      <div
        style={{
          position: 'absolute',
          top: '0%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100vw',
          height: '400px',
          background: 'radial-gradient(ellipse at top, rgba(var(--accent-color-rgb), 0.1), transparent 70%)',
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
                color: 'var(--accent-color)',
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
                color: 'var(--text-main)',
                lineHeight: 1.1,
                marginBottom: '20px',
                letterSpacing: '-1px'
              }}
            >
              Stories Of <span className="premium-glow-text">Taste</span>
            </h2>
            <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, transparent, var(--accent-color), transparent)', margin: '0 auto' }} />
          </div>
        </ScrollReveal>

        <Row className="g-5 justify-content-center">
          {reviews.map((rev, idx) => (
            <Col lg={4} md={6} key={idx}>
              <ScrollReveal direction="up" delay={0.15 + idx * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-glow)',
                    borderTop: '4px solid var(--accent-color)',
                    borderRadius: '16px',
                    padding: '45px 35px',
                    height: '100%',
                    position: 'relative',
                    boxShadow: 'var(--card-shadow)',
                  }}
                >
                  {/* Decorative faint quote mark */}
                  <FaQuoteRight
                    size={60}
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '25px',
                      color: 'rgba(var(--accent-color-rgb), 0.08)',
                      pointerEvents: 'none'
                    }}
                  />

                  {/* Stars & Location Tag */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                    <div style={{ display: 'flex', gap: '3px' }}>
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={15} style={{ color: '#ffcc00' }} />
                      ))}
                    </div>
                    <span 
                      style={{ 
                        fontSize: '0.7rem', 
                        fontWeight: 900, 
                        color: 'var(--text-main)', 
                        background: 'rgba(var(--accent-color-rgb), 0.1)', 
                        padding: '6px 12px', 
                        borderRadius: '30px',
                        border: '1px solid var(--border-glow)',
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
                      color: 'var(--text-main)',
                      fontSize: '1.05rem',
                      lineHeight: 1.8,
                      fontStyle: 'italic',
                      marginBottom: '40px',
                      fontWeight: 400,
                      minHeight: '120px'
                    }}
                  >
                    "{rev.text}"
                  </p>

                  {/* Reviewer Info */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        background: 'var(--accent-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 900,
                        fontSize: '1.3rem',
                        boxShadow: '0 6px 15px rgba(var(--accent-color-rgb), 0.3)'
                      }}
                    >
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <h5 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 800, margin: '0 0 4px 0' }}>
                        {rev.name}
                      </h5>
                      <p style={{ color: 'var(--text-sub)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', margin: 0 }}>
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
          <div className="text-center" style={{ marginTop: '80px', padding: '40px', background: 'var(--bg-secondary)', borderRadius: '24px', border: '1px solid var(--border-glow)', boxShadow: 'var(--card-shadow)' }}>
            <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} size={28} style={{ color: '#ffcc00' }} />
              ))}
            </div>
            <p style={{ color: 'var(--text-sub)', fontSize: '1.15rem', margin: 0, fontWeight: 500 }}>
              <span style={{ color: 'var(--text-main)', fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.8rem', marginRight: '8px' }}>4.9/5</span>
              Based on <strong style={{ color: 'var(--accent-color)' }}>2,000+</strong> pristine verified reviews on Google & Zomato
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
};

export default Reviews;
