import React from 'react';
import './V3HeroSection.css';

export const V3HeroSection: React.FC = () => {
  return (
    <section className="v3-hero section">
      <div className="container">
        <div className="v3-hero-layout fade-up">
          <div className="v3-hero-content">
            <h1 className="v3-text-massive">
              Décoratrice<br/>
              <span className="v3-hero-italic">d'intérieur</span>
            </h1>
            <p className="v3-hero-subtitle delay-100">
              Transformez votre intérieur en un espace qui raconte votre histoire à travers le choix minutieux des textures, couleurs et mobiliers.
            </p>
            <div className="delay-200">
              <a href="#contact" className="v3-pill-btn">
                Parlez-moi de votre projet
              </a>
            </div>
          </div>
          
          <div className="v3-hero-image-container fade-up delay-300">
            <img src="/assets/v3_hero.png" alt="Décoration d'intérieur" className="v3-hero-img" />
            <div className="v3-hero-accent-block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
