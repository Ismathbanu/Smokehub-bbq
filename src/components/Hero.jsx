import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFire, FaCalendarCheck, FaUtensils, FaArrowRight } from 'react-icons/fa';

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
        backgroundColor: 'var(--bg-primary)'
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
          background: 'var(--hero-overlay)',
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
          background: 'radial-gradient(circle at center, var(--bg-overlay) 0%, transparent 80%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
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
              background: 'var(--bg-overlay)', 
              borderRadius: '50px',
              padding: '10px 30px',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.8rem',
              fontWeight: 800,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: 'var(--text-main)',
              border: '1px solid var(--border-glow)',
              marginBottom: '32px',
            }}
          >
            <FaFire style={{ color: 'var(--accent-color)' }} />
            Chennai's Finest BBQ Experience
            <FaFire style={{ color: 'var(--accent-color)' }} />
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
            color: 'var(--text-main)',
            textShadow: 'var(--shadow-text)',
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
            className="premium-glow-text"
            style={{
              fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
              lineHeight: 1,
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
          className="premium-glow-line"
          style={{ width: '100px', marginBottom: '32px' }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{
            fontSize: 'clamp(1rem, 1.2vw, 1.1rem)',
            maxWidth: '650px',
            color: 'var(--text-sub)',
            lineHeight: 1.7,
            marginBottom: '48px',
            fontWeight: 400,
            opacity: 0.95,
            textShadow: 'none'
          }}
        >
          Step into a world of sizzling flavors at Smoke Hub. From live grills at your
          table to an indulgent buffet spread, every visit is a feast worth 
          remembering.
        </motion.p>

        {/* Buttons - Enhanced Glass Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <Link
            to="/menu"
            className="btn-fire"
            style={{ 
              fontSize: '0.9rem',
              fontWeight: 800,
              padding: '18px 48px',
              borderRadius: '2px',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.3s ease'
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
