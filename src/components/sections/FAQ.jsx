import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "¿Necesito experiencia previa para entrenar acá?",
      answer: "No, no necesitás experiencia previa. Nuestros profes te guían desde el primer día, adaptando los ejercicios a tu nivel actual. Tenemos clases para todos los niveles."
    },
    {
      id: 2,
      question: "¿Cuáles son los horarios del gimnasio?",
      answer: "Musculación: Lunes a Viernes de 07:00 a 22:00, Sábados de 09:00 a 18:00 y Feriados de 10:00 a 15:00. Las clases grupales tienen horarios específicos — consultá la sección de Horarios para ver el detalle completo."
    },
    {
      id: 3,
      question: "¿Qué incluye la membresía?",
      answer: "La membresía incluye acceso completo a musculación y todas las clases grupales: funcional, bodylocal, stretching, abdominales + HIIT, cross y calistenia. Incluye seguimiento de profesores y vestuarios equipados. Todo incluido, sin costos extras."
    },
    {
      id: 4,
      question: "¿Puedo hacer una clase de prueba gratuita?",
      answer: "¡Sí! Ofrecemos una clase de prueba gratuita para que conozcas nuestras instalaciones, los profes y el ambiente. Solo tenés que coordinarlo por WhatsApp."
    },
    {
      id: 5,
      question: "¿Hay permanencia mínima o penalidad por cancelar?",
      answer: "No hay permanencia mínima ni penalidad por cancelar. Tu membresía es mensual y podés cancelarla cuando quieras avisando antes del próximo vencimiento. Sin letra chica."
    },
    {
      id: 6,
      question: "¿Cuáles son las formas de pago disponibles?",
      answer: "Aceptamos efectivo ($55.000/mes), tarjeta de débito, tarjeta de crédito y transferencia bancaria ($60.500/mes). Pagando en efectivo obtenés un descuento de $5.500 por mes."
    },
    {
      id: 7,
      question: "¿Dónde están ubicados?",
      answer: "Estamos en Avenida de Mayo 565, Primer Piso, Ramos Mejía, Buenos Aires. A pocas cuadras de la estación de Ramos Mejía con excelente acceso en transporte público."
    },
    {
      id: 8,
      question: "¿Tienen estacionamiento?",
      answer: "Si bien no contamos con estacionamiento propio, la zona ofrece varias opciones cercanas. Además, estamos muy bien conectados por transporte público."
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section section-alt" id="faq">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Preguntas Frecuentes</span>
          <h2 className="section-title">Todo Lo Que Necesitás Saber</h2>
          <p className="section-subtitle">
            Resolvé tus dudas antes de dar el primer paso.
          </p>
        </div>
        <div className="faq-wrapper">
          <div className="accordion reveal" id="faqAccordion" role="list">
            {faqs.map((faq, index) => (
              <div className="accordion-item" role="listitem" key={faq.id}>
                <button 
                  className="accordion-trigger" 
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-${faq.id}`}
                  onClick={() => toggleAccordion(index)}
                >
                  <span>{faq.question}</span>
                  <span className="accordion-icon"><i className="fa-solid fa-plus"></i></span>
                </button>
                <div 
                  className="accordion-content" 
                  id={`faq-${faq.id}`} 
                  role="region"
                  style={{ maxHeight: openIndex === index ? '200px' : '0' }}
                >
                  <div className="accordion-body">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
