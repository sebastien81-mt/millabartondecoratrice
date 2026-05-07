import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './V2Header.css';

export const V2Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="v2-header">
      <div className="container v2-header-container">
        <div className="v2-logo">
          <a href="#">MILLA BARTON</a>
        </div>
        
        <nav className={`v2-desktop-nav ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#projets" onClick={() => setMobileMenuOpen(false)}>Réalisations</a>
          <a href="#processus" onClick={() => setMobileMenuOpen(false)}>Accompagnement</a>
          <a href="#temoignages" onClick={() => setMobileMenuOpen(false)}>Avis</a>
          <a href="#contact" className="v2-pill-btn" onClick={() => setMobileMenuOpen(false)}>
            Devis Gratuit
          </a>
        </nav>
        
        <button 
          className="v2-mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};
