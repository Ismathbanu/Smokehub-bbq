import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import menuImage1 from 'C:/Users/Hp/.gemini/antigravity/brain/1cf6912d-98e6-4262-ab58-1dd573647375/menu_kebab_1775666024801.png';

const categories = [
  { title: "Live Grill", desc: "Premium Prawns, Mutton Sheekh, Exotic Veg", icon: "🍖", image: menuImage1 },
  { title: "Starters", desc: "Crispy Corn, Chicken Tikka, Fish Amritsari", icon: "🍤", image: menuImage1 },
  { title: "Main Course", desc: "Biryanis, Rich Curries, Assorted Breads", icon: "🥘", image: menuImage1 },
  { title: "Desserts", desc: "Cheesecake, Hot Brownie, Premium Icecreams", icon: "🍰", image: menuImage1 }
];

const Menu = () => {
  return (
    <section id="menu" style={{ backgroundColor: '#111' }}>
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title">A Feast Without Limits</h2>
          <p className="text-gray mx-auto" style={{ maxWidth: '700px' }}>
            Indulge in an endless journey of culinary delights. From sizzling grills to decadent desserts, our menu is designed to satisfy every craving.
          </p>
        </div>
        
        <Row>
          {categories.map((cat, index) => (
            <Col md={6} lg={3} className="mb-4" key={index}>
              <Card className="h-100 border-0 bg-transparent text-center" style={{ perspective: '1000px' }}>
                <div className="menu-card-inner position-relative" style={{ 
                    transition: 'transform 0.6s', 
                    transformStyle: 'preserve-3d',
                    cursor: 'pointer' 
                  }}>
                  <div className="position-relative overflow-hidden mb-3" style={{ border: '1px solid var(--gold-accent)' }}>
                    <img 
                      src={`file:///${cat.image.replace(/\\/g, '/')}`} 
                      className="img-fluid" 
                      alt={cat.title} 
                      style={{ transition: 'transform 0.5s', width: '100%', height: '250px', objectFit: 'cover' }}
                      onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                      onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    />
                    <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                      <span style={{ fontSize: '3rem' }}>{cat.icon}</span>
                    </div>
                  </div>
                  <Card.Body className="p-0">
                    <h4 className="text-gold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{cat.title}</h4>
                    <p className="text-gray small">{cat.desc}</p>
                  </Card.Body>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Menu;
