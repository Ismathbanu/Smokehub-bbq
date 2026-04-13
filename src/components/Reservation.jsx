import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaCalendarCheck, FaFire } from 'react-icons/fa';

const Reservation = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="reservation" className="py-0">
      <Row className="m-0">
        {/* Left image panel */}
        <Col lg={6} className="p-0 d-none d-lg-flex" style={{ minHeight: '700px' }}>
          <div
            style={{
              backgroundImage: `url('/about_img_1775666006759.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              width: '100%',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgba(5,5,5,0), rgba(5,5,5,0.6))',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '60px',
                left: '40px',
                right: '40px',
              }}
            >
              <div
                style={{
                  borderLeft: '3px solid var(--fire-orange)',
                  paddingLeft: '20px',
                }}
              >
                <h3
                  className="text-white"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', marginBottom: '8px' }}
                >
                  Reserve Your Table
                </h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                  Reserve your seat now and experience the grill like never before. 
                  We'll confirm your booking within 30 minutes.
                </p>
              </div>
            </div>
          </div>
        </Col>

        {/* Right form panel */}
        <Col lg={6} className="p-5 d-flex align-items-center" style={{ backgroundColor: 'var(--dark-bg)' }}>
          <div className="w-100 mx-auto" style={{ maxWidth: '500px' }}>
            <div className="d-flex align-items-center gap-2 mb-2">
              <FaFire style={{ color: 'var(--fire-orange)' }} />
              <span className="section-eyebrow mb-0">Reserve Your Spot</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'white',
                fontSize: '2rem',
                marginBottom: '8px',
              }}
            >
              Book Your{' '}
              <span style={{ color: 'var(--fire-orange)' }}>Experience</span>
            </h2>
            <p style={{ color: 'var(--text-gray)', marginBottom: '36px', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Reserve your table now for an unforgettable BBQ dining experience at Smoke Hub.
            </p>

            {submitted ? (
              <div
                className="text-center py-5"
                style={{
                  background: 'rgba(255,107,0,0.08)',
                  border: '1px solid rgba(255,107,0,0.3)',
                  borderRadius: '8px',
                }}
              >
                <FaCalendarCheck size={48} style={{ color: 'var(--fire-orange)', marginBottom: '16px' }} />
                <h4 className="text-white">Booking Received!</h4>
                <p style={{ color: 'var(--text-gray)' }}>
                  We'll confirm your table within 30 minutes via WhatsApp & SMS.
                </p>
              </div>
            ) : (
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        Full Name *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your full name"
                        className="form-control-dark"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        Phone Number *
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        className="form-control-dark"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        No. of Guests *
                      </Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="2"
                        min="1"
                        max="200"
                        className="form-control-dark"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        Select Branch *
                      </Form.Label>
                      <Form.Select className="form-control-dark" required>
                        <option value="">-- Choose Branch --</option>
                        <option value="tnagar">T Nagar, Chennai</option>
                        <option value="chromepet">Chromepet, Chennai</option>
                        <option value="madurai">Madurai</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        Date *
                      </Form.Label>
                      <Form.Control
                        type="date"
                        className="form-control-dark"
                        required
                        style={{ colorScheme: 'dark' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        Time *
                      </Form.Label>
                      <Form.Control
                        type="time"
                        className="form-control-dark"
                        required
                        style={{ colorScheme: 'dark' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label style={{ color: 'var(--text-dim)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        Special Requests
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Birthday celebration, veg only table, high chair needed..."
                        className="form-control-dark"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={12} className="mt-2">
                    <Button type="submit" className="btn-fire w-100 py-3" style={{ fontSize: '1rem' }}>
                      <FaCalendarCheck className="me-2" />
                      Confirm Reservation
                    </Button>
                  </Col>
                  <Col md={12}>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.78rem', textAlign: 'center', margin: 0 }}>
                      🔒 We confirm via WhatsApp & SMS within 30 minutes
                    </p>
                  </Col>
                </Row>
              </Form>
            )}
          </div>
        </Col>
      </Row>
    </section>
  );
};

export default Reservation;
