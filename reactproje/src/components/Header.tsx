import React from 'react';
import type { HeaderProps, NavItem } from '../types';

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const navItems: NavItem[] = [
    { id: 'giris', label: 'Giriş', icon: '01' },
    { id: 'tsx-temel', label: 'TSX Söz Dizimi', icon: '02' },
    { id: 'props-mimari', label: 'Props & Veri Akışı', icon: '03' },
    { id: 'hooks-state', label: 'State & Hooks', icon: '04' },
    { id: 'interaktif-test', label: 'Bilgi Testi', icon: '05' },
  ];

  return (
    <header className="main-header">
      <div className="header-container">
        <div className="logo-area">
          <span className="logo-react">React</span>
          <span className="logo-ts">TSX</span>
          <span className="logo-badge">Eğitim Platformu</span>
        </div>
        <nav className="top-nav" aria-label="Konu sekmeleri">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  className={`nav-link-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                  type="button"
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
