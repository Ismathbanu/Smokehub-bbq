import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
  FaBirthdayCake, FaUsers, FaBriefcase, FaGlassCheers,
  FaMoon, FaGift, FaCalendarAlt, FaWhatsapp
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const offers = [
  {
    icon: <FaBirthdayCake size={40} />,
    tag: '🎂 Birthday Special',
    title: 'Birthday Bonanza',
    desc: 'The birthday person eats absolutely FREE! Gather your crew, celebrate in our lively dining hall, and let Smoke Hub make your day unforgettable. Complimentary birthday dessert platter and personalized sash included.',
    highlight: 'Birthday Person Eats FREE',
    terms: 'Valid ID required. Min 5 guests. Advance booking mandatory.',
    color: 'var(--fire-orange)',
    featured: true,
  },
  {
    icon: <FaUsers size={40} />,
    tag: '👥 Group Dining',
    title: 'Group Celebration Deal',
    desc: 'The more the merrier — and the cheaper! Groups of 10 or more enjoy special discounted rates on our unlimited buffet. Perfect for family functions, friend hangouts, and community gatherings.',
    highlight: 'Up to 15% Off for 10+',
    terms: 'Min 10 guests. Call ahead to pre-book group tables.',
    color: 'var(--fire-amber)',
  },
  {
    icon: <FaBriefcase size={40} />,
    tag: '💼 Corporate',
    title: 'Corporate Package',
    desc: 'Host your team in style with our dedicated corporate buffet packages. Custom menus, priority seating, dedicated service staff, and flexible pricing to fit any company budget.',
    highlight: 'Custom Pricing',
    terms: 'Min 15 guests. Corporate ID / GST details required for billing.',
    color: 'var(--fire-red)',
  },
  {
    icon: <FaGlassCheers size={40} />,
    tag: '🎊 Festive Feast',
    title: 'Festive Season Buffet',
    desc: 'Celebrate every festival with a specially curated festive buffet. Pongal, Diwali, Eid, Christmas — we theme the spread, the decor, and the experience around the season.',
    highlight: 'Seasonal Special',
    terms: 'Available during festive periods. Check with branch for current offer.',
    color: 'var(--fire-orange)',
  },
  {
    icon: <FaMoon size={40} />,
    tag: '🌅 Early Bird',
    title: 'Early Bird Special',
    desc: 'Beat the crowd and pocket a sweet discount. Dine between 12 PM and 1:30 PM on weekdays to enjoy a flat 10% off on the unlimited buffet. More food, fewer people, better prices.',
    highlight: 'Flat 10% Off',
    terms: 'Valid Mon–Fri, 12 PM–1:30 PM only.',
    color: 'var(--fire-amber)',
  },
  {
    icon: <FaGift size={40} />,
    tag: '🎉 Weekend Specials',
    title: 'Weekend Bonanza',
    desc: 'Weekends at Smoke Hub come with special live music, extended live grill options, premium starter varieties, and exclusive dessert stations not available on weekdays.',
    highlight: 'Saturdays & Sundays Only',
    terms: 'No additional discount applies. Weekend pricing may differ.',
    color: 'var(--fire-red)',
  },
];

const OffersPage = () => {
  return (
    <div style={{ backgroundColor: 'var(--dark-bg)' }}>
      {/* Page Hero */}
      <div
        className="page-hero"
        style={{ backgroundImage: `url('/hero_bg_1775665988184.png')` }}
      >
        <div className="page-hero-content px-3">
          <span className="section-eyebrow">Deals & Savings</span>
          <h1
            className="text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900 }}
          >
            Exclusive <span className="premium-glow-text" style={{ fontSize: '1.2em' }}>Offers</span>
          </h1>
          <p className="mt-3" style={{ color: 'var(--text-gray)', maxWidth: '600px', margin: '12px auto 0' }}>
            Celebrate bigger, better, and tastier with exclusive group offers, birthday deals, corporate packages, and festive feasts at Smoke Hub.
          </p>
        </div>
      </div>

      {/* Offers Grid */}
      <section>
        <Container>
          <Row className="g-4 position-relative z-1">
            {offers.map((offer, idx) => (
              <Col md={6} lg={4} key={idx}>
                <ScrollReveal direction="up" delay={0.1 + idx * 0.08}>
                  <div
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
                      transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                    }}
                    className="offer-luxury-card p-4 p-lg-5"
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03) translateY(-8px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1) translateY(0)'; }}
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
                          flexDirection: 'column',
                          gap: '12px'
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
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', fontStyle: 'italic', margin: 0 }}>
                          * {offer.terms}
                        </p>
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

                  </div>
                </ScrollReveal>
              </Col>
            ))}
          </Row>

          {/* Dynamic inline styles for the sweep hover class */}
          <style>{`
            .offer-luxury-card:hover .shine-sweep {
               left: 150% !important;
            }
          `}</style>

          {/* CTA */}
          <ScrollReveal direction="up" delay={0.3}>
            <div
              className="text-center mt-5 p-5"
              style={{
                background: 'rgba(255,107,0,0.05)',
                border: '1px solid rgba(255,107,0,0.2)',
                borderRadius: '12px',
              }}
            >
              <span className="section-eyebrow">Claim Your Deal</span>
              <h2 className="text-white mb-3" style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>
                Ready to Celebrate?
              </h2>
              <p style={{ color: 'var(--text-gray)', maxWidth: '550px', margin: '0 auto 32px', fontSize: '1rem', lineHeight: 1.7 }}>
                Book your table now and mention which offer you'd like to avail. Our team at Smoke Hub will have everything ready for you.
              </p>
              <div className="d-flex flex-wrap gap-3 justify-content-center">
                <Link to="/reservations" className="btn btn-fire btn-lg">
                  <FaCalendarAlt className="me-2" /> Book Your Table
                </Link>
                <a
                  href="https://wa.me/919876543210?text=Hi%2C%20I'm%20interested%20in%20one%20of%20your%20special%20offers!"
                  target="_blank"
                  rel="noreferrer"
                  style={{ 
                    background: '#25D366',
                    color: '#fff',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    padding: '12px 32px',
                    borderRadius: '6px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 25px rgba(37, 211, 102, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    border: 'none',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(37, 211, 102, 0.5)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 211, 102, 0.3)'; }}
                >
                  <FaWhatsapp size={20} /> WhatsApp Enquiry
                </a>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
};

export default OffersPage;
