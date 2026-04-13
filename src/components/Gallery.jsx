import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Container } from 'react-bootstrap';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const galleryData = [
  {
    src: '/hero_bg_1775665988184.png',
    label: 'Luxury Ambiance',
  },
  {
    src: '/gallery_grill_1775666041034.png',
    label: 'Live Grill Action',
  },
  {
    src: '/menu_kebab_1775666024801.png',
    label: 'Sizzling Starters',
  },
  {
    src: '/about_img_1775666006759.png',
    label: 'Happy Moments',
  },
  {
    src: '/sig_peri_peri_chicken.png',
    label: 'Peri Peri Chicken',
  },
  {
    src: '/sig_coastal_fish.png',
    label: 'Coastal Fish Tikka',
  },
  {
    src: '/sig_mutton_kebab.png',
    label: 'Mutton Sheek Kebab',
  },
  {
    src: '/sig_cinnamon_pineapple.png',
    label: 'Honey Chilli Pineapple',
  },
];

// Duplicate the data for seamless infinite loop
const doubledData = [...galleryData, ...galleryData];

const Gallery = () => {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const animRef = useRef(null);
  const speedRef = useRef(0.6); // px per frame

  // Infinite auto-scroll loop
  const animate = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    if (!paused) {
      el.scrollLeft += speedRef.current;

      // When we've scrolled past the first set, reset to start seamlessly
      const halfWidth = el.scrollWidth / 2;
      if (el.scrollLeft >= halfWidth) {
        el.scrollLeft -= halfWidth;
      }
    }

    animRef.current = requestAnimationFrame(animate);
  }, [paused]);

  useEffect(() => {
    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [animate]);

  return (
    <section id="gallery" style={{ backgroundColor: 'var(--dark-bg)', padding: '110px 0', position: 'relative', overflow: 'hidden' }}>
      <Container>
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center mb-5">
            <span className="section-eyebrow">Visual Feast</span>
            <h2 className="section-title">A Feast For The Senses</h2>
            <div className="flame-divider" />
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Feel the warmth of our live grills, the aroma of global flavors, and the joy of dining together.
              Take a glimpse into the Smoke Hub experience.
            </p>
          </div>
        </ScrollReveal>
      </Container>

      {/* Scrolling strip */}
      <div className="scroll-strip-wrap">
        {/* Fade edges */}
        <div className="scroll-strip-fade scroll-strip-fade-l" />
        <div className="scroll-strip-fade scroll-strip-fade-r" />

        <div
          className="scroll-strip-track"
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {doubledData.map((item, i) => (
            <div className="scroll-strip-card" key={i}>
              <div className="scroll-strip-img">
                <img src={item.src} alt={item.label} draggable={false} />
                <div className="scroll-strip-overlay" />
                <div className="scroll-strip-label-wrap">
                  <span className="scroll-strip-label">{item.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        /* ===== SCROLLING STRIP ===== */
        .scroll-strip-wrap {
          position: relative;
          width: 100%;
        }

        .scroll-strip-track {
          display: flex;
          gap: 18px;
          overflow-x: scroll;
          padding: 10px 40px;
          scrollbar-width: none;
          cursor: grab;
        }
        .scroll-strip-track::-webkit-scrollbar {
          display: none;
        }

        /* Each card */
        .scroll-strip-card {
          flex: 0 0 auto;
        }

        .scroll-strip-img {
          position: relative;
          width: 280px;
          height: 340px;
          border-radius: 16px;
          overflow: hidden;
          background: #111;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .scroll-strip-img:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 16px 40px rgba(0,0,0,0.5), 0 0 20px rgba(200,0,0,0.15);
        }

        .scroll-strip-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
          user-select: none;
        }
        .scroll-strip-img:hover img {
          transform: scale(1.08);
        }

        .scroll-strip-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 55%);
          opacity: 0.6;
          transition: opacity 0.4s ease;
        }
        .scroll-strip-img:hover .scroll-strip-overlay {
          opacity: 1;
          background: linear-gradient(to top, rgba(140,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, transparent 100%);
        }

        .scroll-strip-label-wrap {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 20px;
          z-index: 2;
        }

        .scroll-strip-label {
          color: #fff;
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          text-shadow: 0 2px 8px rgba(0,0,0,0.7);
          opacity: 0;
          transform: translateY(8px);
          transition: all 0.35s ease;
        }
        .scroll-strip-img:hover .scroll-strip-label {
          opacity: 1;
          transform: translateY(0);
        }

        /* ===== FADE EDGES ===== */
        .scroll-strip-fade {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 100px;
          z-index: 5;
          pointer-events: none;
        }
        .scroll-strip-fade-l {
          left: 0;
          background: linear-gradient(to right, var(--dark-bg), transparent);
        }
        .scroll-strip-fade-r {
          right: 0;
          background: linear-gradient(to left, var(--dark-bg), transparent);
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .scroll-strip-img {
            width: 220px;
            height: 280px;
            border-radius: 12px;
          }
          .scroll-strip-track {
            gap: 12px;
            padding: 8px 20px;
          }
          .scroll-strip-fade { width: 50px; }
          .scroll-strip-label {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 480px) {
          .scroll-strip-img {
            width: 200px;
            height: 250px;
          }
        }
      `}} />
    </section>
  );
};

export default Gallery;
