import React from 'react';
import './V2Testimonials.css';

const reviews = [
  {
    id: 1,
    name: "Sophie L.",
    title: "Paris 8ème",
    text: "Je recommande vivement Milla ! Elle a fait un travail formidable en créant un design magnifique. Douée pour le design et la couleur, elle a travaillé avec mon budget et conçu un résultat parfait.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Marc & Diane",
    title: "Neuilly-sur-Seine",
    text: "Nous sommes très reconnaissants d'avoir trouvé Milla. Ce fut un réel plaisir de travailler avec elle. Elle a su contourner toutes les difficultés de notre maison pour la réinventer totalement.",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Thomas D.",
    title: "Paris 16ème",
    text: "Son talent et son sens aigu de l'esthétique ont métamorphosé mon appartement haussmannien. Je ne pourrais être plus satisfait du résultat haut de gamme.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
];

export const V2Testimonials: React.FC = () => {
  return (
    <section id="temoignages" className="v2-testimonials v2-section-light section">
      <div className="container">
        <div className="v2-testimonials-header fade-up">
           <h2 className="v2-text-massive" style={{fontSize: 'clamp(2.5rem, 5vw, 4rem)'}}>La parole à nos clients</h2>
           <p className="v2-testimonials-subtitle">Avis vérifiés de nos clients en Île-de-France.</p>
        </div>
        
        <div className="v2-testimonials-grid fade-up delay-200">
          {reviews.map(review => (
            <div key={review.id} className="v2-review-card-new">
              <div className="v2-quote-mark">”</div>
              <p className="v2-review-text-new">{review.text}</p>
              <div className="v2-review-author-block">
                <div className="v2-author-avatar">
                  <img src={review.image} alt={review.name} />
                </div>
                <div className="v2-author-info">
                  <strong>{review.name}</strong>
                  <span>{review.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
