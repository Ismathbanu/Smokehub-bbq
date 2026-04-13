import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaMapMarkerAlt, FaHistory, FaFire } from 'react-icons/fa';
import aboutImage from 'C:/Users/Hp/.gemini/antigravity/brain/1cf6912d-98e6-4262-ab58-1dd573647375/about_img_1775666006759.png';

const About = () => {
  return (
    <section id="about" style={{ backgroundColor: 'var(--dark-bg)' }}>
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="position-relative">
              <img 
                src={`file:///${aboutImage.replace(/\\/g, '/')}`} 
                alt="Live Grill Premium Ambience" 
                className="img-fluid"
                style={{ 
                  borderRadius: '0', 
                  boxShadow: '20px 20px 0px rgba(179, 0, 0, 0.8)',
                  border: '1px solid var(--gold-accent)'
                }}
              />
              <div className="position-absolute" style={{ 
                bottom: '-20px', 
                left: '-20px', 
                backgroundColor: 'var(--dark-bg)',
                padding: '20px',
                border: '1px solid var(--gold-accent)'
              }}>
                <h4 className="text-gold mb-0">Est. 2018</h4>
              </div>
            </div>
          </Col>
          <Col lg={5} className="offset-lg-1">
            <h6 className="text-red text-uppercase fw-bold letter-spacing-1 mb-2 d-flex align-items-center">
              <FaFire className="me-2" /> Our Story
            </h6>
            <h2 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem' }}>
              Redefining the <span className="text-gold">BBQ Experience</span>
            </h2>
            <p className="text-gray mb-4" style={{ lineHeight: '1.8' }}>
              Born from a passion for smoky flavors and culinary excellence, Smoke Hub elevates the traditional buffet to a high-end dining affair. We believe every meal should be a celebration of taste, crafted with premium ingredients and cooked to perfection on a live grill right at your table.
            </p>
            <div className="d-flex align-items-center mb-3">
              <div className="me-3 p-3 rounded-circle" style={{ backgroundColor: 'rgba(179, 0, 0, 0.1)', color: 'var(--primary-red)' }}>
                <FaMapMarkerAlt size={24} />
              </div>
              <div>
                <h5 className="mb-1 text-gold" style={{ fontFamily: 'var(--font-heading)' }}>Prime Locations</h5>
                <p className="mb-0 text-gray">T Nagar • Chromepet • Madurai</p>
              </div>
            </div>
            <div className="d-flex align-items-center mb-4">
              <div className="me-3 p-3 rounded-circle" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', color: 'var(--gold-accent)' }}>
                <FaHistory size={24} />
              </div>
              <div>
                <h5 className="mb-1 text-gold" style={{ fontFamily: 'var(--font-heading)' }}>Legacy of Taste</h5>
                <p className="mb-0 text-gray">Serving over 1 million happy guests.</p>
              </div>
            </div>
            <a href="#reservation" className="btn btn-primary-red mt-2">Discover More</a>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
