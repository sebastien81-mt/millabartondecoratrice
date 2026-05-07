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
              Architecture<br/>
              <span className="v2-hero-overlap">
                <img src="/assets/v2_hero_chair.png" alt="Interior chair" className="v2-hero-floating-img" />
                d'intérieur
              </span>
            </h1>
          </div>
          
          <div className="v2-hero-sidebar">
            <p>
              Découvrez des créations de mobilier et des aménagements premium conçus pour élever votre intérieur avec style, confort et durabilité.
            </p>
            <a href="#projets" className="v2-pill-btn">
              Voir la Collection <ArrowRight size={18} />
            </a>
            
            <div className="v2-hero-stats mt-8">
              <div className="v2-stat-item">
                <strong>+10 ans</strong>
                <span>d'expérience parisienne</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
