import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';

// Custom CSS styles localized to the MenuPage
const customStyles = `
  .menu-item-container {
    padding: 12px;
    border-radius: 8px;
    transition: all 0.2s ease;
  }
  .menu-item-container:hover {
    background: rgba(var(--accent-color-rgb, 255, 51, 51), 0.05) !important;
  }
  .modern-menu-card {
    background: var(--bg-secondary);
    border: 1px solid var(--border-glow);
    border-radius: 16px;
    padding: 24px;
    height: 100%;
    box-shadow: var(--card-shadow);
    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
  }
  .modern-menu-card:hover {
    transform: translateY(-5px);
    border-color: var(--accent-color) !important;
    box-shadow: 0 12px 30px rgba(var(--accent-color-rgb, 255, 51, 51), 0.15) !important;
  }
  .dietary-btn {
    background: var(--bg-secondary);
    color: var(--text-sub);
    border: 1px solid var(--border-glow);
    padding: 10px 20px;
    font-weight: 700;
    font-size: 0.82rem;
    border-radius: 30px;
    transition: all 0.25s ease;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }
  .dietary-btn:hover {
    transform: translateY(-2px);
    border-color: var(--accent-color);
  }
  .dietary-btn.active.veg {
    background: #2d8a4e !important;
    color: #fff !important;
    border-color: #2d8a4e !important;
    box-shadow: 0 4px 12px rgba(45, 138, 78, 0.3);
  }
  .dietary-btn.active.nonveg {
    background: #c93b3b !important;
    color: #fff !important;
    border-color: #c93b3b !important;
    box-shadow: 0 4px 12px rgba(201, 59, 59, 0.3);
  }
  .dietary-btn.active.all {
    background: var(--accent-color) !important;
    color: #fff !important;
    border-color: var(--accent-color) !important;
    box-shadow: 0 4px 12px rgba(var(--accent-color-rgb, 255, 51, 51), 0.3);
  }
  .spicy-toggle-btn {
    background: var(--bg-secondary);
    color: var(--text-sub);
    border: 1px solid var(--border-glow);
    padding: 10px 20px;
    font-weight: 700;
    font-size: 0.82rem;
    border-radius: 30px;
    transition: all 0.25s ease;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
  }
  .spicy-toggle-btn:hover {
    transform: translateY(-2px);
    border-color: var(--accent-color);
  }
  .spicy-toggle-btn.active {
    background: linear-gradient(135deg, #FF5E00 0%, #FF2A00 100%) !important;
    color: #fff !important;
    border-color: #FF2A00 !important;
    box-shadow: 0 4px 12px rgba(255, 94, 0, 0.4);
  }
  .menu-search-input {
    background: var(--bg-primary);
    color: var(--text-main);
    border: 1.5px solid var(--border-glow);
    border-radius: 30px;
    padding: 10px 20px 10px 45px;
    font-size: 0.9rem;
    font-weight: 500;
    width: 100%;
    transition: all 0.3s ease;
  }
  .menu-search-input:focus {
    outline: none;
    border-color: var(--accent-color) !important;
    box-shadow: 0 0 15px rgba(var(--accent-color-rgb, 255, 51, 51), 0.2) !important;
  }
  .menu-sidebar {
    position: sticky;
    top: 95px;
    background: var(--bg-secondary);
    border: 1px solid var(--border-glow);
    border-radius: 16px;
    padding: 22px;
    max-height: calc(100vh - 120px);
    overflow-y: auto;
    box-shadow: var(--card-shadow);
  }
  .sidebar-btn {
    background: transparent;
    border: none;
    color: var(--text-sub);
    padding: 12px 18px;
    width: 100%;
    text-align: left;
    font-weight: 800;
    font-size: 0.85rem;
    letter-spacing: 1px;
    text-transform: uppercase;
    border-radius: 8px;
    transition: all 0.25s ease;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
  }
  .sidebar-btn:hover {
    color: var(--accent-color);
    background: rgba(var(--accent-color-rgb, 255, 51, 51), 0.05);
  }
  .sidebar-btn.active {
    color: #fff !important;
    background: var(--accent-color);
    box-shadow: 0 4px 15px rgba(var(--accent-color-rgb, 255, 51, 51), 0.3);
  }
  .sidebar-btn.active .badge-count {
    background: rgba(255, 255, 255, 0.2);
    color: #fff;
  }
  .category-tab-btn {
    background: transparent;
    color: var(--text-sub);
    border: none;
    padding: 12px 18px;
    font-weight: 800;
    font-size: 0.8rem;
    letter-spacing: 1px;
    text-transform: uppercase;
    position: relative;
    transition: all 0.3s ease;
    white-space: nowrap;
    cursor: pointer;
  }
  .category-tab-btn:hover {
    color: var(--accent-color);
  }
  .category-tab-btn.active {
    color: var(--accent-color);
  }
  .category-tab-btn.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 20%;
    right: 20%;
    height: 3px;
    background: var(--accent-color);
    border-radius: 3px;
    box-shadow: 0 0 10px var(--accent-color);
  }
  .category-scroll-container {
    display: flex;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    gap: 5px;
    border-bottom: 1px solid var(--border-glow);
    margin-bottom: 15px;
    padding-bottom: 5px;
  }
  .category-scroll-container::-webkit-scrollbar {
    display: none;
  }
  .badge-count {
    font-size: 0.68rem;
    background: var(--bg-primary);
    color: var(--text-sub);
    padding: 2px 7px;
    border-radius: 10px;
    font-weight: 800;
  }
  .style-switch-btn {
    background: var(--bg-secondary);
    color: var(--text-sub);
    border: 1px solid var(--border-glow);
    padding: 6px 14px;
    font-weight: 800;
    font-size: 0.72rem;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    border-radius: 4px;
    transition: all 0.2s ease;
    cursor: pointer;
  }
  .style-switch-btn:hover {
    color: var(--accent-color);
    border-color: var(--accent-color);
  }
  .style-switch-btn.active {
    background: var(--accent-color);
    color: #fff !important;
    border-color: var(--accent-color) !important;
    box-shadow: 0 4px 10px rgba(var(--accent-color-rgb, 255, 51, 51), 0.2);
  }
  
  /* App Carousel Styling */
  .visual-carousel-container {
    display: flex;
    overflow-x: auto;
    gap: 20px;
    padding: 15px 10px;
    scrollbar-width: none;
    -ms-overflow-style: none;
    justify-content: center;
    border-bottom: 1px solid var(--border-glow);
    margin-bottom: 30px;
  }
  @media (max-width: 768px) {
    .visual-carousel-container {
      justify-content: flex-start;
    }
  }
  .visual-carousel-container::-webkit-scrollbar {
    display: none;
  }
  .visual-carousel-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    transition: all 0.3s ease;
    flex-shrink: 0;
  }
  .visual-circle {
    width: 65px;
    height: 65px;
    border-radius: 50%;
    background: var(--bg-secondary);
    border: 2px solid var(--border-glow);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    box-shadow: var(--card-shadow);
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    margin-bottom: 10px;
    position: relative;
  }
  .visual-carousel-card:hover .visual-circle {
    transform: scale(1.1) translateY(-3px);
    border-color: var(--accent-color);
    box-shadow: 0 0 15px rgba(var(--accent-color-rgb, 255, 51, 51), 0.25);
  }
  .visual-carousel-card.active .visual-circle {
    border-color: var(--accent-color);
    background: var(--accent-color);
    color: #fff;
    box-shadow: 0 0 20px rgba(var(--accent-color-rgb, 255, 51, 51), 0.4);
    transform: scale(1.12);
  }
  .visual-label {
    font-size: 0.72rem;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--text-sub);
    transition: color 0.2s ease;
  }
  .visual-carousel-card.active .visual-label {
    color: var(--accent-color);
  }

`;

