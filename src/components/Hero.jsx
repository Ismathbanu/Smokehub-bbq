import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFire, FaCalendarCheck, FaUtensils } from 'react-icons/fa';

const VIDEO_SRC_1 = 'https://cdn.pixabay.com/video/2023/03/02/152830-804130714_large.mp4';
const VIDEO_SRC_2 = 'https://cdn.pixabay.com/video/2023/03/02/152830-804130714_large.mp4';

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
      }}
    >

      {/* ══════════════════════════════════════
          LAYER 0 — Full-screen looping video
      ══════════════════════════════════════ */}
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 40%',
          zIndex: 0,
          animation: 'heroZoom 24s ease-in-out infinite alternate',
          filter: 'brightness(1.05) saturate(1.2) contrast(1.05)',
        }}
      >
        <source src={VIDEO_SRC_1} type="video/mp4" />
        <source src={VIDEO_SRC_2} type="video/mp4" />
        <img
          src="/gallery_grill_1775666041034.png"
          alt="Smoke BBQ Grill"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </video>

      {/* ══════════════════════════════════════
          LAYER 1 — Multi-layer cinematic scrim
          Darker in centre-bottom for text clarity
      ══════════════════════════════════════ */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: `
            linear-gradient(to bottom,
              rgba(5,5,5,0.55) 0%,
              rgba(5,5,5,0.45) 30%,
              rgba(5,5,5,0.70) 70%,
              rgba(5,5,5,0.95) 100%
            )
          `,
        }}
      />

      {/* ══════════════════════════════════════
          LAYER 2 — Pulsing red vignette glow
      ══════════════════════════════════════ */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 70%, rgba(160,0,0,0.30) 0%, rgba(80,0,0,0.10) 45%, transparent 70%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
        animate={{ opacity: [0.5, 1, 0.6, 1, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ══════════════════════════════════════
          LAYER 3 — Ember particles (subtle)
      ══════════════════════════════════════ */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none' }}>
        {[
          { left: '20%', bottom: '18%', size: 4, dur: 3.4, del: 0.0 },
          { left: '32%', bottom: '12%', size: 3, dur: 2.9, del: 0.8 },
          { left: '48%', bottom: '20%', size: 5, dur: 3.7, del: 1.3 },
          { left: '63%', bottom: '15%', size: 4, dur: 3.0, del: 0.5 },
          { left: '75%', bottom: '22%', size: 3, dur: 4.0, del: 2.0 },
          { left: '85%', bottom: '10%', size: 5, dur: 3.2, del: 1.1 },
          { left: '55%', bottom: '28%', size: 4, dur: 2.7, del: 1.7 },
          { left: '12%', bottom: '25%', size: 3, dur: 3.5, del: 0.3 },
        ].map((e, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              left: e.left,
              bottom: e.bottom,
              width: `${e.size}px`,
              height: `${e.size}px`,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #ff3300, #880000)',
              boxShadow: '0 0 8px #ff2200',
            }}
            animate={{
              y:       [0, -(80 + i * 10)],
              x:       [0, i % 2 === 0 ? 15 : -12],
              opacity: [0.85, 0.4, 0],
              scale:   [1, 0.4, 0],
            }}
            transition={{ duration: e.dur, repeat: Infinity, delay: e.del, ease: 'easeOut' }}
          />
        ))}
      </div>

      {/* ══════════════════════════════════════
          LAYER 4 — Bottom fade to page
      ══════════════════════════════════════ */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: '140px',
          background: 'linear-gradient(transparent, rgba(10,10,10,1))',
          zIndex: 4,
          pointerEvents: 'none',
        }}
      />

      {/* ══════════════════════════════════════
          LAYER 5 — CENTERED HERO CONTENT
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
              background: 'rgba(180,0,0,0.25)',
              border: '1px solid rgba(200,0,0,0.5)',
              backdropFilter: 'blur(8px)',
              borderRadius: '30px',
              padding: '8px 22px',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#fff',
              marginBottom: '28px',
            }}
          >
            <FaFire style={{ color: '#ff4444' }} />
            Chennai's Finest BBQ Experience
            <FaFire style={{ color: '#ff4444' }} />
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
          style={{
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            marginBottom: '12px',
            color: '#ffffff',
            textShadow: '0 4px 30px rgba(0,0,0,0.9), 0 2px 8px rgba(0,0,0,0.8)',
            letterSpacing: '-1px',
          }}
        >
          Unlimited Grills.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.3, ease: 'easeOut', delay: 1.0 }}
          style={{ marginBottom: '28px' }}
        >
          <span
            style={{
              fontFamily: 'var(--font-cursive)',
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              color: '#ff3333',
              textTransform: 'none',
              textShadow: '0 0 50px rgba(220,0,0,0.8), 0 4px 20px rgba(0,0,0,0.9)',
              display: 'block',
              lineHeight: 1.15,
            }}
          >
            Unlimited Happiness.
          </span>
        </motion.div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          style={{
            width: '80px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #cc0000, transparent)',
            marginBottom: '24px',
          }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            maxWidth: '620px',
            color: '#f0f0f0',
            lineHeight: 1.85,
            marginBottom: '48px',
            textShadow: '0 2px 12px rgba(0,0,0,0.9)',
            fontWeight: 400,
          }}
        >
          Step into a world of sizzling flavors at Smoke BBQ. From live grills at your
          table to an indulgent buffet spread, every visit is a feast worth remembering.
        </motion.p>

        {/* ── LUXURY BUTTONS ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}
        >
          {/* Primary — Book Now */}
          <Link
            to="/reservations"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'linear-gradient(135deg, #cc0000 0%, #880000 100%)',
              color: '#fff',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '0.85rem',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              padding: '18px 44px',
              borderRadius: '2px',
              border: 'none',
              boxShadow: '0 4px 20px rgba(200,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.15)',
              transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 10px 35px rgba(200,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.2)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(200,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.15)';
            }}
          >
            <FaCalendarCheck size={16} />
            Book Your Table
          </Link>

          {/* Secondary — View Menu (glass effect) */}
          <Link
            to="/menu"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              color: '#fff',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '0.85rem',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              padding: '17px 44px',
              borderRadius: '2px',
              border: '1.5px solid rgba(255,255,255,0.35)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
              transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.16)';
              e.currentTarget.style.border = '1.5px solid rgba(255,255,255,0.6)';
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.border = '1.5px solid rgba(255,255,255,0.35)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)';
            }}
          >
            <FaUtensils size={15} />
            Explore Menu
          </Link>
        </motion.div>

        {/* Quick stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9 }}
          style={{
            display: 'flex',
            gap: '48px',
            marginTop: '60px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: '24px 40px',
            background: 'rgba(0,0,0,0.40)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '4px',
          }}
        >
          {[
            { num: '3',    label: 'Branches'     },
            { num: '100+', label: 'Menu Items'   },
            { num: '50K+', label: 'Happy Guests' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontSize: '1.9rem',
                  fontWeight: 900,
                  color: '#ff3333',
                  fontFamily: 'var(--font-heading)',
                  lineHeight: 1,
                  textShadow: '0 0 20px rgba(200,0,0,0.6)',
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '2.5px',
                  color: 'rgba(220,220,220,0.8)',
                  textTransform: 'uppercase',
                  marginTop: '6px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>

      {/* Keyframes */}
      <style>{`
        @keyframes heroZoom {
          from { transform: scale(1.0); }
          to   { transform: scale(1.07); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
