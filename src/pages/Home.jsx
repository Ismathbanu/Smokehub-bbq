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
    { icon: <FaFire />, label: 'Live Charcoal Grill', color: 'var(--accent-color)' },
    { icon: <FaUtensils />, label: 'Unlimited Buffet', color: 'var(--accent-color)' },
    { icon: <FaLeaf />, label: 'Veg & Non-Veg', color: 'var(--accent-color)' },
    { icon: <FaGlassCheers />, label: 'Family & Corporate', color: 'var(--accent-color)' },
    { icon: <FaAward />, label: '50,000+ Happy Guests', color: 'var(--accent-color)' },
    { icon: <FaStar />, label: '4.9 ★ Rated', color: 'var(--accent-color)' },
  ];

  return (
    <>
      {/* 1. Hero Banner */}
      <Hero />

      {/* 2. Quick Intro — LUXURY REDESIGN */}
      <section
        style={{
          padding: '0',
          background: 'var(--bg-secondary)',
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
            background: 'radial-gradient(ellipse, var(--border-glow) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '20%', right: '-15%',
            width: '55%', height: '100%',
            background: 'radial-gradient(ellipse, var(--border-glow) 0%, transparent 70%)',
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
                    background: 'var(--hero-overlay)',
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
                    background: 'var(--bg-secondary)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid var(--border-glow)',
                    borderRadius: '8px',
                    padding: '16px 20px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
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
                      <div style={{ color: 'var(--text-main)', fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 800, letterSpacing: '1px' }}>LIVE GRILL</div>
                      <div style={{ color: 'var(--text-sub)', fontSize: '0.72rem', letterSpacing: '1px' }}>At your table, every time</div>
                    </div>
                  </div>
                </motion.div>

                {/* Sizzle badge — top right */}
                <motion.div
                  animate={{ rotate: [0, 3, -3, 0], y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute', top: '32px', right: '40px',
                    background: 'linear-gradient(135deg, var(--accent-color), var(--accent-deep))',
                    borderRadius: '50%',
                    width: '90px', height: '90px',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 0 25px var(--border-glow)',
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
                    border: '3px solid var(--bg-secondary)',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.1)',
                    zIndex: 3,
                  }}
                >
                  <img src="/hd_kebab_plate.png" alt="HD Kebab Plate" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'var(--bg-overlay)' }} />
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
                    color: 'var(--text-main)',
                    marginBottom: '8px',
                    letterSpacing: '-0.5px',
                  }}
                >
                  WHERE GREAT FOOD
                </motion.h2>
                <motion.div variants={fadeUp} style={{ marginBottom: '32px' }}>
                  <span
                    className="premium-glow-text"
                    style={{
                      fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
                      display: 'block',
                      lineHeight: 1.15,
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
                    className="premium-glow-line"
                    style={{ margin: '0' }}
                  />
                </motion.div>

                {/* Description */}
                <motion.p
                  variants={fadeUp}
                  style={{ color: 'var(--text-sub)', fontSize: '1.05rem', lineHeight: 1.9, marginBottom: '16px' }}
                >
                  At Smoke Hub, we bring people together over fire, flavor, and unforgettable
                  dining experiences. With branches in T Nagar, Chromepet, and Madurai, we serve
                  a carefully curated buffet featuring live grills, global flavors, and indulgent desserts.
                </motion.p>
                <motion.p
                  variants={fadeUp}
                  style={{ color: 'var(--text-sub)', fontSize: '1rem', lineHeight: 1.85, marginBottom: '40px' }}
                >
                  Whether it's a family gathering, a corporate celebration, or just a craving
                  you can't ignore — Smoke Hub is where great food meets great moments.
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
                      whileHover={{ scale: 1.04, borderColor: 'var(--accent-color)', background: 'var(--bg-overlay)' }}
                      style={{
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-glow)',
                        borderRadius: '6px',
                        padding: '14px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'default',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <span style={{ color: f.color, fontSize: '0.95rem', flexShrink: 0 }}>{f.icon}</span>
                      <span style={{ color: 'var(--text-main)', fontFamily: 'var(--font-heading)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase', lineHeight: 1.3 }}>
                        {f.label}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA */}
                <motion.div variants={fadeUp} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <Link
                    to="/about"
                    className="btn-fire"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '12px',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-heading)', fontWeight: 800,
                      fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase',
                      padding: '16px 40px', borderRadius: '2px',
                    }}
                  >
                    About Us <FaArrowRight size={14} />
                  </Link>
                  <Link
                    to="/reservations"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '12px',
                      background: 'transparent',
                      color: 'var(--text-sub)', textDecoration: 'none',
                      fontFamily: 'var(--font-heading)', fontWeight: 700,
                      fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase',
                      padding: '15px 40px', borderRadius: '2px',
                      border: '1.5px solid var(--border-glow)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-color)'; e.currentTarget.style.color = 'var(--text-main)'; e.currentTarget.style.background = 'rgba(var(--accent-color-rgb), 0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-glow)'; e.currentTarget.style.color = 'var(--text-sub)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    Book Your Table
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
      <section style={{ backgroundColor: 'var(--bg-primary)', padding: '100px 0', position: 'relative' }}>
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
                  color: 'var(--accent-color)',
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
                  color: 'var(--text-main)',
                  lineHeight: 1.1,
                  marginBottom: '20px',
                  letterSpacing: '-1px'
                }}
              >
                Our Signature <span className="premium-glow-text" style={{ fontSize: '1.2em' }}>Dishes</span>
              </h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '120px' }}
                viewport={{ once: true }}
                className="premium-glow-line"
                style={{ margin: '0 auto 24px' }}
              />
              <p style={{ color: 'var(--text-sub)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto', fontWeight: 500 }}>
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
                      boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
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
                        background: 'var(--hero-overlay)',
                        zIndex: 1,
                      }}
                    />

                    {/* Deep accent flash on hover */}
                    <motion.div
                      variants={{
                        rest: { opacity: 0 },
                        hover: { opacity: 1 }
                      }}
                      transition={{ duration: 0.4 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, var(--border-glow) 0%, transparent 60%)',
                        zIndex: 1,
                      }}
                    />

                    {/* Content */}
                    <div
                      className="signature-card-content"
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
                          <span style={{ color: 'var(--accent-color)', fontFamily: 'var(--font-cursive)', fontSize: '2rem', lineHeight: 1 }}>{dish.id}</span>
                          <h4 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 800, margin: 0, letterSpacing: '0.5px' }}>
                            {dish.title}
                          </h4>
                        </div>
                        <motion.p
                          variants={{
                            rest: { opacity: 0.7 },
                            hover: { opacity: 1 }
                          }}
                          style={{ color: 'var(--text-sub)', fontSize: '1.05rem', lineHeight: 1.6, margin: 0, fontWeight: 500 }}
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
                        background: 'var(--accent-color)',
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
                className="btn-fire"
                style={{
                  display: 'inline-block',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  padding: '18px 48px',
                  borderRadius: '2px',
                  transition: 'all 0.3s ease',
                }}
              >
                View Full Menu <FaArrowRight style={{ marginLeft: '10px' }} />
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
          backgroundImage: `var(--hero-overlay), url('/hd_sizzling_grill.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed', /* CSS Parallax effect */
          padding: '140px 0',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 100px var(--bg-primary)' /* Dark edge vignette */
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
            background: 'radial-gradient(circle, var(--border-glow), transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        <Container className="parallax-cta-content position-relative">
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
                    color: 'var(--accent-color)',
                    display: 'block',
                    marginBottom: '16px',
                    textShadow: '0 2px 10px rgba(0,0,0,1)'
                  }}
                >
                  The Invitation
                </span>
                <h2
                  style={{
                    color: 'var(--text-main)',
                    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                    fontWeight: 900,
                    lineHeight: 1.1,
                    textShadow: 'none'
                  }}
                >
                  READY TO RUIN{' '}
                  <span
                    className="premium-glow-text"
                    style={{
                      fontSize: '1.25em',
                      display: 'block',
                    }}
                  >
                    Your Diet?
                  </span>
                </h2>
                <p
                  style={{
                    color: 'var(--text-sub)',
                    fontSize: '1.2rem',
                    lineHeight: 1.8,
                    fontWeight: 500,
                    margin: '30px auto 48px',
                    maxWidth: '560px',
                    textShadow: '0 2px 10px rgba(0,0,0,1)'
                  }}
                >
                  Don't resist the temptation. Reserve your table now and step into a world of
                  sizzling luxury at Smoke Hub. Every visit is a feast worth remembering.
                </p>
                {/* Buttons removed as per request */}
              </Col>
            </Row>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
};

export default Home;
