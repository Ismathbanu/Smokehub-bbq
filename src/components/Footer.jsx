import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaFire, FaFacebookF, FaInstagram, FaYoutube,
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp,
  FaClock
} from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#050505',
        paddingTop: '80px',
        paddingBottom: '0',
        borderTop: '1px solid rgba(255, 107, 0, 0.15)',
      }}
    >
      <Container>
        <Row className="mb-5 g-4">
          {/* Brand Column */}
          <Col lg={4} className="mb-4 mb-lg-0">
            <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none mb-4">
              <FaFire size={28} style={{ color: 'var(--fire-orange)' }} />
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.7rem',
                  fontWeight: 900,
                  color: '#fff',
                  letterSpacing: '1px',
                }}
              >
                Smoke <span style={{ color: 'var(--fire-orange)' }}>BBQ</span>
              </span>
            </Link>
            <p
              style={{
                color: 'var(--text-gray)',
                fontSize: '0.9rem',
                lineHeight: '1.8',
                maxWidth: '320px',
                marginBottom: '24px',
              }}
            >
              Unlimited Grills. Unlimited Happiness. Chennai's premier live-grill BBQ buffet
              experience — where fire meets flavor and every meal becomes a memory.
            </p>
            <div className="d-flex gap-2">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaYoutube /></a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
              >
                <FaWhatsapp />
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={4}>
            <h6
              className="text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '2px', fontSize: '0.8rem' }}
            >
              QUICK LINKS
            </h6>
            <ul className="list-unstyled">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/menu', label: 'Menu' },
                { to: '/locations', label: 'Locations' },
                { to: '/offers', label: 'Offers' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/corporate', label: 'Corporate' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to} className="mb-2">
                  <Link to={link.to} className="footer-link" style={{ fontSize: '0.9rem' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>

          {/* Contact Info */}
          <Col lg={3} md={4}>
            <h6
              className="text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '2px', fontSize: '0.8rem' }}
            >
              CONTACT US
            </h6>
            <ul className="list-unstyled">
              <li className="mb-3 d-flex align-items-start gap-3">
                <FaPhoneAlt style={{ color: 'var(--fire-orange)', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <span
                    className="d-block"
                    style={{ color: 'var(--text-dim)', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}
                  >
                    Reservations
                  </span>
                  <a href="tel:+919876543210" style={{ color: 'var(--text-gray)', textDecoration: 'none', fontSize: '0.9rem' }}>
                    +91 98765 43210
                  </a>
                </div>
              </li>
              <li className="mb-3 d-flex align-items-start gap-3">
                <FaWhatsapp style={{ color: '#25D366', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <span
                    className="d-block"
                    style={{ color: 'var(--text-dim)', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}
                  >
                    WhatsApp
                  </span>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" style={{ color: 'var(--text-gray)', textDecoration: 'none', fontSize: '0.9rem' }}>
                    +91 98765 43210
                  </a>
                </div>
              </li>
              <li className="mb-3 d-flex align-items-start gap-3">
                <FaEnvelope style={{ color: 'var(--fire-orange)', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <span
                    className="d-block"
                    style={{ color: 'var(--text-dim)', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}
                  >
                    Email
                  </span>
                  <a href="mailto:info@smokebbq.in" style={{ color: 'var(--text-gray)', textDecoration: 'none', fontSize: '0.9rem' }}>
                    info@smokebbq.in
                  </a>
                </div>
              </li>
              <li className="d-flex align-items-start gap-3">
                <FaClock style={{ color: 'var(--fire-orange)', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <span
                    className="d-block"
                    style={{ color: 'var(--text-dim)', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}
                  >
                    Timings
                  </span>
                  <span style={{ color: 'var(--text-gray)', fontSize: '0.9rem' }}>12:00 PM – 11:30 PM</span>
                </div>
              </li>
            </ul>
          </Col>

          {/* Newsletter */}
          <Col lg={3} md={4}>
            <h6
              className="text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '2px', fontSize: '0.8rem' }}
            >
              STAY IN THE LOOP
            </h6>
            <p style={{ color: 'var(--text-gray)', fontSize: '0.88rem', lineHeight: '1.7', marginBottom: '20px' }}>
              Subscribe for exclusive offers, festive deals, and new branch announcements.
            </p>
            <div className="d-flex">
              <input
                type="email"
                className="form-control form-control-dark"
                placeholder="Your email"
                style={{ borderRadius: '4px 0 0 4px', borderRight: 'none' }}
              />
              <button
                className="btn btn-fire"
                type="button"
                style={{ borderRadius: '0 4px 4px 0', padding: '12px 20px', whiteSpace: 'nowrap' }}
              >
                Join
              </button>
            </div>

            <div className="mt-4">
              <h6
                className="text-white mb-3"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '2px', fontSize: '0.8rem' }}
              >
                BRANCHES
              </h6>
              {['T Nagar, Chennai', 'Chromepet, Chennai', 'Madurai'].map((b) => (
                <div key={b} className="d-flex align-items-center gap-2 mb-2">
                  <FaMapMarkerAlt style={{ color: 'var(--fire-orange)', fontSize: '0.8rem' }} />
                  <span style={{ color: 'var(--text-gray)', fontSize: '0.88rem' }}>{b}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>

        {/* Bottom bar */}
        <div
          className="py-4 d-flex flex-wrap justify-content-between align-items-center gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p style={{ color: 'var(--text-dim)', fontSize: '0.83rem', margin: 0 }}>
            &copy; {year} Smoke BBQ. All Rights Reserved. Made with 🔥 in Chennai.
          </p>
          <div className="d-flex gap-4">
            <Link to="/contact" className="footer-link" style={{ fontSize: '0.83rem' }}>Privacy Policy</Link>
            <Link to="/contact" className="footer-link" style={{ fontSize: '0.83rem' }}>Terms of Use</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
