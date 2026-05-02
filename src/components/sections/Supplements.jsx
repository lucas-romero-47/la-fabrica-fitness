import React from 'react';

const Supplements = () => {
  return (
    <section className="supplements-section reveal" id="suplementos">
      <div className="supplements-background">
        <img 
          src="/images/supplements-bg.webp" 
          alt="Suplementos deportivos El Nogal" 
          width="1920" 
          height="600" 
          loading="lazy" 
        />
        <div className="supplements-overlay"></div>
      </div>
      <div className="container">
        <div className="supplements-content reveal-scale">
          <span className="section-label">Potenciá Tu Rendimiento</span>
          <h2 className="supplements-title">El Nogal Suplementos</h2>
          <p className="supplements-text">
            La mejor suplementación deportiva para alcanzar tus objetivos está en El Nogal. 
            Proteínas, creatinas, aminoácidos y todo lo que necesitás para tu recuperación y crecimiento.
          </p>
          <div className="supplements-cta">
            <a 
              href="https://elnogalsuplementos.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary btn-lg"
            >
              <i className="fa-solid fa-cart-shopping"></i> Ver Productos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Supplements;
