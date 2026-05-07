import React from 'react';
import './V2Portfolio.css';

const projects = [
  { id: 1, title: "Suite Parentale", image: "/assets/v2_collection_bedroom.png", location: "Paris 8ème" },
  { id: 2, title: "Salle à manger", image: "/assets/v2_collection_dining.png", location: "Neuilly-sur-Seine" },
  { id: 3, title: "Bureau Premium", image: "/assets/v2_collection_3.png", location: "Paris 16ème" },
];

export const V2Portfolio: React.FC = () => {
  return (
    <section id="projets" className="v2-portfolio v2-section-dark">
      <div className="container">
        <div className="v2-portfolio-header">
          <h2>Nos réalisations</h2>
        </div>
        
        <div className="v2-carousel fade-up delay-200">
          {projects.map((project, index) => (
            <div key={project.id} className="v2-carousel-item">
              <img src={project.image} alt={project.title} className="v2-rounded-image" />
              <div className="v2-carousel-info">
                <h3>{project.title}</h3>
                <span>{project.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
