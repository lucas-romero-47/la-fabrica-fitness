import React from 'react';
import { getWhatsAppLink } from '../../constants/links';

const NAV_LINKS = [
  { href: '#propuesta', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#horarios', label: 'Horarios' },
  { href: '#planes', label: 'Planes' },
  { href: '#testimonios', label: 'Reseñas' },
  { href: '#contacto', label: 'Contacto' },
];

const GYM_HOURS = [
  { days: 'Lunes a Viernes', time: '07:00 – 22:00', separator: false },
  { days: 'Sábados', time: '09:00 – 18:00', separator: true },
  { days: 'Feriados', time: '10:00 – 15:00', separator: true },
];

const SOCIAL_LINKS = [
  { href: 'https://instagram.com/lafabricafitness', icon: 'fa-brands fa-instagram', label: 'Instagram de La Fábrica Fitness' },
  { href: 'https://facebook.com/lafabricafitness', icon: 'fa-brands fa-facebook-f', label: 'Facebook de La Fábrica Fitness' },
];

const Footer = () => (
  <footer className="footer" id="footer">
    <div className="container">
      <div className="footer-grid">

        <div className="footer-brand">
          <a href="#hero" aria-label="La Fábrica Fitness — Inicio">
            <img src="/images/brand/logo.webp" alt="La Fábrica Fitness isotipo" width="50" height="50" loading="lazy" />
          </a>
          <p>Tu fábrica de resultados. Funcional, cross, calistenia y musculación en un ambiente industrial premium en Ramos Mejía.</p>
          <div className="footer-social">
            {SOCIAL_LINKS.map(({ href, icon, label }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <i className={icon} />
              </a>
            ))}
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp de La Fábrica Fitness">
              <i className="fa-brands fa-whatsapp" />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navegación</h4>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>

        <div className="footer-col">
          <h4>Horarios</h4>
          {GYM_HOURS.map(({ days, time, separator }) => (
            <React.Fragment key={days}>
              <p className={separator ? 'footer-hours-separator' : undefined}>{days}</p>
              <p><strong>{time}</strong></p>
            </React.Fragment>
          ))}
        </div>

        <div className="footer-col">
          <h4>Contacto</h4>
          <p>Av. de Mayo 565, 1er Piso</p>
          <p>Ramos Mejía, Bs. As.</p>
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">+54 9 11 2747-5985</a>
          <a href="mailto:info@lafabricafitness.com.ar">info@lafabricafitness.com.ar</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} La Fábrica Fitness. Todos los derechos reservados.</p>
        <p className="footer-dev-credit">
          Desarrollado por{' '}
          <a href="https://github.com/lucas-romero-47/mi-portfolio" target="_blank" rel="noopener noreferrer">
            Lucas Agustín Romero
          </a>
        </p>
        <div className="footer-bottom-links">
          <span className="footer-bottom-link-disabled">Política de Privacidad</span>
          <span className="footer-bottom-link-disabled">Términos y Condiciones</span>
        </div>
      </div>

    </div>
  </footer>
);

export default Footer;
