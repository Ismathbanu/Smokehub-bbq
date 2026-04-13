import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import {
  FaPhoneAlt, FaEnvelope, FaWhatsapp, FaMapMarkerAlt,
  FaInstagram, FaFacebookF, FaCheckCircle, FaPaperPlane
} from 'react-icons/fa';
import ScrollReveal from '../components/ScrollReveal';

const branches = [
  { name: 'T Nagar, Chennai', phone: '+91 98765 43210', suffix: ' (Flagship)' },
  { name: 'Chromepet, Chennai', phone: '+91 98765 43211', suffix: '' },
  { name: 'Madurai', phone: '+91 98765 43212', suffix: '' },
];

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div style={{ backgroundColor: 'var(--dark-bg)' }}>
      {/* Page Hero */}
      <div
        className="page-hero"
        style={{ backgroundImage: `url('/hero_bg_1775665988184.png')` }}
      >
        <div className="page-hero-content px-3">
          <span className="section-eyebrow">Get In Touch</span>
          <h1 className="text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900 }}>
            Contact <span style={{ color: 'var(--fire-orange)' }}>Us</span>
          </h1>
          <p className="mt-3" style={{ color: 'var(--text-gray)', maxWidth: '550px', margin: '12px auto 0' }}>
            Questions, feedback, or just want to say hello? We're all ears — and we respond fast.
          </p>
        </div>
      </div>

      <section>
        <Container>
          <Row className="g-5">
            {/* Contact Info Column */}
            <Col lg={5}>
              <ScrollReveal direction="left" delay={0.1}>
                <span className="section-eyebrow">Reach Us</span>
                <h2 className="text-white mb-4" style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>
                  WE'D LOVE TO <span style={{ color: 'var(--fire-orange)' }}>HEAR FROM YOU</span>
                </h2>
                <div className="flame-divider-left" />

                {/* WhatsApp - Priority */}
                <div
                  className="d-flex align-items-start gap-4 mb-4 mt-4 p-4"
                  style={{
                    background: 'rgba(37, 211, 102, 0.06)',
                    border: '1px solid rgba(37,211,102,0.2)',
                    borderRadius: '8px',
                  }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'rgba(37, 211, 102, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <FaWhatsapp size={24} style={{ color: '#25D366' }} />
                  </div>
                  <div>
                    <h6
                      className="text-white mb-1"
                      style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '1px' }}
                    >
                      WHATSAPP (Fastest Response)
                    </h6>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#25D366', textDecoration: 'none', fontWeight: 600 }}
                    >
                      +91 98765 43210
                    </a>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.82rem', margin: '4px 0 0' }}>
                      Tap to open WhatsApp directly — we reply within minutes!
                    </p>
                  </div>
                </div>

                {/* Branch Phones */}
                <div className="mb-4">
                  <h6
                    className="text-white mb-3"
                    style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '2px' }}
                  >
                    CALL US DIRECTLY
                  </h6>
                  {branches.map((b, i) => (
                    <div key={i} className="d-flex align-items-center gap-3 mb-3">
                      <FaPhoneAlt style={{ color: 'var(--fire-orange)', flexShrink: 0 }} />
                      <div>
                        <span style={{ color: 'var(--text-dim)', fontSize: '0.78rem', display: 'block' }}>
                          {b.name}{b.suffix}
                        </span>
                        <a
                          href={`tel:${b.phone}`}
                          style={{ color: 'var(--text-gray)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}
                        >
                          {b.phone}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Email */}
                <div className="d-flex align-items-start gap-3 mb-4">
                  <FaEnvelope style={{ color: 'var(--fire-orange)', marginTop: '4px', flexShrink: 0 }} />
                  <div>
                    <span style={{ color: 'var(--text-dim)', fontSize: '0.78rem', display: 'block', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      Email
                    </span>
                    <a href="mailto:info@smokehub.in" style={{ color: 'var(--text-gray)', textDecoration: 'none', fontSize: '0.95rem' }}>
                      info@smokehub.in
                    </a>
                    <br />
                    <a href="mailto:corporate@smokehub.in" style={{ color: 'var(--text-gray)', textDecoration: 'none', fontSize: '0.95rem' }}>
                      corporate@smokehub.in
                    </a>
                  </div>
                </div>

                {/* Social */}
                <div>
                  <h6
                    className="text-white mb-3"
                    style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '2px' }}
                  >
                    FOLLOW US
                  </h6>
                  <div className="d-flex gap-2">
                    <a href="#" className="social-icon"><FaInstagram /></a>
                    <a href="#" className="social-icon"><FaFacebookF /></a>
                    <a href="https://wa.me/919876543210" className="social-icon" target="_blank" rel="noreferrer">
                      <FaWhatsapp />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </Col>

            {/* Enquiry Form */}
            <Col lg={7}>
              <ScrollReveal direction="right" delay={0.2}>
                <div
                  className="p-4 p-lg-5"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,107,0,0.15)',
                    borderRadius: '12px',
                  }}
                >
                  <h4
                    className="text-white mb-2"
                    style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}
                  >
                    Quick Enquiry Form
                  </h4>
                  <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '28px' }}>
                    Fill in the form and we'll get back to you within 2 hours.
                  </p>

                  {submitted ? (
                    <div
                      className="text-center py-5"
                      style={{ background: 'rgba(255,107,0,0.05)', border: '1px solid rgba(255,107,0,0.2)', borderRadius: '8px' }}
                    >
                      <FaCheckCircle size={48} style={{ color: 'var(--fire-orange)', marginBottom: '16px' }} />
                      <h5 className="text-white">Message Sent!</h5>
                      <p style={{ color: 'var(--text-gray)' }}>We'll reach out within 2 hours. Check your WhatsApp too!</p>
                    </div>
                  ) : (
                    <Form onSubmit={handleSubmit}>
                      <Row className="g-3">
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.78rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                              Full Name *
                            </Form.Label>
                            <Form.Control type="text" placeholder="Your name" className="form-control-dark" required />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.78rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                              Phone / WhatsApp *
                            </Form.Label>
                            <Form.Control type="tel" placeholder="+91 XXXXX XXXXX" className="form-control-dark" required />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.78rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                              Email
                            </Form.Label>
                            <Form.Control type="email" placeholder="your@email.com" className="form-control-dark" />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.78rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                              Enquiry Type
                            </Form.Label>
                            <Form.Select className="form-control-dark">
                              <option value="">-- Select --</option>
                              <option>Table Reservation</option>
                              <option>Corporate / Group Booking</option>
                              <option>Birthday Package</option>
                              <option>Menu Enquiry</option>
                              <option>Feedback / Complaint</option>
                              <option>Other</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col md={12}>
                          <Form.Group>
                            <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.78rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                              Message *
                            </Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={4}
                              placeholder="Tell us how we can help you..."
                              className="form-control-dark"
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={12}>
                          <Button type="submit" className="btn-fire w-100 py-3" style={{ fontSize: '1rem' }}>
                            <FaPaperPlane className="me-2" /> Send Message
                          </Button>
                        </Col>
                      </Row>
                    </Form>
                  )}
                </div>
              </ScrollReveal>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default ContactPage;
