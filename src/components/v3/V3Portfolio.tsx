import React from 'react';
import './V3Portfolio.css';

const projects = [
  { id: 1, title: "Textiles & Ambiances", image: "/assets/v3_port_1.png", location: "Appartement Haussmannien" },
  { id: 2, title: "Curation d'Art", image: "/assets/v3_port_2.png", location: "Maison de Ville" },
  { id: 3, title: "Luminaires & Détails", image: "/assets/v3_port_3.png", location: "Loft Contemporain" },
];

export const V3Portfolio: React.FC = () => {
  return (
    <section id="realisations" className="v3-portfolio section">
      <div className="container">
        <div className="v3-portfolio-header fade-up">
          <h2 className="v3-text-massive" style={{fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem'}}>
            L'art du détail
          </h2>
          <p style={{ color: 'var(--v3-text-muted)', maxWidth: '600px', fontSize: '1.1rem' }}>
            Chaque projet est une exploration de matières, de couleurs et de lumières pour créer une atmosphère unique et harmonieuse.
          </p>
        </div>
        
        <div className="v3-portfolio-grid fade-up delay-200">
          {projects.map((project) => (
            <div key={project.id} className="v3-portfolio-item">
              <div className="v3-portfolio-img-wrapper">
                <img src={project.image} alt={project.title} className="v3-portfolio-img" />
              </div>
              <div className="v3-portfolio-info">
                <h3>{project.title}</h3>
                <p>{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
