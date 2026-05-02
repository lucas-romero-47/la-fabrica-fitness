import React, { useState, useEffect } from 'react';
import { getWhatsAppLink } from '../../constants/links';

const FloatingElements = () => {
  const [showScroll, setShowScroll] = useState(false);
  const [showCookie, setShowCookie] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const acceptCookies = () => {
    setShowCookie(false);
  };

  return (
    <>
      <a
        href={getWhatsAppLink()}
        className="whatsapp-float"
        id="whatsappFloat"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        title="Hablá con nosotros por WhatsApp"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      <button
        className={`scroll-top-btn ${showScroll ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Volver arriba"
        title="Volver arriba"
      >
        <i className="fa-solid fa-chevron-up"></i>
      </button>

      {showCookie && (
        <div className="cookie-banner reveal active" style={{ bottom: '1rem', opacity: 1, visibility: 'visible', transform: 'translateY(0)' }} role="alert">
          <p>Usamos cookies para mejorar tu experiencia. Al navegar aceptás nuestra <a href="#" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>política de privacidad</a>.</p>
          <button className="btn btn-primary btn-sm" onClick={acceptCookies}>Aceptar</button>
        </div>
      )}
    </>
  );
};

export default FloatingElements;
