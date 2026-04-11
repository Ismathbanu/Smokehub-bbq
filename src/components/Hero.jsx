import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFire, FaCalendarCheck, FaUtensils } from 'react-icons/fa';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1708388465114-890ae1a96f20?fm=jpg&q=80&w=4000&auto=format&fit=crop';

const Hero = () => {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000'
      }}
    >

      {/* ══════════════════════════════════════
          LAYER 0 — Ultra-Luxury Flat-Lay Image
      ══════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('${HERO_IMAGE}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          animation: 'heroSubtleZoom 40s ease-in-out infinite alternate',
          filter: 'brightness(0.85) contrast(1.1)',
        }}
      />

      {/* ══════════════════════════════════════
          LAYER 1 — Cinematic Gradient Scrim
      ══════════════════════════════════════ */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: `
            linear-gradient(to bottom,
              rgba(0,0,0,0.4) 0%,
              rgba(0,0,0,0.2) 50%,
              rgba(0,0,0,0.6) 80%,
              rgba(5,5,5,1) 100%
            ),
            radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)
          `,
        }}
      />

      {/* ══════════════════════════════════════
          LAYER 2 — Subtle Ambient Glow
      ══════════════════════════════════════ */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 70%, rgba(160,0,0,0.15) 0%, transparent 70%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ══════════════════════════════════════
          LAYER 3 — Responsive Content
      ══════════════════════════════════════ */}
      <Container
        style={{
          position: 'relative',
          zIndex: 5,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(180,0,0,0.15)',
              border: '1px solid rgba(255,0,0,0.3)',
              backdropFilter: 'blur(10px)',
              borderRadius: '50px',
              padding: '10px 24px',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.8rem',
              fontWeight: 800,
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: '#fff',
              marginBottom: '32px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
          >
            <FaFire style={{ color: '#ff4444' }} />
            The Ultimate Tabletop BBQ
            <FaFire style={{ color: '#ff4444' }} />
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 900,
            lineHeight: 1,
            marginBottom: '16px',
            color: '#ffffff',
            textShadow: '0 10px 40px rgba(0,0,0,1), 0 0 20px rgba(0,0,0,0.5)',
            letterSpacing: '-2px',
          }}
        >
          Savor the <span style={{ color: '#ff3333' }}>Fire.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          style={{ marginBottom: '32px' }}
        >
          <span
            style={{
              fontFamily: 'var(--font-cursive)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              color: '#ff2222',
              textShadow: '0 0 30px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)',
              lineHeight: 1,
            }}
          >
            Experience the Smoke.
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            maxWidth: '700px',
            color: '#ffffff',
            lineHeight: 1.8,
            marginBottom: '56px',
            fontWeight: 500,
            textShadow: '0 4px 20px rgba(0,0,0,0.9)'
          }}
        >
          Elevate your dining with our premium live-grill experience. Fresh ingredients, 
          bold spices, and the perfect sear — all at your own table.
        </motion.p>

        {/* Luxury Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'center' }}
        >
          <Link
            to="/reservations"
            className="btn btn-fire btn-lg px-5 py-3"
            style={{ 
              borderRadius: '50px', 
              fontWeight: 800, 
              letterSpacing: '2px', 
              fontSize: '1rem',
              boxShadow: '0 15px 40px rgba(255,50,0,0.3)'
            }}
          >
            <FaCalendarCheck className="me-2" /> Book a Table
          </Link>

          <Link
            to="/menu"
            className="btn btn-outline-light btn-lg px-5 py-3"
            style={{ 
              borderRadius: '50px', 
              fontWeight: 800, 
              letterSpacing: '2px', 
              fontSize: '1rem',
              backdropFilter: 'blur(5px)',
              borderWidth: '2px'
            }}
          >
            <FaUtensils className="me-2" /> Explore Menu
          </Link>
        </motion.div>
      </Container>

      {/* Keyframes */}
      <style>{`
        @keyframes heroSlowZoom {
          from { transform: scale(1.0); }
          to   { transform: scale(1.15); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
