import React from 'react';
import { QuoteForm } from './QuoteForm';
import { Phone, MessageCircle, MapPin, Camera } from 'lucide-react';
import './ContactSection.css';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-container">
        
        <div className="contact-info">
          <h2 className="text-h2">Prêt(e) à transformer votre intérieur ?</h2>
          <p className="text-body-large">
            Contactez-nous directement ou remplissez le formulaire pour obtenir une estimation personnalisée sous 24h.
          </p>
          
          <div className="contact-details">
            <a href="tel:+33664025668" className="contact-link">
              <span className="icon-wrapper"><Phone size={20} /></span>
              <div>
                <span className="label">Téléphone</span>
                <span className="value">06 64 02 56 68</span>
              </div>
            </a>
            
            <a href="https://wa.me/33664025668" target="_blank" rel="noreferrer" className="contact-link">
              <span className="icon-wrapper"><MessageCircle size={20} /></span>
              <div>
                <span className="label">WhatsApp</span>
                <span className="value">Message direct</span>
              </div>
            </a>
            
            <div className="contact-link static">
              <span className="icon-wrapper"><MapPin size={20} /></span>
              <div>
                <span className="label">Bureau</span>
                <span className="value">Neuilly-sur-Seine, Île-de-France</span>
              </div>
            </div>
            
            <a href="https://www.instagram.com/millabarton/" target="_blank" rel="noreferrer" className="contact-link">
              <span className="icon-wrapper"><Camera size={20} /></span>
              <div>
                <span className="label">Instagram</span>
                <span className="value">@millabarton</span>
              </div>
            </a>
          </div>
        </div>
        
        <div className="contact-form-wrapper">
          <QuoteForm />
        </div>
        
      </div>
      
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Milla Barton Design — Architecte d'intérieur à Paris. Tous droits réservés.</p>
        </div>
      </footer>
    </section>
  );
};
