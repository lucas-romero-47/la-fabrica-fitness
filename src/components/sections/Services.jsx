import React from 'react';

const Services = () => {
  const serviceList = [
    {
      title: 'Funcional',
      desc: 'Movimientos naturales que mejoran tu fuerza, resistencia y movilidad para la vida diaria.',
      image: '/images/services/salon.webp',
      alt: 'Entrenamiento funcional'
    },
    {
      title: 'Bodylocal',
      desc: 'Trabajo localizado de tonificación muscular enfocado en zonas específicas del cuerpo.',
      image: '/images/services/salon.webp',
      alt: 'Bodylocal — tonificación localizada'
    },
    {
      title: 'Stretching',
      desc: 'Elongación y flexibilidad para mejorar tu rango de movimiento y prevenir lesiones.',
      image: '/images/services/salon.webp',
      alt: 'Stretching y flexibilidad'
    },
    {
      title: 'Abdominales + HIIT',
      desc: 'Intervalos de alta intensidad combinados con core para quemar grasa y definir tu abdomen.',
      image: '/images/services/salon.webp',
      alt: 'Abdominales + HIIT'
    },
    {
      title: 'Cross',
      desc: 'Entrenamiento cruzado de alta intensidad que combina halterofilia, gimnasia y cardio.',
      image: '/images/services/salon.webp',
      alt: 'Cross training'
    },
    {
      title: 'Calistenia',
      desc: 'Dominio del peso corporal. Fuerza, control y habilidades gimnásticas progresivas.',
      image: '/images/services/salon.webp',
      alt: 'Calistenia y peso corporal'
    }
  ];

  return (
    <section className="section" id="servicios">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Nuestras Disciplinas</span>
          <h2 className="section-title">Entrenamiento Para Cada Objetivo</h2>
          <p className="section-subtitle">
            Desde funcional hasta calistenia: encontrá la actividad que se ajuste a tus metas.
          </p>
        </div>
        <div className="services-grid stagger-children">
          {serviceList.map((service, index) => (
            <div className="service-card reveal" role="article" key={index}>
              <img src={service.image} alt={service.alt} width="400" height="300" loading="lazy" />
              <div className="service-card-overlay">
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
