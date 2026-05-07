import React, { useState } from 'react';
import './QuoteForm.css';

export const QuoteForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission to backend API
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success fade-up">
        <h3>Demande envoyée avec succès</h3>
        <p>Merci pour votre intérêt. Nous vous recontacterons sous 24h.</p>
      </div>
    );
  }

  return (
    <form className="quote-form fade-up" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Nom / Prénom *</label>
          <input type="text" id="name" required placeholder="Votre nom" />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Téléphone *</label>
          <input type="tel" id="phone" required placeholder="06 ..." />
        </div>
      </div>
      
      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input type="email" id="email" required placeholder="email@exemple.com" />
      </div>

      <div className="form-group">
        <label htmlFor="projectType">Type de projet</label>
        <select id="projectType">
          <option>Appartement</option>
          <option>Maison</option>
          <option>Restaurant / Commerce</option>
          <option>Bureaux</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message">Décrivez votre projet *</label>
        <textarea 
          id="message" 
          required 
          rows={4} 
          placeholder="Désir de rénovation complète, besoin de design d'intérieur..."
        ></textarea>
      </div>

      <button type="submit" className="btn btn-primary w-full">
        Obtenir mon estimation gratuite
      </button>
      <p className="form-note">Sans engagement · Réponse sous 24h · Données confidentielles</p>
    </form>
  );
};
