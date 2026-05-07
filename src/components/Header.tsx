import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container container">
        <div className="logo">
          <a href="#">MILLA BARTON</a>
        </div>
        
        <nav className={`desktop-nav ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#projets" onClick={() => setMobileMenuOpen(false)}>Réalisations</a>
          <a href="#processus" onClick={() => setMobileMenuOpen(false)}>Accompagnement</a>
          <a href="#temoignages" onClick={() => setMobileMenuOpen(false)}>Avis</a>
          <a href="#contact" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>
            Devis Gratuit
          </a>
        </nav>
        
        <button 
          className="mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};
