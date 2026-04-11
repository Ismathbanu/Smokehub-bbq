import React from 'react';
import Reservation from '../components/Reservation';
import { Container, Row, Col } from 'react-bootstrap';
import { FaCheckCircle } from 'react-icons/fa';

const ReservationsPage = () => {
  return (
    <div style={{ backgroundColor: 'var(--dark-bg)' }}>
      {/* Mini hero */}
      <div
        style={{
          background: `linear-gradient(rgba(5,5,5,0.85), rgba(5,5,5,0.9)), url('/hero_bg_1775665988184.png') center/cover`,
          padding: '60px 0 40px',
          textAlign: 'center',
        }}
      >
        <Container>
          <span className="section-eyebrow">Reserve Your Spot</span>
          <h1 className="text-white" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
            Book Your <span style={{ color: 'var(--fire-orange)' }}>Table</span>
          </h1>
          <p style={{ color: 'var(--text-gray)', maxWidth: '550px', margin: '12px auto 0', fontSize: '1rem' }}>
            Reserve your table now and experience the grill like never before. We confirm within 30 minutes.
          </p>

          {/* Trust signals */}
          <div className="d-flex flex-wrap justify-content-center gap-4 mt-4">
            {[
              '✅ Instant confirmation',
              '✅ Free cancellation 24h before',
              '✅ WhatsApp updates',
            ].map((item) => (
              <span key={item} style={{ color: 'var(--text-gray)', fontSize: '0.85rem' }}>{item}</span>
            ))}
          </div>
        </Container>
      </div>

      <Reservation />
    </div>
  );
};

export default ReservationsPage;
