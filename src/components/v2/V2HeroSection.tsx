import React from 'react';
import { ArrowRight } from 'lucide-react';
import './V2HeroSection.css';

export const V2HeroSection: React.FC = () => {
  return (
    <section className="v2-hero v2-section-light">
      <div className="container">
        <div className="v2-hero-layout fade-up">
          <div className="v2-hero-text-block">
            <h1 className="v2-text-massive">
              Architecte<br/>
              <span className="v2-hero-overlap">
                d'intérieur
              </span>
            </h1>
            
            <div className="v2-hero-sub-content">
              <p className="v2-hero-subtitle">
                Transformez votre appartement, maison, bureau ou restaurant parisien en un espace d'exception qui vous ressemble véritablement.
              </p>
              <a href="#contact" className="v2-pill-btn">
                Recevez un devis gratuit <ArrowRight size={18} />
              </a>
            </div>
          </div>
          
          <div className="v2-hero-sidebar">
            <img src="/assets/v2_hero_kitchen.jpg" alt="Modern Kitchen Interior" className="v2-hero-main-img" />
          </div>
        </div>
      </div>
    </section>
  );
};
