import React from 'react';
import { getWhatsAppLink } from '../../constants/links';

const Contact = () => {
  return (
    <section className="section" id="contacto">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Contacto</span>
          <h2 className="section-title">Encontranos</h2>
          <p className="section-subtitle">
            Escribinos por WhatsApp o pasá a conocernos. Te respondemos en menos de 2 horas.
          </p>
        </div>

        <div className="contact-grid reveal">
          <div className="contact-cards">
            
            <div className="contact-info-item card">
              <div className="contact-info-icon">
                <i className="fa-brands fa-whatsapp"></i>
              </div>
              <div className="contact-info-text">
                <h4>WhatsApp</h4>
                <a href={getWhatsAppLink('contacto')} target="_blank" rel="noopener noreferrer">+54 9 11 2747-5985</a>
              </div>
            </div>

            <div className="contact-info-item card">
              <div className="contact-info-icon">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div className="contact-info-text">
                <h4>Dirección</h4>
                <p>Av. de Mayo 565, Primer Piso<br/>Ramos Mejía, Buenos Aires</p>
              </div>
            </div>

            <div className="contact-info-item card">
              <div className="contact-info-icon">
                <i className="fa-solid fa-clock"></i>
              </div>
              <div className="contact-info-text">
                <h4>Horarios</h4>
                <p>Lun a Vie: 07:00 – 22:00<br/>Sáb: 09:00 – 18:00<br/>Feriados: 10:00 – 15:00</p>
              </div>
            </div>

            <div className="contact-info-item card">
              <div className="contact-info-icon">
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div className="contact-info-text">
                <h4>Email</h4>
                <a href="mailto:info@lafabricafitness.com.ar">info@lafabricafitness.com.ar</a>
              </div>
            </div>

          </div>

          <a href={getWhatsAppLink('contacto')} className="btn btn-whatsapp btn-lg" target="_blank" rel="noopener noreferrer" id="contactWhatsApp">
            <i className="fa-brands fa-whatsapp"></i> Hablar con Nosotros
          </a>

          <div className="contact-map" style={{ width: '100%' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.3400030501!2d-58.5676260235312!3d-34.64599265974052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcc7344d5c2b7d%3A0x926f763b07226139!2sLa%20Fabrica%20Fitness!5e0!3m2!1ses-419!2sar!4v1775701490210!5m2!1ses-419!2sar" 
              width="100%" 
              height="300" 
              title="Ubicación de La Fábrica Fitness en Google Maps"
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen>
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
