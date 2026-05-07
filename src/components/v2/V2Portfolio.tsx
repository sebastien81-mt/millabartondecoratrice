import React from 'react';
import './V2Portfolio.css';

const projects = [
  { id: 1, title: "Lounge Élégant", image: "/assets/v2_collection_1.png" },
  { id: 2, title: "Salle à manger", image: "/assets/v2_collection_2.png" },
  { id: 3, title: "Bureau Premium", image: "/assets/v2_collection_3.png" },
];

export const V2Portfolio: React.FC = () => {
  return (
    <section id="projets" className="v2-portfolio v2-section-dark">
      <div className="container">
        <div className="v2-portfolio-header">
          <h2>Notre collection</h2>
          <a href="#contact" className="v2-pill-btn v2-pill-btn-outline">
            Voir tous les projets
          </a>
        </div>
        
        <div className="v2-carousel fade-up delay-200">
          {projects.map((project, index) => (
            <div key={project.id} className={`v2-carousel-item ${index === 1 ? 'featured' : ''}`}>
              <img src={project.image} alt={project.title} className="v2-rounded-image" />
              <div className="v2-carousel-info">
                <h3>{project.title}</h3>
                <span>Sur mesure</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
