import React from 'react';
import { Phone, MessageCircle, Camera, MapPin } from 'lucide-react';
import { QuoteForm } from '../QuoteForm';
import './V3ProcessAndContact.css';

export const V3ProcessAndContact: React.FC = () => {
  return (
    <>
      <section id="processus" className="v3-process-section section">
        <div className="container">
          <div className="v3-process-layout fade-up">
            <div className="v3-process-title">
              <h2 className="v3-text-massive" style={{fontSize: 'clamp(2.5rem, 5vw, 4rem)'}}>
                Ma démarche
              </h2>
              <p style={{ marginTop: '2.5rem', color: 'var(--v3-text-muted)' }}>
                De l'inspiration à l'installation, un accompagnement sur-mesure pour donner vie à votre intérieur.
              </p>
            </div>
            
            <div className="v3-process-list">
              <div className="v3-process-item">
                <span className="v3-process-number">01</span>
                <div className="v3-process-info">
                  <h3>Écoute & Inspiration</h3>
                  <p>Découverte de vos goûts, de votre mode de vie et création des premières planches d'ambiance.</p>
                </div>
              </div>
              <div className="v3-process-item">
                <span className="v3-process-number">02</span>
                <div className="v3-process-info">
                  <h3>Sélection & Conception</h3>
                  <p>Choix des matériaux, couleurs, mobilier et textiles pour une harmonie parfaite.</p>
                </div>
              </div>
              <div className="v3-process-item">
                <span className="v3-process-number">03</span>
                <div className="v3-process-info">
                  <h3>Installation & Styling</h3>
                  <p>Mise en place minutieuse du mobilier et décoration finale pour sublimer l'espace.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-contact-section section">
        <div className="container fade-up">
          <div className="v3-contact-header" style={{ marginBottom: '4rem' }}>
            <h2 className="v3-text-massive" style={{fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '1rem'}}>
              Prêt(e) à sublimer votre intérieur ?
            </h2>
            <p style={{color: 'var(--v3-text-muted)', fontSize: '1.1rem', maxWidth: '600px'}}>
              Contactez-moi directement ou remplissez le formulaire pour échanger sur votre projet de décoration.
            </p>
          </div>

          <div className="v3-contact-grid">
            <div className="v3-footer-content">
               <div className="v3-contact-methods">
                 <div className="v3-contact-method">
                   <div className="v3-method-icon"><Phone size={20} /></div>
                   <div className="v3-method-text">
                     <span className="v3-method-label">TÉLÉPHONE</span>
                     <a href="tel:0664025668" className="v3-method-value">06 64 02 56 68</a>
                   </div>
                 </div>
                 
                 <div className="v3-contact-method">
                   <div className="v3-method-icon"><MessageCircle size={20} /></div>
                   <div className="v3-method-text">
                     <span className="v3-method-label">WHATSAPP</span>
                     <a href="https://wa.me/33664025668" target="_blank" rel="noreferrer" className="v3-method-value">Message direct</a>
                   </div>
                 </div>

                 <div className="v3-contact-method">
                   <div className="v3-method-icon"><MapPin size={20} /></div>
                   <div className="v3-method-text">
                     <span className="v3-method-label">STUDIO</span>
                     <span className="v3-method-value">Neuilly-sur-Seine, Île-de-France</span>
                   </div>
                 </div>
                 
                 <div className="v3-contact-method">
                   <div className="v3-method-icon"><Camera size={20} /></div>
                   <div className="v3-method-text">
                     <span className="v3-method-label">INSTAGRAM</span>
                     <a href="https://www.instagram.com/millabarton/" target="_blank" rel="noreferrer" className="v3-method-value">@millabarton</a>
                   </div>
                 </div>
               </div>
            </div>

            <div id="contact" className="v3-contact-form-container">
              <QuoteForm />
            </div>
          </div>

          <div className="v3-standard-footer">
            <p>© 2026 Milla Barton Design — Décoratrice d'intérieur à Paris. Tous droits réservés.</p>
          </div>
          
        </div>
      </section>
    </>
  );
};
