import React from 'react';
import { Phone, MessageCircle, Camera, ArrowRight, MapPin } from 'lucide-react';
import { QuoteForm } from '../QuoteForm';
import './V2ProcessAndContact.css';

export const V2ProcessAndContact: React.FC = () => {
  return (
    <>
      <section id="processus" className="v2-process-section v2-section-dark">
        <div className="container">
          
          {/* Process List Section */}
          <div className="v2-process-layout">
            <div className="v2-process-title">
              <h2 className="v2-text-massive" style={{fontSize: 'clamp(2.5rem, 5vw, 4rem)'}}>
                Notre<br/>Accompagnement
              </h2>
              <p style={{ marginTop: '2.5rem' }}>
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
              </div>
              <div className="v2-process-item">
                <span className="v2-process-number">02</span>
                <div className="v2-process-info">
                  <h3>Conception & maquettes 3D</h3>
                  <p>Plans détaillés, visualisations 3D photo-réalistes et matériaux.</p>
                </div>
              </div>
              <div className="v2-process-item">
                <span className="v2-process-number">03</span>
                <div className="v2-process-info">
                  <h3>Réalisation & suivi</h3>
                  <p>Supervision de l'intégralité du chantier, respect des délais et budget.</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      <section className="v2-contact-section v2-section-light">
        <div className="container">
          <div className="v2-contact-header" style={{ marginBottom: '4rem' }}>
            <h2 className="v2-text-massive" style={{fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '1rem'}}>
              Prêt(e) à transformer votre intérieur ?
            </h2>
            <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px'}}>
              Contactez-nous directement ou remplissez le formulaire pour obtenir une estimation personnalisée sous 24h.
            </p>
          </div>

          {/* Contact Form & Links */}
          <div className="v2-contact-grid">
            <div className="v2-footer-content">
               <div className="v2-contact-methods">
                 <div className="v2-contact-method">
                   <div className="v2-method-icon"><Phone size={20} /></div>
                   <div className="v2-method-text">
                     <span className="v2-method-label">TÉLÉPHONE</span>
                     <a href="tel:0664025668" className="v2-method-value">06 64 02 56 68</a>
                   </div>
                 </div>
                 
                 <div className="v2-contact-method">
                   <div className="v2-method-icon"><MessageCircle size={20} /></div>
                   <div className="v2-method-text">
                     <span className="v2-method-label">WHATSAPP</span>
                     <a href="https://wa.me/33664025668" target="_blank" rel="noreferrer" className="v2-method-value">Message direct</a>
                   </div>
                 </div>

                 <div className="v2-contact-method">
                   <div className="v2-method-icon"><MapPin size={20} /></div>
                   <div className="v2-method-text">
                     <span className="v2-method-label">BUREAU</span>
                     <span className="v2-method-value">Neuilly-sur-Seine, Île-de-France</span>
                   </div>
                 </div>
                 
                 <div className="v2-contact-method">
                   <div className="v2-method-icon"><Camera size={20} /></div>
                   <div className="v2-method-text">
                     <span className="v2-method-label">INSTAGRAM</span>
                     <a href="https://www.instagram.com/millabarton/" target="_blank" rel="noreferrer" className="v2-method-value">@millabarton</a>
                   </div>
                 </div>
               </div>
            </div>

            <div id="contact" className="v2-contact-form-container">
              <QuoteForm />
            </div>
          </div>

          <div className="v2-standard-footer">
            <p>© 2026 Milla Barton Design — Architecte d'intérieur à Paris. Tous droits réservés.</p>
          </div>
          
        </div>
      </section>
    </>
  );
};
