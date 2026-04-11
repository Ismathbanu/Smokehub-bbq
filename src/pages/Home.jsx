import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaFireAlt, FaUtensils, FaStar, FaArrowRight, FaFire, FaLeaf, FaGlassCheers, FaAward } from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Hero from '../components/Hero';
import Offers from '../components/Offers';
import Locations from '../components/Locations';
import Reviews from '../components/Reviews';
import Gallery from '../components/Gallery';
import ScrollReveal from '../components/ScrollReveal';

/* Stagger container + item variants */
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const Home = () => {
  const features = [
    { icon: <FaFire />,         label: 'Live Charcoal Grill',  color: '#cc0000' },
    { icon: <FaUtensils />,    label: 'Unlimited Buffet',      color: '#aa0000' },
    { icon: <FaLeaf />,        label: 'Veg & Non-Veg',         color: '#cc0000' },
    { icon: <FaGlassCheers />, label: 'Family & Corporate',    color: '#aa0000' },
    { icon: <FaAward />,       label: '50,000+ Happy Guests',  color: '#cc0000' },
    { icon: <FaStar />,        label: '4.9 ★ Rated',           color: '#aa0000' },
  ];

  return (
    <>
      {/* 1. Hero Banner */}
      <Hero />

      {/* 2. Quick Intro — LUXURY REDESIGN */}
      <section
        style={{
          padding: '0',
          background: '#060606',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient red glow background */}
        <div
          style={{
            position: 'absolute',
            top: '-20%', left: '-10%',
            width: '60%', height: '140%',
            background: 'radial-gradient(ellipse, rgba(150,0,0,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '20%', right: '-15%',
            width: '55%', height: '100%',
            background: 'radial-gradient(ellipse, rgba(120,0,0,0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <Container fluid className="px-0">
          <Row className="g-0" style={{ minHeight: '100vh' }}>

            {/* ── LEFT: Stacked Image Panel ── */}
            <Col lg={5} className="position-relative d-none d-lg-block">
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
                variants={fadeLeft}
                style={{ height: '100%', minHeight: '700px', position: 'relative' }}
              >
                {/* Main large image */}
                <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                  <motion.img
                    src="/hd_sizzling_grill.png"
                    alt="Live HD Sizzling Grill"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                    animate={{ scale: [1.04, 1.0, 1.04] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  {/* Dark scrim */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to right, rgba(6,6,6,0) 40%, rgba(6,6,6,0.92) 100%), linear-gradient(to top, rgba(6,6,6,0.7) 0%, transparent 40%)',
                  }} />
                </div>

                {/* Floating food card — bottom left */}
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                  style={{
                    position: 'absolute', bottom: '40px', left: '24px',
                    background: 'rgba(10,10,10,0.88)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(200,0,0,0.4)',
                    borderRadius: '8px',
                    padding: '16px 20px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.7), 0 0 20px rgba(180,0,0,0.2)',
                    zIndex: 2,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <motion.span
                      animate={{ scale: [1, 1.25, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      style={{ fontSize: '1.6rem' }}
                    >🔥</motion.span>
                    <div>
                      <div style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 800, letterSpacing: '1px' }}>LIVE GRILL</div>
                      <div style={{ color: 'rgba(200,200,200,0.7)', fontSize: '0.72rem', letterSpacing: '1px' }}>At your table, every time</div>
                    </div>
                  </div>
                </motion.div>

                {/* Sizzle badge — top right */}
                <motion.div
                  animate={{ rotate: [0, 3, -3, 0], y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute', top: '32px', right: '40px',
                    background: 'linear-gradient(135deg, #cc0000, #660000)',
                    borderRadius: '50%',
                    width: '90px', height: '90px',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 0 25px rgba(200,0,0,0.5)',
                    zIndex: 2,
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>🍗</span>
                  <span style={{ color: '#fff', fontSize: '0.55rem', fontFamily: 'var(--font-heading)', fontWeight: 800, letterSpacing: '1.5px', textAlign: 'center', lineHeight: 1.3 }}>GRILLED<br />FRESH</span>
                </motion.div>

                {/* Second image — overlapping */}
                <motion.div
                  initial={{ opacity: 0, x: 40, y: 40 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.9 }}
                  style={{
                    position: 'absolute', bottom: '80px', right: '-30px',
                    width: '200px', height: '200px',
                    overflow: 'hidden',
                    borderRadius: '8px',
                    border: '3px solid #111',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.8)',
                    zIndex: 3,
                  }}
                >
                  <img src="/hd_kebab_plate.png" alt="HD Kebab Plate" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.15)' }} />
                </motion.div>
              </motion.div>
            </Col>

            {/* ── RIGHT: Text Content Panel ── */}
            <Col lg={7} className="d-flex align-items-center" style={{ padding: '100px 60px 100px 80px' }}>
              <motion.div
                variants={staggerContainer}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
                style={{ width: '100%' }}
              >
                {/* Eyebrow */}
                <motion.span variants={fadeUp} className="section-eyebrow">Who We Are</motion.span>

                {/* Headline */}
                <motion.h2
                  variants={fadeUp}
                  style={{
                    fontSize: 'clamp(2.2rem, 3.8vw, 3.6rem)',
                    fontWeight: 900, lineHeight: 1.1,
                    color: '#ffffff',
                    marginBottom: '8px',
                    letterSpacing: '-0.5px',
                  }}
                >
                  WHERE GREAT FOOD
                </motion.h2>
                <motion.div variants={fadeUp} style={{ marginBottom: '32px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-cursive)',
                      fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
                      color: '#cc0000',
                      textShadow: '0 0 30px rgba(200,0,0,0.5)',
                      display: 'block',
                      lineHeight: 1.15,
                      textTransform: 'none',
                    }}
                  >
                    Meets Great Moments.
                  </span>
                </motion.div>

                {/* Red animated divider */}
                <motion.div
                  variants={fadeUp}
                  style={{ marginBottom: '32px' }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '80px' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                    style={{ height: '3px', background: 'linear-gradient(90deg, #cc0000, transparent)', borderRadius: '2px' }}
                  />
                </motion.div>

                {/* Description */}
                <motion.p
                  variants={fadeUp}
                  style={{ color: 'rgba(195,195,195,0.9)', fontSize: '1.05rem', lineHeight: 1.9, marginBottom: '16px' }}
                >
                  At Smoke BBQ, we bring people together over fire, flavor, and unforgettable
                  dining experiences. With branches in T Nagar, Chromepet, and Madurai, we serve
                  a carefully curated buffet featuring live grills, global flavors, and indulgent desserts.
                </motion.p>
                <motion.p
                  variants={fadeUp}
                  style={{ color: 'rgba(180,180,180,0.8)', fontSize: '1rem', lineHeight: 1.85, marginBottom: '40px' }}
                >
                  Whether it's a family gathering, a corporate celebration, or just a craving
                  you can't ignore — Smoke BBQ is where great food meets great moments.
                </motion.p>

                {/* Feature pills grid */}
                <motion.div
                  variants={fadeUp}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '12px',
                    marginBottom: '44px',
                  }}
                >
                  {features.map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease: 'easeOut' }}
                      whileHover={{ scale: 1.04, borderColor: '#cc0000', background: 'rgba(180,0,0,0.1)' }}
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(200,0,0,0.2)',
                        borderRadius: '6px',
                        padding: '14px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'default',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <span style={{ color: f.color, fontSize: '0.95rem', flexShrink: 0 }}>{f.icon}</span>
                      <span style={{ color: '#e0e0e0', fontFamily: 'var(--font-heading)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase', lineHeight: 1.3 }}>
                        {f.label}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA */}
                <motion.div variants={fadeUp} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <Link
                    to="/about"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '10px',
                      background: 'linear-gradient(135deg, #cc0000, #880000)',
                      color: '#fff', textDecoration: 'none',
                      fontFamily: 'var(--font-heading)', fontWeight: 800,
                      fontSize: '0.82rem', letterSpacing: '2px', textTransform: 'uppercase',
                      padding: '16px 36px', borderRadius: '2px',
                      boxShadow: '0 4px 20px rgba(180,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(180,0,0,0.55)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(180,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)'; }}
                  >
                    Our Story <FaArrowRight size={12} />
                  </Link>
                  <Link
                    to="/reservations"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '10px',
                      background: 'transparent',
                      color: '#ccc', textDecoration: 'none',
                      fontFamily: 'var(--font-heading)', fontWeight: 700,
                      fontSize: '0.82rem', letterSpacing: '2px', textTransform: 'uppercase',
                      padding: '15px 36px', borderRadius: '2px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#cc0000'; e.currentTarget.style.color = '#ff4444'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#ccc'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    Book a Table
                  </Link>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3. Branch Highlights */}
      <Locations minimal />

      {/* 4. Signature Dishes - Luxury 5-Star Presentation */}
      <section style={{ backgroundColor: '#060606', padding: '100px 0', position: 'relative' }}>
        <Container>
          <ScrollReveal direction="up" delay={0.1}>
            <div className="text-center mb-5">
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
                Culinary Masterpieces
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
                Our Signature <span style={{ fontFamily: 'var(--font-cursive)', color: '#ff2222', textTransform: 'none', fontWeight: 500, fontSize: '1.2em' }}>Dishes</span>
              </h2>
              <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, transparent, #ff3333, transparent)', margin: '0 auto 24px', borderRadius: '4px' }} />
              <p style={{ color: 'rgba(220,220,220,0.85)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto', fontWeight: 500 }}>
                Experience 5-star quality straight from the grill. Our menu is carefully crafted by expert chefs to deliver unforgettable flavors, ranging from fiery live marinades to delicate sweet glazes.
              </p>
            </div>
          </ScrollReveal>

          <Row className="g-4">
            {[
              {
                id: '01',
                title: 'Peri Peri BBQ Chicken',
                desc: 'Tender chicken marinated in fiery Peri Peri spices, slow-grilled to perfection over live charcoal.',
                image: '/sig_peri_peri_chicken.png',
              },
              {
                id: '02',
                title: 'Coastal BBQ Fish Tikka',
                desc: 'Fresh catch of the day, marinated in coastal herbs and smoked gently for a rich, authentic flavor.',
                image: '/sig_coastal_fish.png',
              },
              {
                id: '03',
                title: 'Mutton Sheek Kebab',
                desc: 'Premium minced mutton infused with aromatic spices, skewered and roasted for a melt-in-the-mouth experience.',
                image: '/sig_mutton_kebab.png',
              },
              {
                id: '04',
                title: 'Honey Chilli Cinnamon Pineapple',
                desc: 'A spectacular fusion of sweet honey, sharp chili, and warm cinnamon grilled over open flames.',
                image: '/sig_cinnamon_pineapple.png',
              },
            ].map((dish, idx) => (
              <Col md={6} key={idx}>
                <ScrollReveal direction="up" delay={0.15 + idx * 0.1}>
                  <motion.div
                    whileHover="hover"
                    initial="rest"
                    style={{
                      position: 'relative',
                      height: '360px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      boxShadow: '0 15px 40px rgba(0,0,0,0.8)',
                    }}
                  >
                    {/* Background Image */}
                    <motion.div
                      variants={{
                        rest: { scale: 1 },
                        hover: { scale: 1.06 }
                      }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: `url(${dish.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        zIndex: 0,
                      }}
                    />

                    {/* Elite Dark Gradient Scrim */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to bottom, rgba(5,5,5,0.1) 0%, rgba(5,5,5,0.6) 50%, rgba(10,0,0,0.95) 100%)',
                        zIndex: 1,
                      }}
                    />

                    {/* Deep red flash on hover */}
                    <motion.div
                      variants={{
                        rest: { opacity: 0 },
                        hover: { opacity: 1 }
                      }}
                      transition={{ duration: 0.4 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(200,0,0,0.4) 0%, transparent 60%)',
                        zIndex: 1,
                      }}
                    />

                    {/* Content */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        padding: '30px 40px',
                        zIndex: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                      }}
                    >
                      <motion.div
                        variants={{
                          rest: { y: 20 },
                          hover: { y: 0 }
                        }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
                          <span style={{ color: '#ff3333', fontFamily: 'var(--font-cursive)', fontSize: '2rem', lineHeight: 1 }}>{dish.id}</span>
                          <h4 style={{ color: '#ffffff', fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 800, margin: 0, letterSpacing: '0.5px' }}>
                            {dish.title}
                          </h4>
                        </div>
                        <motion.p
                          variants={{
                            rest: { opacity: 0.7 },
                            hover: { opacity: 1 }
                          }}
                          style={{ color: '#e0e0e0', fontSize: '1.05rem', lineHeight: 1.6, margin: 0, fontWeight: 500 }}
                        >
                          {dish.desc}
                        </motion.p>
                      </motion.div>
                    </div>

                    {/* Hover gold thin line */}
                    <motion.div
                      variants={{
                        rest: { scaleX: 0, opacity: 0 },
                        hover: { scaleX: 1, opacity: 1 }
                      }}
                      transition={{ duration: 0.4 }}
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '3px',
                        background: 'linear-gradient(90deg, #ff2222, #cc0000)',
                        zIndex: 3,
                      }}
                    />
                  </motion.div>
                </ScrollReveal>
              </Col>
            ))}
          </Row>

          <div className="text-center mt-5">
            <ScrollReveal direction="up" delay={0.4}>
              <Link
                to="/menu"
                style={{
                  display: 'inline-block',
                  background: 'transparent',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  padding: '16px 40px',
                  borderRadius: '4px',
                  border: '2px solid rgba(255,50,50,0.6)',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(200,0,0,0.2)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,0,0,0.1)'; e.currentTarget.style.borderColor = '#ff3333'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(200,0,0,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,50,50,0.6)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(200,0,0,0.2)'; }}
              >
                View Full Menu
              </Link>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* 5. Offers */}
      <Offers />

      {/* 6. Gallery preview */}
      <Gallery />

      {/* 7. Testimonials */}
      <Reviews />

      {/* 8. Final CTA (Parallax) */}
      <section
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.92) 0%, rgba(40,0,0,0.75) 50%, rgba(0,0,0,0.92) 100%), url('/hd_sizzling_grill.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed', /* CSS Parallax effect */
          padding: '140px 0',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 100px rgba(0,0,0,1)' /* Dark edge vignette */
        }}
      >
        {/* Glow behind text for better visibility */}
        <div
          style={{
            position: 'absolute',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '800px', height: '800px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(150,0,0,0.2), transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        <Container className="position-relative">
          <ScrollReveal direction="up" delay={0.1}>
            <Row className="justify-content-center text-center">
              <Col md={9} lg={7}>
                <span 
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    fontWeight: 800,
                    letterSpacing: '4px',
                    textTransform: 'uppercase',
                    color: '#ff3333',
                    display: 'block',
                    marginBottom: '16px',
                    textShadow: '0 2px 10px rgba(0,0,0,1)'
                  }}
                >
                  The Invitation
                </span>
                <h2
                  style={{ 
                    color: '#ffffff',
                    fontSize: 'clamp(2.5rem, 6vw, 4rem)', 
                    fontWeight: 900, 
                    lineHeight: 1.1,
                    textShadow: '0 5px 25px rgba(0,0,0,0.8)'
                  }}
                >
                  READY TO RUIN{' '}
                  <span
                    style={{
                      fontFamily: 'var(--font-cursive)',
                      color: '#ff3333',
                      textTransform: 'none',
                      fontSize: '1.25em',
                      display: 'block',
                      textShadow: '0 0 30px rgba(255,0,0,0.6), 0 5px 15px rgba(0,0,0,0.9)',
                    }}
                  >
                    Your Diet?
                  </span>
                </h2>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.95)',
                    fontSize: '1.2rem',
                    lineHeight: 1.8,
                    fontWeight: 500,
                    margin: '30px auto 48px',
                    maxWidth: '560px',
                    textShadow: '0 2px 10px rgba(0,0,0,1)'
                  }}
                >
                  Don't resist the temptation. Reserve your table now and step into a world of
                  sizzling luxury at Smoke BBQ. Every visit is a feast worth remembering.
                </p>
                <div className="d-flex flex-wrap gap-4 justify-content-center">
                  <Link 
                    to="/reservations" 
                    style={{
                      background: 'linear-gradient(135deg, #ff2222, #b30000)',
                      color: '#fff',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 800,
                      fontSize: '1rem',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      padding: '16px 45px',
                      borderRadius: '6px',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 8px 30px rgba(200,0,0,0.5)',
                    }}
                  >
                    📅 Book Your Table
                  </Link>
                  <Link 
                    to="/menu" 
                    style={{
                      background: 'rgba(0,0,0,0.6)',
                      color: '#fff',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 800,
                      fontSize: '1rem',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      padding: '16px 45px',
                      borderRadius: '6px',
                      border: '2px solid rgba(255,50,50,0.8)',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(5px)'
                    }}
                  >
                    Explore Menu
                  </Link>
                </div>
              </Col>
            </Row>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
};

export default Home;
