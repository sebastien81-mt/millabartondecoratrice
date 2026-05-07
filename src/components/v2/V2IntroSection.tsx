import React from 'react';
import './V2IntroSection.css';

export const V2IntroSection: React.FC = () => {
  return (
    <section className="v2-intro v2-section-dark section">
      <div className="container">
        <div className="v2-intro-grid">
          <div className="v2-intro-img-wrapper fade-up">
             <img src="/assets/v2_collection_1.png" alt="Interior Architecture" className="v2-rounded-image" />
          </div>
          <div className="v2-intro-content fade-up delay-100">
            <h2 className="v2-text-massive">
              Milla Barton crée des intérieurs intemporels, pensés pour votre confort absolu.
            </h2>
            <div className="v2-intro-actions">
              <a href="#processus" className="v2-pill-btn v2-pill-btn-outline">
                En savoir plus
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
