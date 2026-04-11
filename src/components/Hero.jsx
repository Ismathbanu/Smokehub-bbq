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
        {/* Eyebrow badge - Matching Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(100,20,0,0.6)', 
              borderRadius: '50px',
              padding: '10px 30px',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.8rem',
              fontWeight: 800,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#fff',
              marginBottom: '32px',
            }}
          >
            <FaFire style={{ color: '#ff4444' }} />
            Chennai's Finest BBQ Experience
            <FaFire style={{ color: '#ff4444' }} />
          </span>
        </motion.div>

        {/* Main Headline - Optimized Size */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: '10px',
            color: '#ffffff',
            textShadow: '0 8px 30px rgba(0,0,0,0.9)',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}
        >
          Unlimited Grills.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          style={{ marginBottom: '24px', position: 'relative', zIndex: 6 }}
        >
          <span
            style={{
              fontFamily: 'var(--font-cursive)',
              fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
              color: '#ff3333', 
              textShadow: '0 4px 15px rgba(0,0,0,0.8), 0 0 40px rgba(255,0,0,0.2)',
              lineHeight: 1,
              display: 'block',
              fontWeight: 500
            }}
          >
            Unlimited Happiness.
          </span>
        </motion.div>

        {/* Separator Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          style={{ width: '50px', height: '2.5px', background: '#ff3333', marginBottom: '32px' }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{
            fontSize: 'clamp(1rem, 1.2vw, 1.1rem)',
            maxWidth: '650px',
            color: '#ffffff',
            lineHeight: 1.7,
            marginBottom: '48px',
            fontWeight: 400,
            opacity: 0.95,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)'
          }}
        >
          Step into a world of sizzling flavors at Smoke BBQ. From live grills at your
          table to an indulgent buffet spread, every visit is a feast worth 
          remembering.
        </motion.p>

        {/* Buttons - Enhanced Glass Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}
        >
          <Link
            to="/reservations"
            style={{ 
              background: 'rgba(204, 0, 0, 0.85)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              color: '#fff',
              fontSize: '0.9rem',
              fontWeight: 800,
              padding: '16px 36px',
              borderRadius: '50px',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}
          >
            <FaCalendarCheck /> Book Your Table
          </Link>

          <Link
            to="/menu"
            style={{ 
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)',
              border: '1.5px solid rgba(255,255,255,0.3)',
              color: '#fff',
              fontSize: '0.9rem',
              fontWeight: 800,
              padding: '16px 36px',
              borderRadius: '50px',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}
          >
            <FaUtensils /> Explore Menu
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
