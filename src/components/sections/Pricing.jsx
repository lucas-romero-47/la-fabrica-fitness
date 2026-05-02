import React from 'react';
import { getWhatsAppLink } from '../../constants/links';

const Pricing = () => {
  const plans = [
    {
      id: 'planTransferencia',
      name: 'Membresía Completa',
      method: 'Tarjeta / Transferencia',
      icon: 'fa-credit-card',
      price: '$60.500',
      period: 'por mes',
      features: [
        'Acceso completo a todas las áreas',
        'Todas las clases grupales incluidas',
        'Seguimiento de profesores',
        'Vestuarios equipados',
        'Horarios de lunes a sábado + feriados',
        'Pagá con débito, crédito o transferencia'
      ],
      cta: 'Elegir Este Plan',
      ctaLink: 'https://wa.me/5491127475985?text=Hola!%20Quiero%20inscribirme%20en%20La%20Fábrica%20Fitness%20(pago%20con%20tarjeta/transferencia)',
      dataPlan: 'transferencia',
      highlighted: false
    },
    {
      id: 'planEfectivo',
      name: 'Membresía Completa',
      method: 'Efectivo',
      icon: 'fa-money-bill-wave',
      price: '$55.000',
      period: 'por mes',
      features: [
        'Acceso completo a todas las áreas',
        'Todas las clases grupales incluidas',
        'Seguimiento de profesores',
        'Vestuarios equipados',
        'Horarios de lunes a sábado + feriados',
        'Ahorrá $5.500 pagando en efectivo'
      ],
      cta: 'Elegir Este Plan',
      ctaLink: 'https://wa.me/5491127475985?text=Hola!%20Quiero%20inscribirme%20en%20La%20Fábrica%20Fitness%20(pago%20en%20efectivo)',
      dataPlan: 'efectivo',
      highlighted: true,
      badge: 'Mejor Precio'
    }
  ];

  return (
    <section className="section" id="planes">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Membresía</span>
          <h2 className="section-title">Un Solo Plan, Dos Formas de Pago</h2>
          <p className="section-subtitle">
            Acceso completo a todas las disciplinas, profes y áreas del gimnasio. Sin matrícula ni costos ocultos.
          </p>
        </div>
        <div className="plans-wrapper">
          <div className="plans-grid stagger-children">
            {plans.map((plan) => (
              <div 
                className={`plan-card ${plan.highlighted ? 'highlighted' : ''}`} 
                id={plan.id} 
                key={plan.id}
              >
                {plan.badge && <span className="badge badge-highlight">{plan.badge}</span>}
                <span className="plan-name">{plan.name}</span>
                <span className="plan-method">
                  <i className={`fa-solid ${plan.icon}`}></i> {plan.method}
                </span>
                <div className="plan-price">{plan.price}</div>
                <span className="plan-period">{plan.period}</span>
                <div className="plan-features">
                  {plan.features.map((feature, idx) => (
                    <div className="plan-feature" key={idx}>
                      <i className="fa-solid fa-check"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <a 
                  href={getWhatsAppLink('planes')} 
                  className="btn btn-primary" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  data-plan={plan.dataPlan}
                >
                  <i className="fa-brands fa-whatsapp"></i> {plan.cta}
                </a>
              </div>
            ))}
          </div>
          <p className="text-small" style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto', marginTop: '2rem' }}>
            <i className="fa-solid fa-shield-halved text-accent"></i>
            {' '}Sin matrícula · Sin permanencia mínima · Cancelá cuando quieras
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
