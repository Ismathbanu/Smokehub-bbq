import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ScrollReveal from '../components/ScrollReveal';

const menuData = {
  appetizers: [
    { title: 'Veg Manchow / Hot & Sour Chicken Soup', price: '₹149', desc: 'Classic oriental soups served with crispy noodles or tender chicken.' },
    { title: 'Achari Paneer / Hariyali Mushroom', price: '₹229', desc: 'Pickle-marinated cottage cheese and green-herb grilled mushrooms.' },
    { title: 'Chatpata Watermelon / Honey Pineapple', price: '₹189', desc: 'Tantalizing grilled fruits with cinnamon and honey glaze.' },
    { title: 'Cajun Potato / Peri Peri Corn', price: '₹199', desc: 'Crispy seasoned potatoes and golden corn kernels.' },
    { title: 'Shanghai Veg / Crunchy Veg Tikki', price: '₹209', desc: 'Exotic stir-fry and deep-fried spiced vegetable patties.' },
    { title: 'Peri Peri BBQ / Bhuna Murgh Tikka', price: '₹349', desc: 'Spicy African Peri Peri and classic roasted chicken tikka.' },
    { title: 'Coastal Fish / Chilli Garlic Prawns', price: '₹429', desc: 'Fresh coastal fish and sizzling prawns in garlic sauce.' },
    { title: 'Mutton Sheek Kebab / Wings', price: '₹489', desc: 'Minced lamb skewers and sweet glazed honey chicken wings.' },
    { title: 'Golden Fried Prawns', price: '₹449', desc: 'Deep-fried premium prawns with a crispy golden coating.' },
    { title: 'Ragda Chaat / Pani Puri / Dahi Puri', price: '₹129', desc: 'Authentic Indian street food specials.' },
    { title: 'French Fry / Popcorn / Dips', price: '₹119', desc: 'Crispy sides served with Mint and Garlic Mayo dips.' },
  ],
  soupsSalads: [
    { title: 'Green / Corn & Bellpepper Salad', price: '₹159', desc: 'Fresh garden greens and sweet corn with crunchy bell peppers.' },
    { title: 'Mix Fruit Chaat / Veg Coleslaw', price: '₹179', desc: 'Seasonal fruit mix and creamy vegetable slaw.' },
    { title: 'Kachumber / Roasted Chicken Salad', price: '₹229', desc: 'Diced veggie salad and tender chicken strips.' },
    { title: 'Curd Rice / Pickle / Papad', price: '₹129', desc: 'Traditional accompaniments and cooling yogurt rice.' },
    { title: 'Masala / Plain / Onion Dosa', price: '₹189', desc: 'Classic Indian rice and lentil savory crepes.' },
    { title: 'Chocolate / Mushroom Dosa', price: '₹199', desc: 'Sweet and savory innovative dosa options.' },
    { title: 'Paneer / Mix Veg Dosa / Paniyaram', price: '₹219', desc: 'Stuffed Dosas and savory rice-batter balls.' },
  ],
  mains: [
    { title: 'Kadai Paneer / Mix Veg Khorma', price: '₹289', desc: 'Cottage cheese and assorted vegetables in rich gravies.' },
    { title: 'Aloo Gobi Shimla Mirch', price: '₹249', desc: 'Potato, cauliflower and capsicum dry fry.' },
    { title: 'Veg Biryani / Manchurian / Rice', price: '₹269', desc: 'Flavorful rice and Indo-Chinese vegetable specials.' },
    { title: 'Rasam / Sambar / Chilli Garlic Noodles', price: '₹199', desc: 'Traditional South Indian broths and spicy noodles.' },
    { title: 'Chicken Biryani / Mutton Chettinad', price: '₹389', desc: 'Aromatic chicken rice and spicy authentic mutton curry.' },
    { title: 'Butter Chicken / Egg Pepper Masala', price: '₹349', desc: 'Creamy tomato chicken and spicy peppered eggs.' },
    { title: 'Madras Fish Curry / Fried Rice', price: '₹399', desc: 'Traditional fish curry and classic chicken fried rice.' },
    { title: 'Plain / Butter / Garlic Naan', price: '₹60', desc: 'Freshly baked tandoori breads.' },
    { title: 'Butter / Plain Roti', price: '₹45', desc: 'Whole wheat flatbreads cooked in clay oven.' },
  ],
  desserts: [
    { title: 'Angoori Gulab Jamun / Hot Jalebi', price: '₹149', desc: 'Mini syrup dumplings and crispy saffron whirls.' },
    { title: 'Malpua / Paan Shot', price: '₹169', desc: 'Sweet pancakes and refreshing betel leaf liquid treat.' },
    { title: 'Fruit Custard / Swiss Roll', price: '₹159', desc: 'Creamy vanilla fruit pudding and light cream-filled sponge.' },
    { title: 'Mango Cheese Cake / Brownie', price: '₹189', desc: 'Tropical cheesecake and rich fudgy chocolate squares.' },
    { title: 'Celebration / Strawberry Pastry', price: '₹179', desc: 'Signature Smoke Hub cakes and fruity cream pastries.' },
    { title: 'Fruit Jelly / Choco Balls', price: '₹129', desc: 'Sweet gelatin treats and rich chocolate truffles.' },
    { title: 'Artisan Ice Creams & Toppings', price: '₹149', desc: 'Chocolate, Strawberry, Butter Scotch, Vanilla with strands/nuts.' },
  ],
  liveDesserts: [
    { title: 'Freshly Baked Waffles', price: '₹179', desc: 'Warm waffles made live on the counter with honey and syrup.' },
    { title: 'Hot Donuts', price: '₹179', desc: 'Freshly fried donuts glazed with chocolate or sugar.' },
    { title: 'Cold Stone - Kulfi Rolls', price: '₹199', desc: 'Indulgent traditional ice cream rolls made live on cold stone.' },
  ],
  liveCounter: [
    { title: 'Exotic Sea Food (Octopus/Squid/Prawns)', price: '₹549', desc: 'Medley of premium seafood in Asian Black Pepper Sauce.' },
    { title: 'Smoke Hub Dancing BBQ Chicken', price: '₹389', desc: 'Active grill chicken tossed in our signature sauce.' },
    { title: 'Pasta In Bechamel / Arrabbiata', price: '₹299', desc: 'Creamy white or spicy red sauce pasta made live (Veg/Chicken).' },
    { title: 'Veg / BBQ Chicken Pizza', price: '₹329', desc: 'Freshly baked pizzas with assorted toppings.' },
    { title: 'Wish Grill (Custom Veg & Spices)', price: '₹249', desc: 'Choose your exotic veggies and sauces for a live grill.' },
    { title: 'Chicken Keema / Sea Food Dosa', price: '₹319', desc: 'Premium non-veg stuffed South Indian crepes.' },
    { title: 'Sunday Special: Litchi Malai Kebab', price: '₹499', desc: 'Our signature weekend masterpiece.' },
  ]
};

