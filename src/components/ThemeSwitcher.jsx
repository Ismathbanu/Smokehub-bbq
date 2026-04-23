import React from 'react';
import { FaSun, FaMoon, FaFire, FaGem, FaLeaf, FaAdjust } from 'react-icons/fa';

const ThemeSwitcher = ({ currentTheme, setTheme }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const themes = [
    { id: 'light', name: 'Light Mode', icon: <FaSun style={{color: '#FFD700'}} />, class: 'theme-light', accent: '#CC0000' },
    { id: 'dark', name: 'Dark Elite', icon: <FaMoon style={{color: '#E1E1E1'}} />, class: 'theme-dark', accent: '#FF3333' },
    { id: 'fire', name: 'Fire & Ember', icon: <FaFire style={{color: '#FF5E00'}} />, class: 'theme-fire-ember', accent: '#FF5E00' },
    { id: 'copper', name: 'Charcoal + Copper', icon: <FaGem style={{color: '#B87333'}} />, class: 'theme-charcoal-copper', accent: '#B87333' },
    { id: 'olive', name: 'Smoke + Olive', icon: <FaLeaf style={{color: '#7A9B76'}} />, class: 'theme-smoke-olive', accent: '#7A9B76' },
  ];

  return (
    <div className="theme-switcher-container" style={{
      position: 'fixed',
      right: '30px',
      bottom: '30px',
      zIndex: 10000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end'
    }}>
      {isOpen && (
        <div className="theme-options" style={{
          backgroundColor: 'var(--bg-secondary)',
          backdropFilter: 'blur(15px)',
          borderRadius: '16px',
          padding: '16px',
          marginBottom: '20px',
          boxShadow: '0 15px 50px rgba(0,0,0,0.3)',
          border: '1px solid var(--border-glow)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          animation: 'fadeInUp 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
          minWidth: '220px'
        }}>
          <p style={{ 
            color: 'var(--text-main)', 
            fontSize: '10px', 
            textTransform: 'uppercase', 
            letterSpacing: '2px', 
            marginBottom: '8px', 
            fontWeight: 800, 
            opacity: 0.7,
            paddingLeft: '10px' 
          }}>
            Luxury Themes
          </p>
          
          {themes.map(t => (
            <button
              key={t.id}
              onClick={() => { setTheme(t.class); setIsOpen(false); }}
              style={{
                background: currentTheme === t.class ? `rgba(${parseInt(t.id === 'light' ? '204' : '255')},0,0,0.08)` : 'transparent',
                border: currentTheme === t.class ? `1px solid ${t.accent}44` : '1px solid transparent',
                color: 'var(--text-main)',
                padding: '12px 18px',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                fontSize: '14px',
                transition: 'all 0.3s ease',
                textAlign: 'left',
                fontWeight: currentTheme === t.class ? 700 : 500,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-panel)'; e.currentTarget.style.transform = 'translateX(-5px)'; }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.background = currentTheme === t.class ? 'rgba(204,0,0,0.05)' : 'transparent'; 
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <span style={{ fontSize: '18px', display: 'flex' }}>{t.icon}</span>
              {t.name}
              {currentTheme === t.class && (
                <div style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: t.accent }} />
              )}
            </button>
          ))}
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '20px',
          background: 'var(--accent-color)',
          border: '2px solid rgba(255,255,255,0.1)',
          color: 'white',
          fontSize: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 12px 35px var(--border-glow)',
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          animation: 'switcherPulse 3s infinite'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)'; }}
      >
        <FaAdjust />
      </button>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes switcherPulse {
          0% { box-shadow: 0 0 0 0 rgba(204, 0, 0, 0.4); }
          70% { box-shadow: 0 0 0 20px rgba(204, 0, 0, 0); }
          100% { box-shadow: 0 0 0 0 rgba(204, 0, 0, 0); }
        }
      `}</style>
    </div>
  );
};

export default ThemeSwitcher;
