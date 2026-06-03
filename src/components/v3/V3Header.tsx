import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './V3Header.css';

export const V3Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`v3-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container v3-header-container">
        <a href="#" className="v3-logo">
          MILLA BARTON
        </a>

        <nav className={`v3-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="#realisations" onClick={() => setIsMobileMenuOpen(false)}>Réalisations</a>
          <a href="#processus" onClick={() => setIsMobileMenuOpen(false)}>Accompagnement</a>
          <a href="#avis" onClick={() => setIsMobileMenuOpen(false)}>Avis</a>
          <a href="#contact" className="v3-nav-cta" onClick={() => setIsMobileMenuOpen(false)}>Devis Gratuit</a>
        </nav>

        <button className="v3-mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};
