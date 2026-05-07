import React from 'react';
import { Phone, MessageCircle, Instagram, ArrowRight } from 'lucide-react';
import { QuoteForm } from '../QuoteForm';
import './V2ProcessAndContact.css';

export const V2ProcessAndContact: React.FC = () => {
  return (
    <section id="contact" className="v2-process-contact v2-section-light">
      <div className="container">
        
        {/* Process List Section matches Atelier's list design */}
        <div className="v2-process-layout">
          <div className="v2-process-title">
            <h2 className="v2-text-massive" style={{fontSize: 'clamp(2.5rem, 5vw, 4rem)'}}>
              Notre<br/>Accompagnement
            </h2>
            <p className="mt-4">
              De la première rencontre à la remise des clés, un processus clair, transparent et sans surprise.
            </p>
          </div>
          
          <div className="v2-process-list">
            <div className="v2-process-item">
              <span className="v2-process-number">01</span>
              <div className="v2-process-info">
                <h3>Découverte & évaluation</h3>
                <p>Évaluation de l'espace et définition des grandes lignes du projet.</p>
              </div>
              <ArrowRight className="v2-process-icon" />
            </div>
            <div className="v2-process-item active">
              <span className="v2-process-number">02</span>
              <div className="v2-process-info">
                <h3>Conception & maquettes 3D</h3>
                <p>Plans détaillés, visualisations 3D photo-réalistes et matériaux.</p>
              </div>
              <ArrowRight className="v2-process-icon" />
            </div>
            <div className="v2-process-item">
              <span className="v2-process-number">03</span>
              <div className="v2-process-info">
                <h3>Réalisation & suivi</h3>
                <p>Supervision de l'intégralité du chantier, respect des délais et budget.</p>
              </div>
              <ArrowRight className="v2-process-icon" />
            </div>
          </div>
        </div>

        {/* Contact Form & Massive Footer */}
        <div className="v2-contact-grid mt-8">
          <div className="v2-contact-form-container">
            <h3 style={{marginBottom: '2rem', fontSize: '2rem'}}>Demander un devis</h3>
            <QuoteForm />
          </div>
          
          <div className="v2-footer-content">
             <div className="v2-contact-links">
               <a href="tel:0664025668" className="v2-link">
                 <Phone size={20} /> 06 64 02 56 68
               </a>
               <a href="https://wa.me/33664025668" target="_blank" rel="noreferrer" className="v2-link">
                 <MessageCircle size={20} /> WhatsApp
               </a>
               <a href="https://www.instagram.com/millabarton/" target="_blank" rel="noreferrer" className="v2-link">
                 <Instagram size={20} /> Instagram
               </a>
             </div>
             <p className="v2-footer-address">
               Neuilly-sur-Seine<br/>Île-de-France
             </p>
          </div>
        </div>

        <div className="v2-massive-footer">
          <h1 className="v2-text-massive">Milla Barton</h1>
        </div>
        
      </div>
    </section>
  );
};
