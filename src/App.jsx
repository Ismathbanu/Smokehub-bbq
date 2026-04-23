import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navbar';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';
import LocationsPage from './pages/LocationsPage';
import OffersPage from './pages/OffersPage';
import CorporatePage from './pages/CorporatePage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import ReservationsPage from './pages/ReservationsPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [theme, setTheme] = React.useState('theme-light');

  return (
    <Router>
      <div className={theme}>
        <ScrollToTop />
        <Navigation />
        <div className="page-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/corporate" element={<CorporatePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/reservations" element={<ReservationsPage />} />
          </Routes>
        </div>
        <Footer />
        <ThemeSwitcher currentTheme={theme} setTheme={setTheme} />
      </div>
    </Router>
  );
}

export default App;
