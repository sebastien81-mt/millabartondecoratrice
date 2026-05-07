import React from 'react';
import './PortfolioGallery.css';

const projects = [
  {
    id: 1,
    title: "Cuisine Sombre",
    location: "Paris 16ème",
    image: "/assets/modern_dark_kitchen.png"
  },
  {
    id: 2,
    title: "Chambre Élégante",
    location: "Neuilly-sur-Seine",
    image: "/assets/elegant_bedroom.png"
  },
  {
    id: 3,
    title: "Salle de Bain Minimaliste",
    location: "Paris 8ème",
    image: "/assets/minimalist_bathroom.png"
  }
];

export const PortfolioGallery: React.FC = () => {
  return (
    <section id="projets" className="section portfolio">
      <div className="container">
        <div className="section-header">
          <h2 className="text-h2">Nos dernières réalisations</h2>
          <p className="text-body-large">
            Chaque projet est unique. Découvrez quelques-unes de nos transformations récentes à Paris et en Île-de-France.
          </p>
        </div>
        
        <div className="gallery-grid">
          {projects.map((project) => (
            <div key={project.id} className="gallery-item group fade-up">
              <div className="image-wrapper">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="overlay"></div>
              </div>
              <div className="project-info">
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
