import React from 'react';
import './ProcessSection.css';

const steps = [
  {
    number: '01',
    title: 'Découverte & évaluation',
    description: 'Vous remplissez notre formulaire de devis. Sous 24h, nous vous recontactons pour comprendre vos besoins, évaluer l\'espace et définir les grandes lignes de votre projet.'
  },
  {
    number: '02',
    title: 'Conception & maquettes 3D',
    description: 'Création de plans détaillés, de visualisations 3D photo-réalistes et sélection minutieuse des matériaux. Vous validez progressivement chaque étape avant les travaux.'
  },
  {
    number: '03',
    title: 'Réalisation & suivi',
    description: 'Nous supervisons l\'intégralité de votre chantier pour garantir une réalisation parfaite, scrupuleusement fidèle aux plans, dans le respect absolu des délais et de votre budget.'
  }
];

export const ProcessSection: React.FC = () => {
  return (
    <section id="processus" className="section process">
      <div className="container">
        <div className="process-header">
          <h2 className="text-h2">Un accompagnement<br/>en 3 étapes</h2>
          <p className="text-body-large">
            De la première rencontre à la remise des clés, un processus clair, transparent et sans aucune surprise.
          </p>
        </div>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step fade-up">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
