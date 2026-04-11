import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGift, FaUsers, FaGlassCheers, FaMoon, FaBirthdayCake, FaBriefcase, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const offersData = [
  {
    icon: <FaUsers size={32} />,
    tag: 'Groups',
    title: 'Group Celebration Deal',
    desc: 'Planning a gathering? Groups of 10 or more get exclusive discounts on unlimited buffet packages plus a complimentary welcome drink.',
    highlight: 'Up to 15% Off',
    color: '#ff3333',
  },
  {
    icon: <FaBirthdayCake size={32} />,
    tag: 'Birthday',
    title: 'Birthday Bonanza',
    desc: "Birthday person eats FREE! Bring your crew, celebrate in style, and get a complimentary dessert platter.",
    highlight: 'Birthday Person Free',
    color: '#ffaa00',
    featured: true,
  },
  {
    icon: <FaBriefcase size={32} />,
    tag: 'Corporate',
    title: 'Corporate Package',
    desc: 'Premium customized buffet packages for teams with priority seating, dedicated service, and flexible pricing.',
    highlight: 'Exclusive Pricing',
    color: '#ff3333',
  },
  {
    icon: <FaGlassCheers size={32} />,
    tag: 'Festive',
    title: 'Festive Feast Buffet',
    desc: 'Celebrate festivals with a specially curated buffet featuring seasonal specialties, live counters, and themed decor.',
    highlight: 'Limited Period',
    color: '#ff5500',
  },
  {
    icon: <FaMoon size={32} />,
    tag: 'Early Bird',
    title: 'Early Bird Special',
    desc: 'Arrive early and save big. Dine between 12 PM – 1 PM and enjoy a flat discount on the buffet. Less crowd, more food!',
    highlight: 'Flat 10% Off',
    color: '#ffaa00',
  },
  {
    icon: <FaGift size={32} />,
    tag: 'Weekend',
    title: 'Weekend Combos',
    desc: 'Every Saturday & Sunday, enjoy exclusive weekend combos with extra live grill items and premium dessert spreads.',
    highlight: 'Weekends Only',
    color: '#ff3333',
  },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateX: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0,
    transition: { type: 'spring', damping: 20, stiffness: 100 }
  }
};

const textReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Offers = () => {
  return (
    <section id="offers" style={{ backgroundColor: '#090909', padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      
      {/* Super bright background ambient glowing orb */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          right: '-10%',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,50,50,0.15) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />
      
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,150,0,0.1) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <Container className="position-relative z-1">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={textReveal}
          className="text-center mb-5"
        >
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.95rem',
              fontWeight: 800,
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: '#ff3333',
              display: 'block',
              marginBottom: '12px'
            }}
          >
            Exclusive Benefits
          </span>
          <h2
            style={{
              fontSize: 'clamp(2.6rem, 5vw, 4.5rem)',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1.1,
              marginBottom: '20px',
              letterSpacing: '-1px',
              textShadow: '0 4px 20px rgba(255,0,0,0.4)'
            }}
          >
            Premium <span style={{ fontFamily: 'var(--font-cursive)', color: '#ff2222', textTransform: 'none', fontWeight: 500, fontSize: '1.2em' }}>Offers</span>
          </h2>
          <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, transparent, #ff3333, transparent)', margin: '0 auto 24px', borderRadius: '4px' }} />
          <p style={{ color: '#e0e0e0', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
            Indulge more and save more. From grand birthday bashes to executive corporate luncheons, take advantage of our bright, bold, and luxurious specials.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          <Row className="g-4">
            {offersData.map((offer, idx) => {
              return (
                <Col lg={4} md={6} key={idx}>
                  <motion.div
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{
                      height: '100%',
                      background: 'linear-gradient(145deg, rgba(30,30,30,0.8) 0%, rgba(15,15,15,0.9) 100%)',
                      border: `1px solid rgba(255,255,255,0.1)`,
                      borderTop: `2px solid ${offer.color}`,
                      borderRadius: '16px',
                      padding: '35px',
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                    className="offer-luxury-card"
                  >
                    {/* Inner glowing flare */}
                    <div
                      style={{
                        position: 'absolute',
                        top: -50,
                        right: -50,
                        width: '150px',
                        height: '150px',
                        background: `radial-gradient(circle, ${offer.color}40 0%, transparent 70%)`,
                        filter: 'blur(20px)',
                        pointerEvents: 'none'
                      }}
                    />

                    {offer.featured && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '20px',
                          right: '-32px',
                          background: 'linear-gradient(135deg, #ffaa00, #ff3333)',
                          color: '#fff',
                          fontSize: '0.7rem',
                          fontWeight: 900,
                          letterSpacing: '2px',
                          textTransform: 'uppercase',
                          padding: '6px 45px',
                          transform: 'rotate(45deg)',
                          boxShadow: '0 4px 15px rgba(255,50,50,0.5)'
                        }}
                      >
                        Popular
                      </div>
                    )}

                    <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div className="d-flex align-items-center gap-4 mb-4">
                        <div
                          style={{
                            width: '75px',
                            height: '75px',
                            borderRadius: '16px',
                            background: `linear-gradient(135deg, ${offer.color} , #880000)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            flexShrink: 0,
                            boxShadow: `0 8px 20px ${offer.color}40`,
                            border: '1px solid rgba(255,255,255,0.2)'
                          }}
                        >
                          {offer.icon}
                        </div>
                        <div>
                          <span
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 800,
                              letterSpacing: '3px',
                              textTransform: 'uppercase',
                              color: offer.color,
                              display: 'block',
                              marginBottom: '6px'
                            }}
                          >
                            {offer.tag}
                          </span>
                          <h4
                            style={{
                              fontFamily: 'var(--font-heading)',
                              fontSize: '1.4rem',
                              fontWeight: 900,
                              color: '#ffffff',
                              margin: 0,
                              letterSpacing: '0.5px'
                            }}
                          >
                            {offer.title}
                          </h4>
                        </div>
                      </div>

                      <p style={{ color: '#d0d0d0', fontSize: '1.05rem', lineHeight: 1.7, flex: 1, fontWeight: 400 }}>
                        {offer.desc}
                      </p>

                      <div
                        style={{
                          marginTop: '24px',
                          paddingTop: '24px',
                          borderTop: '1px solid rgba(255,255,255,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <span
                          style={{
                            color: '#ffffff',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: 900,
                            fontSize: '1.15rem',
                            textShadow: `0 0 10px ${offer.color}60`
                          }}
                        >
                          {offer.highlight}
                        </span>
                        <Link
                          to="/reservations"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: offer.color,
                            fontSize: '0.9rem',
                            fontWeight: 800,
                            textDecoration: 'none',
                            letterSpacing: '1px',
                            textTransform: 'uppercase'
                          }}
                          onMouseEnter={(e) => e.target.style.color = '#ffffff'}
                          onMouseLeave={(e) => e.target.style.color = offer.color}
                        >
                          Claim Now <FaArrowRight />
                        </Link>
                      </div>
                    </div>

                    {/* Shine sweep effect structural layer */}
                    <div 
                      className="shine-sweep"
                      style={{
                         position: 'absolute',
                         top: 0, left: '-150%',
                         width: '50%',
                         height: '100%',
                         background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent)',
                         transform: 'skewX(-25deg)',
                         zIndex: 2,
                         pointerEvents: 'none',
                         transition: 'left 0.7s ease-in-out'
                      }}
                    />

                  </motion.div>
                </Col>
              );
            })}
          </Row>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={textReveal}
          className="text-center mt-5"
        >
          <Link
            to="/offers"
            style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #ff2222, #cc0000)',
              color: '#ffffff',
              textDecoration: 'none',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '0.9rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              padding: '16px 40px',
              borderRadius: '8px',
              border: 'none',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 25px rgba(255,30,30,0.4)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(255,30,30,0.6)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(255,30,30,0.4)'; }}
          >
            View All Offers
          </Link>
        </motion.div>
      </Container>
      
      {/* Dynamic inline styles for the sweep hover class */}
      <style>{`
        .offer-luxury-card:hover .shine-sweep {
           left: 150% !important;
        }
      `}</style>
    </section>
  );
};

export default Offers;
