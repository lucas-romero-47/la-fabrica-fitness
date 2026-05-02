import React from 'react';
import { getWhatsAppLink } from '../../constants/links';

const Hero = () => {
  return (
    <section className="hero section" id="hero">
      <div className="hero-background">
        <img src="/images/hero/musculacion.webp" alt="Interior del gimnasio La Fábrica Fitness con equipamiento profesional" width="1920" height="1080" loading="eager" fetchPriority="high" />
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title heading-display">
            Construí <span className="accent">Tu Mejor</span> Versión
          </h1>
          <p className="hero-subtitle">
            Funcional, cross, calistenia y musculación en un ambiente industrial premium.
            Profesores dedicados, comunidad real y horarios que se adaptan a vos.
          </p>
          <div className="hero-ctas">
            <a href={getWhatsAppLink('servicios')} className="btn btn-primary btn-lg" id="heroCTAPrimary" target="_blank" rel="noopener noreferrer">
              <i className="fa-solid fa-dumbbell"></i> Empezá Hoy
            </a>
            <a href="#planes" className="btn btn-secondary btn-lg" id="heroCTASecondary">
              Ver Planes
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper reveal-right">
          <img src="/images/brand/logo.webp" alt="La Fábrica Fitness" width="500" height="500" loading="eager" />
        </div>
      </div>
      <div className="scroll-indicator" aria-hidden="true">
        <span>Scrolleá</span>
        <i className="fa-solid fa-chevron-down"></i>
      </div>
    </section>
  );
};

export default Hero;
