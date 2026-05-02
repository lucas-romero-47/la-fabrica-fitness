import React, { useState, useEffect } from 'react';
import { getWhatsAppLink } from '../../constants/links';

const NAV_LINKS = [
  { href: '#propuesta', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#horarios', label: 'Horarios' },
  { href: '#planes', label: 'Planes' },
  { href: '#testimonios', label: 'Reseñas' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
];

const MOBILE_NAV_LINKS = [{ href: '#hero', label: 'Inicio' }, ...NAV_LINKS];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar" role="navigation" aria-label="Navegación principal">
        <div className="container">
          <div className={`navbar-links ${mobileMenuOpen ? 'active' : ''}`} id="navbarLinks">
            {NAV_LINKS.map(({ href, label }) => (
              <a key={href} href={href} className="navbar-link" onClick={closeMenu}>{label}</a>
            ))}
          </div>
          <a href={getWhatsAppLink('servicios')} className="btn btn-primary btn-sm" id="navCTA" target="_blank" rel="noopener noreferrer">Empezá Hoy</a>
          <button
            className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
            id="hamburger"
            aria-label="Menú de navegación"
            aria-expanded={mobileMenuOpen}
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} id="mobileMenu" role="dialog" aria-label="Menú de navegación móvil">
        <button className="mobile-close" aria-label="Cerrar menú" onClick={closeMenu}>
          <i className="fa-solid fa-xmark" />
        </button>
        {MOBILE_NAV_LINKS.map(({ href, label }) => (
          <a key={href} href={href} className="mobile-link" onClick={closeMenu}>{label}</a>
        ))}
        <a href={getWhatsAppLink('servicios')} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
          <i className="fa-brands fa-whatsapp" /> WhatsApp
        </a>
      </div>
    </>
  );
};

export default Navbar;