const menuData = {
  appetizers: [
    { title: 'Veg Manchow / Hot & Sour Chicken Soup', price: '₹149', desc: 'Classic oriental soups served with crispy noodles or tender chicken.', isVeg: true, isNonVeg: true, isSpicy: true },
    { title: 'Achari Paneer / Hariyali Mushroom', price: '₹229', desc: 'Pickle-marinated cottage cheese and green-herb grilled mushrooms.', isVeg: true, isNonVeg: false, isSpicy: true, isPopular: true },
    { title: 'Chatpata Watermelon / Honey Pineapple', price: '₹189', desc: 'Tantalizing grilled fruits with cinnamon and honey glaze.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Cajun Potato / Peri Peri Corn', price: '₹199', desc: 'Crispy seasoned potatoes and golden corn kernels.', isVeg: true, isNonVeg: false, isSpicy: true },
    { title: 'Shanghai Veg / Crunchy Veg Tikki', price: '₹209', desc: 'Exotic stir-fry and deep-fried spiced vegetable patties.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Peri Peri BBQ / Bhuna Murgh Tikka', price: '₹349', desc: 'Spicy African Peri Peri and classic roasted chicken tikka.', isVeg: false, isNonVeg: true, isSpicy: true, isPopular: true },
    { title: 'Coastal Fish / Chilli Garlic Prawns', price: '₹429', desc: 'Fresh coastal fish and sizzling prawns in garlic sauce.', isVeg: false, isNonVeg: true, isSpicy: true },
    { title: 'Mutton Sheek Kebab / Wings', price: '₹489', desc: 'Minced lamb skewers and sweet glazed honey chicken wings.', isVeg: false, isNonVeg: true, isSpicy: true, isPopular: true },
    { title: 'Golden Fried Prawns', price: '₹449', desc: 'Deep-fried premium prawns with a crispy golden coating.', isVeg: false, isNonVeg: true, isSpicy: false },
    { title: 'Ragda Chaat / Pani Puri / Dahi Puri', price: '₹129', desc: 'Authentic Indian street food specials.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'French Fry / Popcorn / Dips', price: '₹119', desc: 'Crispy sides served with Mint and Garlic Mayo dips.', isVeg: true, isNonVeg: false, isSpicy: false },
  ],
  soupsSalads: [
    { title: 'Green / Corn & Bellpepper Salad', price: '₹159', desc: 'Fresh garden greens and sweet corn with crunchy bell peppers.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Mix Fruit Chaat / Veg Coleslaw', price: '₹179', desc: 'Seasonal fruit mix and creamy vegetable slaw.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Kachumber / Roasted Chicken Salad', price: '₹229', desc: 'Diced veggie salad and tender chicken strips.', isVeg: true, isNonVeg: true, isSpicy: false },
    { title: 'Curd Rice / Pickle / Papad', price: '₹129', desc: 'Traditional accompaniments and cooling yogurt rice.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Masala / Plain / Onion Dosa', price: '₹189', desc: 'Classic Indian rice and lentil savory crepes.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Chocolate / Mushroom Dosa', price: '₹199', desc: 'Sweet and savory innovative dosa options.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Paneer / Mix Veg Dosa / Paniyaram', price: '₹219', desc: 'Stuffed Dosas and savory rice-batter balls.', isVeg: true, isNonVeg: false, isSpicy: false },
  ],
  mains: [
    { title: 'Kadai Paneer / Mix Veg Khorma', price: '₹289', desc: 'Cottage cheese and assorted vegetables in rich gravies.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Aloo Gobi Shimla Mirch', price: '₹249', desc: 'Potato, cauliflower and capsicum dry fry.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Veg Biryani / Manchurian / Rice', price: '₹269', desc: 'Flavorful rice and Indo-Chinese vegetable specials.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Rasam / Sambar / Chilli Garlic Noodles', price: '₹199', desc: 'Traditional South Indian broths and spicy noodles.', isVeg: true, isNonVeg: false, isSpicy: true },
    { title: 'Chicken Biryani / Mutton Chettinad', price: '₹389', desc: 'Aromatic chicken rice and spicy authentic mutton curry.', isVeg: false, isNonVeg: true, isSpicy: true, isPopular: true },
    { title: 'Butter Chicken / Egg Pepper Masala', price: '₹349', desc: 'Creamy tomato chicken and spicy peppered eggs.', isVeg: false, isNonVeg: true, isSpicy: true },
    { title: 'Madras Fish Curry / Fried Rice', price: '₹399', desc: 'Traditional fish curry and classic chicken fried rice.', isVeg: false, isNonVeg: true, isSpicy: true },
    { title: 'Plain / Butter / Garlic Naan', price: '₹60', desc: 'Freshly baked tandoori breads.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Butter / Plain Roti', price: '₹45', desc: 'Whole wheat flatbreads cooked in clay oven.', isVeg: true, isNonVeg: false, isSpicy: false },
  ],
  desserts: [
    { title: 'Angoori Gulab Jamun / Hot Jalebi', price: '₹149', desc: 'Mini syrup dumplings and crispy saffron whirls.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Malpua / Paan Shot', price: '₹169', desc: 'Sweet pancakes and refreshing betel leaf liquid treat.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Fruit Custard / Swiss Roll', price: '₹159', desc: 'Creamy vanilla fruit pudding and light cream-filled sponge.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Mango Cheese Cake / Brownie', price: '₹189', desc: 'Tropical cheesecake and rich fudgy chocolate squares.', isVeg: true, isNonVeg: false, isSpicy: false, isPopular: true },
    { title: 'Celebration / Strawberry Pastry', price: '₹179', desc: 'Signature Smoke Hub cakes and fruity cream pastries.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Fruit Jelly / Choco Balls', price: '₹129', desc: 'Sweet gelatin treats and rich chocolate truffles.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Artisan Ice Cream Platter', price: '₹149', desc: 'Chocolate, Strawberry, Butter Scotch, Vanilla with strands & nuts.', isVeg: true, isNonVeg: false, isSpicy: false },
  ],
  liveDesserts: [
    { title: 'Freshly Baked Waffles', price: '₹179', desc: 'Warm waffles made live on the counter with honey and syrup.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Hot Donuts', price: '₹179', desc: 'Freshly fried donuts glazed with chocolate or sugar.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Cold Stone - Kulfi Rolls', price: '₹199', desc: 'Indulgent traditional ice cream rolls made live on cold stone.', isVeg: true, isNonVeg: false, isSpicy: false, isPopular: true },
  ],
  liveCounter: [
    { title: 'Exotic Sea Food (Octopus/Squid/Prawns)', price: '₹549', desc: 'Medley of premium seafood in Asian Black Pepper Sauce.', isVeg: false, isNonVeg: true, isSpicy: true, isPopular: true },
    { title: 'Smoke Hub Dancing BBQ Chicken', price: '₹389', desc: 'Active grill chicken tossed in our signature sauce.', isVeg: false, isNonVeg: true, isSpicy: true },
    { title: 'Pasta In Bechamel / Arrabbiata', price: '₹299', desc: 'Creamy white or spicy red sauce pasta made live (Veg/Chicken).', isVeg: true, isNonVeg: true, isSpicy: true },
    { title: 'Veg / BBQ Chicken Pizza', price: '₹329', desc: 'Freshly baked pizzas with assorted toppings.', isVeg: true, isNonVeg: true, isSpicy: true },
    { title: 'Wish Grill (Custom Veg & Spices)', price: '₹249', desc: 'Choose your exotic veggies and sauces for a live grill.', isVeg: true, isNonVeg: false, isSpicy: false },
    { title: 'Chicken Keema / Sea Food Dosa', price: '₹319', desc: 'Premium non-veg stuffed South Indian crepes.', isVeg: false, isNonVeg: true, isSpicy: true },
    { title: 'Sunday Special: Litchi Malai Kebab', price: '₹499', desc: 'Our signature weekend masterpiece.', isVeg: true, isNonVeg: false, isSpicy: false, isPopular: true },
  ]
};

// Premium Classic Dotted Menu Item Component
const ClassicDottedMenuItem = ({ title, desc, price, isVeg, isNonVeg, isSpicy, isPopular }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="menu-item-container mb-4"
    >
      <div className="d-flex align-items-baseline justify-content-between mb-2">
        <div className="d-flex align-items-center gap-2" style={{ flexGrow: 1, overflow: 'hidden' }}>
          
          {/* Authentic Green/Red Dot Culinary Marker */}
          <div 
            style={{
              width: '14px',
              height: '14px',
              border: `2.5px solid ${isVeg && !isNonVeg ? '#2d8a4e' : '#c93b3b'}`,
              borderRadius: '3px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
            title={isVeg && !isNonVeg ? 'Vegetarian' : 'Contains Non-Veg'}
          >
            <div 
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                backgroundColor: isVeg && !isNonVeg ? '#2d8a4e' : '#c93b3b'
              }}
            />
          </div>

          <h5 
            style={{ 
              color: 'var(--accent-color)', 
              fontFamily: 'var(--font-heading)', 
              fontWeight: 800, 
              margin: 0, 
              fontSize: '1.15rem', 
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {title}
          </h5>

          {isSpicy && (
            <span style={{ fontSize: '0.9rem', flexShrink: 0, marginLeft: '4px' }} title="Spicy">🔥</span>
          )}

          {isPopular && (
            <span 
              style={{ 
                fontSize: '0.65rem', 
                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                color: '#000',
                padding: '2px 6px',
                borderRadius: '4px',
                fontWeight: 800,
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                marginLeft: '6px',
                flexShrink: 0
              }}
            >
              ⭐ VIP
            </span>
          )}
          
          {/* Classic dotted connecting trace */}
          <div style={{ flexGrow: 1, borderBottom: '2px dotted var(--border-glow)', margin: '0 12px', position: 'relative', top: '-4px' }}></div>
        </div>

        {/* High-Contrast Price Tag */}
        <span 
          style={{ 
            flexShrink: 0, 
            color: 'var(--text-main)', 
            fontWeight: 900, 
            fontSize: '1.1rem', 
            letterSpacing: '1px',
            fontFamily: 'var(--font-heading)'
          }}
        >
          {price}
        </span>
      </div>

      {/* Description text perfectly indented with title text */}
      <p 
        style={{ 
          color: 'var(--text-sub)', 
          fontSize: '0.92rem', 
          lineHeight: 1.5, 
          margin: 0, 
          paddingLeft: '22px',
          maxWidth: '94%',
          fontWeight: 400
        }}
      >
        {desc}
      </p>
    </motion.div>
  );
};

// Collapsible Glassmorphic Accordion Section Component (Collapsible Layout Mode)
const AccordionSection = ({ cat }) => {
  const [isOpen, setIsOpen] = useState(true);

  if (cat.items.length === 0) return null;

  return (
    <div 
      style={{ 
        background: 'var(--bg-secondary)', 
        border: '1px solid var(--border-glow)', 
        borderRadius: '16px', 
        marginBottom: '20px',
        boxShadow: 'var(--card-shadow)',
        overflow: 'hidden'
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: 'var(--text-main)',
          fontFamily: 'var(--font-heading)',
          fontWeight: 900,
          fontSize: '1.25rem',
          textAlign: 'left',
          cursor: 'pointer'
        }}
      >
        <span className="d-flex align-items-center gap-2">
          {cat.label} 
          <span style={{ fontSize: '0.72rem', background: 'var(--bg-primary)', color: 'var(--text-sub)', padding: '2px 8px', borderRadius: '10px', fontWeight: 800 }}>
            {cat.items.length} Items
          </span>
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', transition: 'transform 0.3s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          ▼
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div style={{ padding: '24px', borderTop: '1px solid var(--border-glow)', background: 'var(--bg-primary)' }}>
              <Row className="g-3">
                {cat.items.map((item, idx) => (
                  <Col md={6} sm={12} key={idx}>
                    <ClassicDottedMenuItem {...item} />
                  </Col>
                ))}
              </Row>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [layoutStyle, setLayoutStyle] = useState('sidebar'); // 'sidebar', 'accordion', 'carousel'

  // Grouped display configurations
  const displayCategories = useMemo(() => [
    { key: 'appetizers', label: '🍢 Starters', icon: '🍢', desc: 'Sizzling Tikka & Kebabs', items: menuData.appetizers },
    { key: 'soupsSalads', label: '🥣 Soups & Salads', icon: '🥣', desc: 'Fresh greens & warm broths', items: menuData.soupsSalads },
    { key: 'mains', label: '🍲 Main Course', icon: '🍲', desc: 'Rich curries & tandoori breads', items: menuData.mains },
    { 
      key: 'desserts', 
      label: '🍰 Desserts', 
      icon: '🍰',
      desc: 'Waffles, cheesecakes & kulfi rolls',
      items: [...menuData.desserts, ...menuData.liveDesserts] 
    },
    { key: 'liveCounter', label: '🔥 Live Counter', icon: '🔥', desc: 'Octopus, dancing BBQ & live pasta', items: menuData.liveCounter }
  ], []);

  // Compute counts for tab counters dynamically
  const getTabCount = (catKey) => {
    let baseList = [];
    if (catKey === 'all') {
      displayCategories.forEach(cat => baseList.push(...cat.items));
    } else {
      const found = displayCategories.find(c => c.key === catKey);
      if (found) baseList = found.items;
    }
    return baseList.length;
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-main)', minHeight: '100vh' }}>
      <style>{customStyles}</style>

      {/* 1. Compact Premium Hero Header Band */}
      <section
        style={{
          backgroundImage: `var(--hero-overlay), url('/hd_sizzling_grill.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '18vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          borderBottom: '2px solid var(--border-glow)',
          padding: '20px 0'
        }}
      >
        <ScrollReveal direction="up" delay={0.1}>
          <span style={{ color: 'var(--accent-color)', letterSpacing: '3px', fontWeight: 850, textTransform: 'uppercase', display: 'block', marginBottom: '6px', fontSize: '0.8rem' }}>
            The Smokehouse Experience
          </span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 900, textShadow: '0 5px 15px rgba(0,0,0,0.4)', margin: 0 }}>
            THE GRAND <span className="premium-glow-text" style={{ fontSize: '1.1em' }}>Menu</span>
          </h1>
        </ScrollReveal>
      </section>

      {/* 2. Main Layout Container */}
      <section style={{ padding: '35px 0', backgroundColor: 'var(--bg-primary)' }}>
        <Container>
          
          {/* Header Dashboard Filters */}
          <Row className="g-3 mb-4 align-items-center justify-content-end">
            {/* Layout Style Switcher (3 Dynamic Options) */}
            <Col lg={4} md={12} className="d-flex justify-content-end gap-2 flex-wrap align-items-center">
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-heading)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-sub)' }}>
                Layout Style:
              </span>
              <select 
                value={layoutStyle}
                onChange={(e) => setLayoutStyle(e.target.value)}
                style={{
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-main)',
                  border: '1px solid var(--border-glow)',
                  padding: '6px 16px',
                  borderRadius: '30px',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="sidebar">📖 Sidebar List</option>
                <option value="carousel">🍔 Visual App Carousel</option>
                <option value="accordion">📂 Collapsible Accordion</option>
              </select>
            </Col>
          </Row>

          {/* RENDER STYLE A: Classic Left-Sidebar category Navigation */}
          {layoutStyle === 'sidebar' && (
            <Row className="g-4">
              <Col lg={3} className="d-none d-lg-block">
                <div className="menu-sidebar">
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '0.92rem', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-main)', marginBottom: '18px', paddingBottom: '10px', borderBottom: '1px solid var(--border-glow)' }}>
                    📖 Categories
                  </h5>
                  <button 
                    className={`sidebar-btn ${activeCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveCategory('all')}
                  >
                    <span>🌟 All Courses</span>
                    <span className="badge-count">{getTabCount('all')}</span>
                  </button>
                  {displayCategories.map(cat => (
                    <button 
                      key={cat.key}
                      className={`sidebar-btn ${activeCategory === cat.key ? 'active' : ''}`}
                      onClick={() => setActiveCategory(cat.key)}
                    >
                      <span>{cat.label}</span>
                      <span className="badge-count">{getTabCount(cat.key)}</span>
                    </button>
                  ))}
                </div>
              </Col>
              
              <Col lg={9} md={12}>
                {/* Mobile Tabs */}
                <div className="d-lg-none">
                  <div className="category-scroll-container">
                    <button 
                      className={`category-tab-btn ${activeCategory === 'all' ? 'active' : ''}`}
                      onClick={() => setActiveCategory('all')}
                    >
                      🌟 All <span className="badge-count">{getTabCount('all')}</span>
                    </button>
                    {displayCategories.map(cat => (
                      <button 
                        key={cat.key}
                        className={`category-tab-btn ${activeCategory === cat.key ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat.key)}
                      >
                        {cat.label.split(' ')[0]} {cat.label.substring(cat.label.indexOf(' ') + 1)}
                        <span className="badge-count">{getTabCount(cat.key)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ minHeight: '400px' }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCategory}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {displayCategories.map(cat => {
                        if (activeCategory !== 'all' && activeCategory !== cat.key) return null;
                        return (
                          <div key={cat.key} className="mb-5 pb-2">
                            <div className="d-flex align-items-center mb-4 pb-2 border-bottom" style={{ borderColor: 'var(--border-glow)' }}>
                              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 900, color: 'var(--accent-color)', margin: 0, textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                                {cat.label}
                              </h4>
                              <span style={{ color: 'var(--text-sub)', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginLeft: 'auto' }}>
                                {cat.items.length} Items
                              </span>
                            </div>
                            <Row className="g-3">
                              {cat.items.map((item, idx) => (
                                <Col md={6} sm={12} key={idx}>
                                  <ClassicDottedMenuItem {...item} />
                                </Col>
                              ))}
                            </Row>
                          </div>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </Col>
            </Row>
          )}

          {/* RENDER STYLE B: Visual App category Carousel (Swipe/Scroll thumbnails) */}
          {layoutStyle === 'carousel' && (
            <div style={{ minHeight: '400px' }}>
              <div className="visual-carousel-container">
                <div 
                  className={`visual-carousel-card ${activeCategory === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveCategory('all')}
                >
                  <div className="visual-circle">🌟</div>
                  <span className="visual-label">All Courses</span>
                </div>
                {displayCategories.map(cat => (
                  <div 
                    key={cat.key}
                    className={`visual-carousel-card ${activeCategory === cat.key ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat.key)}
                  >
                    <div className="visual-circle">{cat.icon}</div>
                    <span className="visual-label">{cat.label.substring(cat.label.indexOf(' ') + 1)}</span>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                >
                  {displayCategories.map(cat => {
                    if (activeCategory !== 'all' && activeCategory !== cat.key) return null;
                    return (
                      <div key={cat.key} className="mb-5 pb-2">
                        <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 900, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid var(--border-glow)', paddingBottom: '10px', marginBottom: '25px' }}>
                          {cat.label}
                        </h4>
                        <Row className="g-3">
                          {cat.items.map((item, idx) => (
                            <Col md={6} sm={12} key={idx}>
                              <ClassicDottedMenuItem {...item} />
                            </Col>
                          ))}
                        </Row>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* RENDER STYLE C: Collapsible glassmorphic accordion sections */}
          {layoutStyle === 'accordion' && (
            <div style={{ minHeight: '400px' }}>
              {displayCategories.map(cat => (
                <AccordionSection 
                  key={cat.key}
                  cat={cat}
                  dietFilter={dietFilter}
                  spicyOnly={spicyOnly}
                  searchQuery={searchQuery}
                />
              ))}
            </div>
          )}

        </Container>
      </section>

    </div>
  );
};

export default MenuPage;
