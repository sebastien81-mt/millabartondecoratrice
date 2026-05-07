import React from 'react';
import './V2Testimonials.css';

const reviews = [
  {
    id: 1,
    name: "Sophie L.",
    text: "Je recommande vivement Milla ! Elle a fait un travail formidable en créant un design magnifique. Douée pour le design et la couleur, elle a travaillé avec mon budget et conçu un résultat parfait.",
    avatar: "S"
  },
  {
    id: 2,
    name: "Marc & Diane",
    text: "Nous sommes très reconnaissants d'avoir trouvé Milla. Ce fut un réel plaisir de travailler avec elle. Elle a su contourner toutes les difficultés de notre maison pour la réinventer totalement.",
    avatar: "M"
  }
];

export const V2Testimonials: React.FC = () => {
  return (
    <section id="temoignages" className="v2-testimonials v2-section-light section">
      <div className="container">
        <div className="v2-testimonials-layout">
          <div className="v2-testimonials-title fade-up">
             <h2 className="v2-text-massive">What our<br/>clients say</h2>
          </div>
          
          <div className="v2-testimonials-list fade-up delay-200">
            {reviews.map(review => (
              <div key={review.id} className="v2-review-card">
                <div className="v2-quote-icon">"</div>
                <p className="v2-review-text">{review.text}</p>
                <div className="v2-review-author">
                  <div className="v2-avatar">{review.avatar}</div>
                  <div>
                    <strong>{review.name}</strong>
                    <span>Client vérifié</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
