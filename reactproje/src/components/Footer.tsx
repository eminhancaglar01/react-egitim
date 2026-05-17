import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} React+TSX Mühendislik Eğitim Portalı</p>
        <p className="footer-sub">Tip güvenliği, bileşen mimarisi ve hooks temelleri için öğretici çalışma alanı.</p>
      </div>
    </footer>
  );
};

export default Footer;
