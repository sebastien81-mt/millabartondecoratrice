import React from 'react';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img 
          src="/assets/hero_living_room.png" 
          alt="Luxury Parisian Living Room" 
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text fade-up">
          <h1 className="text-h1 title">Architecture<br/>d'Intérieur</h1>
          <p className="text-body-large desc">
            Transformez votre appartement, maison, bureau ou restaurant parisien en un espace d'exception qui vous ressemble véritablement.
          </p>
          
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Demander un devis <ArrowRight size={18} />
            </a>
            <div className="hero-contact-links">
              <a href="tel:+33664025668" className="btn btn-outline icon-btn">
                <Phone size={20} />
              </a>
              <a href="https://wa.me/33664025668" target="_blank" rel="noreferrer" className="btn btn-outline icon-btn">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};
