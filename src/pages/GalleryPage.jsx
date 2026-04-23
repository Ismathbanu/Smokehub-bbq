import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ScrollReveal from '../components/ScrollReveal';

const galleryItems = [
  { src: '/hero_bg_1775665988184.png', label: 'Premium Ambiance', category: 'Ambiance' },
  { src: '/gallery_grill_1775666041034.png', label: 'Live Grill Action', category: 'Grill' },
  { src: '/menu_kebab_1775666024801.png', label: 'Sizzling Starters', category: 'Food' },
  { src: '/about_img_1775666006759.png', label: 'Family Moments', category: 'People' },
  { src: '/gallery_grill_1775666041034.png', label: 'Charcoal Grills', category: 'Grill' },
  { src: '/menu_kebab_1775666024801.png', label: 'Kebab Platter', category: 'Food' },
  { src: '/hero_bg_1775665988184.png', label: 'Dining Hall', category: 'Ambiance' },
  { src: '/about_img_1775666006759.png', label: 'Guest Celebrations', category: 'People' },
  { src: '/gallery_grill_1775666041034.png', label: 'BBQ Flames', category: 'Grill' },
  { src: '/menu_kebab_1775666024801.png', label: 'Buffet Spread', category: 'Food' },
  { src: '/hero_bg_1775665988184.png', label: 'Rooftop Seating', category: 'Ambiance' },
  { src: '/about_img_1775666006759.png', label: 'Birthday Party', category: 'People' },
];

const categories = ['All', 'Ambiance', 'Grill', 'Food', 'People'];

const GalleryPage = () => {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'All' ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <div style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Page Hero */}
      <div
        className="page-hero"
        style={{ backgroundImage: `url('/gallery_grill_1775666041034.png')` }}
      >
        <div className="page-hero-content px-3">
          <span className="section-eyebrow">Visual Journey</span>
          <h1
            className="text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: 'var(--text-main)' }}
          >
            A Feast For The <span style={{ color: 'var(--fire-orange)' }}>Senses</span>
          </h1>
          <p className="mt-3" style={{ color: 'var(--text-sub)', maxWidth: '600px', margin: '12px auto 0' }}>
            Feel the warmth, smell the smoke, and taste the experience before you even arrive.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <section>
        <Container>
          <div className="d-flex flex-wrap gap-2 justify-content-center mb-5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  background: filter === cat
                    ? 'linear-gradient(135deg, var(--fire-orange), var(--fire-red))'
                    : 'rgba(255,255,255,0.04)',
                  border: filter === cat ? 'none' : '1px solid rgba(255,107,0,0.2)',
                  color: filter === cat ? 'white' : 'var(--text-sub)',
                  padding: '10px 24px',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <Row className="g-3">
            {filtered.map((item, idx) => (
              <Col xs={6} md={4} lg={3} key={idx}>
                <ScrollReveal direction="up" delay={0.05 + (idx % 4) * 0.08}>
                  <div
                    className="gallery-item rounded-2"
                    style={{
                      height: idx % 5 === 0 ? '300px' : '220px',
                      border: '1px solid rgba(255,107,0,0.12)',
                      cursor: 'pointer',
                    }}
                    onClick={() => setLightbox(item)}
                  >
                    <img src={item.src} alt={item.label} />
                    <div className="gallery-overlay rounded-2">
                      <div>
                        <span
                          style={{
                            color: 'var(--fire-orange)',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            letterSpacing: '1px',
                            textTransform: 'uppercase',
                            display: 'block',
                          }}
                        >
                          🔍 {item.label}
                        </span>
                        <span
                          style={{
                            color: 'var(--text-dim)',
                            fontSize: '0.72rem',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                          }}
                        >
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </Col>
            ))}
          </Row>

          {/* Stats */}
          <ScrollReveal direction="up" delay={0.3}>
            <div className="text-center mt-5">
              <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem', marginBottom: '4px' }}>
                Showing {filtered.length} of {galleryItems.length} photos
              </p>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>
                📸 Follow us on{' '}
                <a href="#" style={{ color: 'var(--fire-orange)' }}>@smokehubofficial</a> for more sizzling content
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'zoom-out',
          }}
          onClick={() => setLightbox(null)}
        >
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <img
              src={lightbox.src}
              alt={lightbox.label}
              style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: '8px' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '-40px',
                left: 0,
                right: 0,
                textAlign: 'center',
                color: 'var(--text-gray)',
                fontSize: '0.9rem',
              }}
            >
              {lightbox.label} — Click anywhere to close
            </div>
            <button
              style={{
                position: 'absolute',
                top: '-40px',
                right: '0',
                background: 'none',
                border: 'none',
                color: 'var(--fire-orange)',
                fontSize: '1.5rem',
                cursor: 'pointer',
              }}
              onClick={() => setLightbox(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