const DottedMenuItem = ({ title, desc, price }) => (
  <div className="mb-4">
    <div className="d-flex align-items-baseline mb-2">
      <h5 style={{ color: '#ff3333', fontFamily: 'var(--font-heading)', fontWeight: 800, margin: 0, fontSize: '1.2rem', whiteSpace: 'nowrap' }}>
        {title}
      </h5>
      <div style={{ flexGrow: 1, borderBottom: '2px dotted rgba(255,255,255,0.2)', margin: '0 15px', position: 'relative', top: '-5px' }}></div>
      {price && (
        <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center', color: '#fff', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '1px' }}>
          {price}
        </span>
      )}
    </div>
    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0, maxWidth: '90%' }}>
      {desc}
    </p>
  </div>
);

const MenuPage = () => {
  return (
    <div style={{ backgroundColor: '#050505', color: '#fff' }}>
      
      {/* 1. Parallax Hero Banner */}
      <section
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(5,5,5,0.6), rgba(5,5,5,0.95)), url('/hd_sizzling_grill.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          borderBottom: '2px solid #220000'
        }}
      >
        <ScrollReveal direction="up" delay={0.1}>
          <span style={{ color: '#ff3333', letterSpacing: '4px', fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: '16px', fontSize: '1rem' }}>
            The Smokehouse Experience
          </span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(3.5rem, 8vw, 6rem)', fontWeight: 900, textShadow: '0 10px 30px rgba(0,0,0,0.8)', margin: '0 0 40px' }}>
            THE GRAND <span className="premium-glow-text" style={{ fontSize: '1.2em' }}>Menu</span>
          </h1>
          <Link
            to="/reservations"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              background: '#cc0000',
              color: '#fff', textDecoration: 'none',
              fontFamily: 'var(--font-heading)', fontWeight: 800,
              fontSize: '0.9rem', letterSpacing: '2px', textTransform: 'uppercase',
              padding: '18px 48px', borderRadius: '4px',
              boxShadow: '0 10px 35px rgba(200,0,0,0.4)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = '#e60000'; e.currentTarget.style.boxShadow = '0 15px 45px rgba(200,0,0,0.6)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = '#cc0000'; e.currentTarget.style.boxShadow = '0 10px 35px rgba(200,0,0,0.4)'; }}
          >
            📅 Book Your Table
          </Link>
        </ScrollReveal>
      </section>

      {/* 2. The Chef's Collection Cards */}
      <section style={{ padding: '80px 0', backgroundColor: '#080808' }}>
        <Container>
          <div className="text-center mb-5">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '2.5rem' }}>
              The Chef's <span style={{ color: '#ff3333' }}>Collection</span>
            </h2>
            <p style={{ color: '#aaa', maxWidth: '600px', margin: '0 auto' }}>Curated VIP masterpieces that define the Smoke Hub experience.</p>
          </div>

          <Row className="g-4 justify-content-center">
            {[
              { img: 'https://images.unsplash.com/photo-1594221708779-94833f4f80d1?q=80&w=1000&auto=format&fit=crop', name: 'Peri Peri BBQ Chicken' },
              { img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=1000&auto=format&fit=crop', name: 'Coastal BBQ Fish' },
              { img: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=1000&auto=format&fit=crop', name: 'Mutton Sheekh Kebab' },
              { img: 'https://images.unsplash.com/photo-1589113103503-496a31bbbd92?q=80&w=1000&auto=format&fit=crop', name: 'Angoori Gulab Jamun' }
            ].map((dish, i) => (
              <Col lg={3} md={6} sm={6} key={i}>
                <ScrollReveal direction="up" delay={0.1 + (i * 0.1)}>
                  <div 
                    style={{
                      background: 'linear-gradient(180deg, rgba(20,20,20,0.8), rgba(10,0,0,0.9))',
                      borderRadius: '16px',
                      padding: '30px 20px',
                      textAlign: 'center',
                      border: '1px solid rgba(255,50,50,0.1)',
                      boxShadow: '0 15px 40px rgba(0,0,0,0.5)',
                      transition: 'transform 0.3s ease',
                      cursor: 'default'
                    }}
                  >
                    <div 
                      style={{
                        width: '160px',
                        height: '160px',
                        borderRadius: '50%',
                        margin: '0 auto 24px',
                        overflow: 'hidden',
                        border: '4px solid #1a1a1a',
                        boxShadow: '0 0 30px rgba(255,0,0,0.2)'
                      }}
                    >
                      <img src={dish.img} alt={dish.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h5 style={{ color: '#ff3333', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.2rem', marginBottom: '8px' }}>
                      {dish.name}
                    </h5>
                    <span style={{ color: '#777', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                      Signature Reserve
                    </span>
                  </div>
                </ScrollReveal>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 3. Appetizers Layout (Split Parallax Image) */}
      <section style={{ padding: '100px 0', backgroundColor: '#0a0a0a' }}>
        <Container>
          <Row className="align-items-stretch g-5">
            <Col lg={7}>
              <ScrollReveal direction="left" delay={0.2}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', color: '#ff3333', marginBottom: '40px' }}>
                  Appetizers
                </h2>
                <div style={{ paddingRight: '20px' }}>
                  {menuData.appetizers.map((item, idx) => (
                    <DottedMenuItem key={idx} {...item} />
                  ))}
                </div>
              </ScrollReveal>
            </Col>
            <Col lg={5} className="d-none d-lg-block">
              <ScrollReveal direction="right" delay={0.3}>
                <div 
                  style={{
                    height: '100%',
                    minHeight: '850px',
                    backgroundColor: '#111',
                    backgroundImage: "url('https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=1000&auto=format&fit=crop')", /* Assorted Tikka */
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    borderRadius: '16px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 40px rgba(255,0,0,0.15)',
                    border: '1px solid rgba(255,50,50,0.2)'
                  }}
                />
              </ScrollReveal>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 4. Full Width Parallax Divider (Soups & Salads over it) */}
      <section
        style={{
          backgroundColor: '#111',
          backgroundImage: `url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderTop: '2px solid rgba(255,50,50,0.2)',
          borderBottom: '2px solid rgba(255,50,50,0.2)',
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.9)',
          padding: '120px 0'
        }}
      >
        <Container>
          <ScrollReveal direction="up" delay={0.1}>
            <div style={{ background: 'rgba(5,5,5,0.85)', backdropFilter: 'blur(15px)', padding: '60px', borderRadius: '24px', border: '1px solid rgba(255,50,50,0.3)', boxShadow: '0 30px 60px rgba(0,0,0,0.8)' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', fontWeight: 900, color: '#ff3333', textTransform: 'uppercase', marginBottom: '40px', textAlign: 'center' }}>
                Soups & Salads
              </h2>
              <Row>
                <Col md={10} className="mx-auto">
                  {menuData.soupsSalads.map((item, idx) => (
                    <DottedMenuItem key={idx} {...item} />
                  ))}
                </Col>
              </Row>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* 5. Main Dish Layout (Split Parallax Image) - Reverse */}
      <section style={{ padding: '100px 0', backgroundColor: '#080808' }}>
        <Container>
          <Row className="align-items-stretch g-5 flex-lg-row-reverse">
            <Col lg={7}>
              <ScrollReveal direction="right" delay={0.2}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', color: '#ff3333', marginBottom: '40px' }}>
                  Main Dish
                </h2>
                <div style={{ paddingLeft: '20px' }}>
                  {menuData.mains.map((item, idx) => (
                    <DottedMenuItem key={idx} {...item} />
                  ))}
                </div>
              </ScrollReveal>
            </Col>
            <Col lg={5} className="d-none d-lg-block">
              <ScrollReveal direction="left" delay={0.3}>
                <div 
                  style={{
                    height: '100%',
                    minHeight: '850px',
                    backgroundColor: '#111',
                    backgroundImage: "url('https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1000&auto=format&fit=crop')", /* Biryani/Indian Main */
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    borderRadius: '16px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 40px rgba(255,0,0,0.15)',
                    border: '1px solid rgba(255,50,50,0.2)'
                  }}
                />
              </ScrollReveal>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 6. Desserts Layout (Text Left, Img Right) */}
      <section style={{ padding: '100px 0', backgroundColor: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Container>
          <Row className="align-items-stretch g-5">
            <Col lg={7}>
              <ScrollReveal direction="left" delay={0.2}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', color: '#ff3333', marginBottom: '40px' }}>
                  Desserts
                </h2>
                <div style={{ paddingRight: '20px' }}>
                  {menuData.desserts.map((item, idx) => (
                    <DottedMenuItem key={idx} {...item} />
                  ))}
                </div>
              </ScrollReveal>
            </Col>
            <Col lg={5} className="d-none d-lg-block">
              <ScrollReveal direction="right" delay={0.3}>
                <div 
                  style={{
                    height: '100%',
                    minHeight: '750px',
                    backgroundColor: '#111',
                    backgroundImage: "url('https://images.unsplash.com/photo-1563805042-7684c8a9e9ce?q=80&w=1000&auto=format&fit=crop')", /* Reliable Lava Cake */
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    borderRadius: '16px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 40px rgba(255,0,0,0.15)',
                    border: '1px solid rgba(255,50,50,0.2)'
                  }}
                />
              </ScrollReveal>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 7. Live Desserts Layout (Additional Dessert Section) */}
      <section style={{ padding: '100px 0', backgroundColor: '#080808' }}>
        <Container>
          <Row className="align-items-stretch g-5 flex-lg-row-reverse">
            <Col lg={7}>
              <ScrollReveal direction="right" delay={0.2}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', color: '#ff3333', marginBottom: '40px' }}>
                  Live Desserts
                </h2>
                <div style={{ paddingLeft: '20px' }}>
                  {menuData.liveDesserts.map((item, idx) => (
                    <DottedMenuItem key={idx} {...item} />
                  ))}
                </div>
              </ScrollReveal>
            </Col>
            <Col lg={5} className="d-none d-lg-block">
              <ScrollReveal direction="left" delay={0.3}>
                <div 
                  style={{
                    height: '100%',
                    minHeight: '650px',
                    backgroundColor: '#111',
                    backgroundImage: "url('https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1000&auto=format&fit=crop')", /* Reliable waffle image */
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    borderRadius: '16px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 40px rgba(255,0,0,0.15)',
                    border: '1px solid rgba(255,50,50,0.2)'
                  }}
                />
              </ScrollReveal>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 8. Live & Special Layout (Img Left, Text Right) */}
      <section style={{ padding: '100px 0', backgroundColor: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Container>
          <Row className="align-items-stretch g-5">
            <Col lg={7}>
              <ScrollReveal direction="left" delay={0.2}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', color: '#ff3333', marginBottom: '40px' }}>
                  Live & Special
                </h2>
                <div style={{ paddingRight: '20px' }}>
                  {menuData.liveCounter.map((item, idx) => (
                    <DottedMenuItem key={idx} {...item} />
                  ))}
                </div>
              </ScrollReveal>
            </Col>
            <Col lg={5} className="d-none d-lg-block">
              <ScrollReveal direction="right" delay={0.3}>
                <div 
                  style={{
                    height: '100%',
                    minHeight: '800px',
                    backgroundColor: '#111',
                    backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4fc4db5?q=80&w=1000&auto=format&fit=crop')", /* Professional Live Grill */
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    borderRadius: '16px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 40px rgba(255,0,0,0.15)',
                    border: '1px solid rgba(255,50,50,0.2)'
                  }}
                />
              </ScrollReveal>
            </Col>
          </Row>
        </Container>
      </section>

    </div>
  );
};

export default MenuPage;
