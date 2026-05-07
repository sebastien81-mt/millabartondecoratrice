import React from 'react';
import './Testimonials.css';

const reviews = [
  {
    id: 1,
    name: "Sophie L.",
    text: "Je recommande vivement Milla ! Elle a fait un travail formidable en créant un design magnifique. Douée pour le design et la couleur, elle a travaillé avec mon budget et conçu un résultat parfait."
  },
  {
    id: 2,
    name: "Marc & Diane",
    text: "Nous sommes très reconnaissants d'avoir trouvé Milla. Ce fut un réel plaisir de travailler avec elle. Elle a su contourner toutes les difficultés de notre maison pour la réinventer totalement."
  },
  {
    id: 3,
    name: "Thomas D.",
    text: "Son talent et son sens aigu de l'esthétique ont métamorphosé mon appartement haussmannien. Je ne pourrais être plus satisfait du résultat haut de gamme."
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="temoignages" className="section testimonials">
      <div className="container">
        <h2 className="text-h2 text-center">La parole à nos clients</h2>
        <p className="text-body-large text-center desc">
          Avis vérifiés de nos clients en Île-de-France.
        </p>
        
        <div className="reviews-grid fade-up">
          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="stars">★★★★★</div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-author">— {review.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
