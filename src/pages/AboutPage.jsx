import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFireAlt, FaUtensils, FaGlobe, FaHeart, FaPlay, FaCheckCircle } from 'react-icons/fa';
import ScrollReveal from '../components/ScrollReveal';

const stats = [
  { num: '03', label: 'Prime Locations' },
  { num: '10+', label: 'Years of Excellence' },
  { num: '50K+', label: 'Guests Served' },
  { num: '150+', label: 'Signature Dishes' },
];

const AboutPage = () => {
  return (
    <div style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* 1. Full Width Floating Ingredients Hero Banner */}
      <section
        style={{
          position: 'relative',
          minHeight: '75vh',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '12vh',
          backgroundColor: 'var(--bg-primary)',
          backgroundImage: `url('/about_banner_bbq_wide.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 75%',
          borderBottom: '1px solid var(--border-glow)'
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'var(--hero-overlay)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />

        <Container style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <ScrollReveal direction="down" delay={0.1}>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
                fontWeight: 700,
                color: 'var(--text-main)',
                letterSpacing: '3px',
                display: 'block',
                marginBottom: '10px',
                textShadow: '0 2px 10px rgba(0,0,0,0.8)'
              }}
            >
              Authentic Flavours
            </span>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
                fontWeight: 900,
                color: 'var(--text-main)',
                lineHeight: 1,
                marginBottom: '40px',
                textShadow: '0 5px 20px rgba(0,0,0,0.9)'
              }}
            >
              Delicious Food
            </h1>

            <p
              style={{
                color: 'var(--text-main)',
                fontSize: '1.15rem',
                maxWidth: '700px',
                margin: '0 auto',
                lineHeight: 1.8,
                fontWeight: 500,
                textShadow: '0 2px 10px rgba(0,0,0,0.1)',
                backgroundColor: 'var(--bg-overlay)',
                padding: '20px 30px',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--border-glow)'
              }}
            >
              At Smoke Hub, we bring people together over fire, flavor, and unforgettable dining experiences.
              With branches in T Nagar, Chromepet, and Madurai, we serve a carefully curated buffet featuring
              live grills, global culinary masterpieces, and indulgent desserts.
            </p>
          </ScrollReveal>
        </Container>
      </section>

      {/* 2. Luxury Stats Bar */}
      <section
        style={{
          background: 'var(--bg-secondary)',
          padding: '60px 0',
          borderBottom: '1px solid var(--border-glow)'
        }}
      >
        <Container>
          <Row className="text-center g-4">
            {stats.map((stat, i) => (
              <Col xs={6} md={3} key={i}>
                <ScrollReveal direction="up" delay={0.1 + i * 0.1}>
                  <div
                    style={{
                      fontSize: '3rem',
                      fontWeight: 900,
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-heading)',
                      textShadow: '0 0 20px rgba(255,50,50,0.5)',
                      lineHeight: 1
                    }}
                  >
                    {stat.num}
                  </div>
                  <div
                    style={{
                      color: 'var(--accent-color)',
                      textTransform: 'uppercase',
                      fontSize: '0.85rem',
                      fontWeight: 800,
                      letterSpacing: '2px',
                      marginTop: '8px'
                    }}
                  >
                    {stat.label}
                  </div>
                </ScrollReveal>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 3. Split About Section - Our Philosophy */}
      <section style={{ backgroundColor: 'var(--bg-primary)', padding: '120px 0', position: 'relative' }}>
        {/* Subtle background glow */}
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, var(--border-glow) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <Container style={{ position: 'relative', zIndex: 1 }}>
          <Row className="align-items-center g-5">
            <Col lg={5}>
              <ScrollReveal direction="left" delay={0.2}>
                <div
                  style={{
                    height: '600px',
                    backgroundImage: `url('/hero_bg_1775665988184.png')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '12px',
                    border: '1px solid var(--border-glow)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ position: 'absolute', inset: 0, background: 'var(--hero-overlay)' }} />

                  {/* Luxury Play Button */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="position-absolute top-50 start-50 translate-middle"
                  >
                    <div
                      style={{
                        width: '90px',
                        height: '90px',
                        background: 'var(--bg-secondary)',
                        backdropFilter: 'blur(10px)',
                        border: '2px solid var(--border-glow)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 0 30px var(--border-glow)',
                        paddingLeft: '6px'
                      }}
                    >
                      <FaPlay size={30} style={{ color: 'var(--accent-color)' }} />
                    </div>
                  </motion.div>
                </div>
              </ScrollReveal>
            </Col>

            <Col lg={6} className="offset-lg-1">
              <ScrollReveal direction="right" delay={0.3}>
                <span
                  style={{
                    color: 'var(--accent-color)',
                    fontWeight: 800,
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    fontSize: '0.9rem',
                    display: 'block',
                    marginBottom: '16px'
                  }}
                >
                  Our Philosophy
                </span>

                <h2
                  style={{ color: 'var(--text-main)', fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.2, fontWeight: 900, marginBottom: '8px' }}
                >
                  WHERE GREAT FOOD MEETS
                </h2>

                <span
                  className="premium-glow-text"
                  style={{
                    fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                    display: 'block',
                    marginBottom: '24px',
                  }}
                >
                  Great Moments
                </span>
                <div className="premium-glow-line" style={{ width: '60px', marginBottom: '30px' }} />

                <p style={{ color: 'var(--text-sub)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '20px' }}>
                  Whether it's a casual family gathering, a corporate team outing, or a grand celebration,
                  Smoke Hub is perfectly designed to host your special memories. We believe food tastes
                  better when shared with the people you love.
                </p>

                <p style={{ color: 'var(--text-sub)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '40px' }}>
                  Enjoy our signature skewers sizzling right at your table, followed by a lavish spread
                  of international and authentic local delicacies. Every visit is a vibrant and hearty feast.
                </p>

                {/* Platinum Features List */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <FaCheckCircle size={20} style={{ color: 'var(--accent-color)' }} />
                    <span style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Expert Chefs</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <FaCheckCircle size={20} style={{ color: 'var(--accent-color)' }} />
                    <span style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '1px', textTransform: 'uppercase' }}>5-Star Hygiene</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <FaCheckCircle size={20} style={{ color: 'var(--accent-color)' }} />
                    <span style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Fresh Ingredients</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <FaCheckCircle size={20} style={{ color: 'var(--accent-color)' }} />
                    <span style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Live Experience</span>
                  </div>
                </div>
              </ScrollReveal>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 4. Core Values Section */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '100px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Container>
          <ScrollReveal direction="up" delay={0.1}>
            <div className="text-center mb-5 pb-3">
              <span
                style={{
                  color: 'var(--accent-color)',
                  fontWeight: 800,
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  fontSize: '0.9rem',
                  display: 'block',
                  marginBottom: '10px'
                }}
              >
                What We Stand For
              </span>
              <h2 style={{ color: 'var(--text-main)', fontSize: '3rem', fontWeight: 900, marginBottom: '20px' }}>
                Our <span className="premium-glow-text" style={{ fontSize: '1.2em' }}>Values</span>
              </h2>
              <div className="premium-glow-line" style={{ width: '120px', margin: '0 auto' }} />
            </div>
          </ScrollReveal>

          <Row className="g-4 text-center">
            {[
              { img: '/icon_live_grill.png', title: 'Live Grill', desc: 'Every table gets a live elite charcoal grill. Cooking is part of the interactive experience, ensuring food is served searing hot.' },
              { img: '/icon_unlimited_buffet.png', title: 'Unlimited Indulgence', desc: 'Experience no limits. Eat as much as you want, explore every culinary masterpiece, and leave completely satisfied.' },
              { img: '/icon_global_flavors.png', title: 'Global Flavors', desc: 'A meticulously curated buffet spanning authentic local, Asian, Mediterranean, and international 5-star cuisines.' },
              { img: '/icon_guest_satisfaction_star.png', title: 'Guest Satisfaction', desc: 'We believe true hospitality lies in the heartbeat of the home; every guest is treated like family with a commitment to unmatched service and genuine care.' },
            ].map((val, i) => (
              <Col sm={6} lg={3} key={i}>
                <ScrollReveal direction="up" delay={0.15 + i * 0.1}>
                  <motion.div
                    whileHover={{ y: -10, borderColor: 'var(--accent-color)' }}
                    style={{
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-glow)',
                      borderRadius: '12px',
                      padding: '44px 25px 36px',
                      height: '100%',
                      transition: 'border-color 0.3s ease',
                      boxShadow: 'var(--card-shadow)',
                      cursor: 'default'
                    }}
                  >
                    {/* 3D Cartoon Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.5 }}
                      style={{ marginBottom: '24px' }}
                    >
                      <img
                        src={val.img}
                        alt={val.title}
                        style={{
                          width: '100px',
                          height: '100px',
                          objectFit: 'contain',
                          filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.5))',
                        }}
                      />
                    </motion.div>
                    <h5
                      style={{ color: 'var(--text-main)', fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 800, marginBottom: '16px' }}
                    >
                      {val.title}
                    </h5>
                    <p style={{ color: 'var(--text-sub)', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
                      {val.desc}
                    </p>
                  </motion.div>
                </ScrollReveal>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default AboutPage;
