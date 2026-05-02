import React from 'react';

const Features = () => {
  const featureList = [
    {
      title: 'Profesores Dedicados',
      icon: 'fa-fire-flame-curved',
      text: 'Profes con formación profesional que te acompañan en cada paso, adaptando las rutinas a tu nivel y objetivos.'
    },
    {
      title: 'Equipamiento Premium',
      icon: 'fa-dumbbell',
      text: 'Máquinas y pesas nuevas de última generación y espacios dedicados para cada tipo de entrenamiento.'
    },
    {
      title: 'Comunidad Real',
      icon: 'fa-users',
      text: 'Un grupo que te motiva, te acompaña y celebra cada logro. Acá no entrenás solo, entrenás en familia.'
    },
    {
      title: 'Horarios Amplios',
      icon: 'fa-clock',
      text: 'Lunes a viernes de 7:00 a 22:00, sábados de 9:00 a 18:00 y feriados de 10:00 a 15:00.'
    }
  ];

  return (
    <section className="section section-alt" id="propuesta">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">¿Por qué elegirnos?</span>
          <h2 className="section-title">Lo Que Nos Hace Diferentes</h2>
          <p className="section-subtitle">
            No somos solo un gimnasio. Somos una fábrica donde se construyen hábitos, fuerza y confianza.
          </p>
        </div>
        <div className="value-grid stagger-children">
          {featureList.map((feature, index) => (
            <div className="card reveal" key={index}>
              <div className="card-icon">
                <i className={`fa-solid ${feature.icon}`}></i>
              </div>
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-text">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
