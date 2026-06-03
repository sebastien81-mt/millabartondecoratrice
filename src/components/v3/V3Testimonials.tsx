import React from 'react';
import './V3Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: "Sophie L.",
    role: "Propriétaire, Paris 9ème",
    content: "Milla a su transformer mon appartement avec un goût exquis. Le choix des tissus, des couleurs et du mobilier a créé une atmosphère chaleureuse que je n'aurais jamais pu imaginer seule."
  },
  {
    id: 2,
    name: "Marc & Camille",
    role: "Maison de Ville, Boulogne",
    content: "Un accompagnement parfait du début à la fin. Son œil pour la décoration et l'harmonie des espaces est exceptionnel. Notre maison nous ressemble enfin."
  }
];

export const V3Testimonials: React.FC = () => {
  return (
    <section id="avis" className="v3-testimonials section">
      <div className="container">
        <h2 className="v3-text-massive v3-text-center" style={{fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '4rem'}}>
          Ce qu'ils en disent
        </h2>
        
        <div className="v3-testimonials-grid fade-up">
          {testimonials.map((t) => (
            <div key={t.id} className="v3-testimonial-card">
              <div className="v3-quote-mark">"</div>
              <p className="v3-testimonial-content">{t.content}</p>
              <div className="v3-testimonial-author">
                <h4>{t.name}</h4>
                <span>{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
