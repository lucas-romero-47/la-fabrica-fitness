import React, { useState, useEffect } from 'react';

const QuickStats = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [closingTime, setClosingTime] = useState('');

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const currentTime = hour + minutes / 60;

      let open = false;
      let until = '';

      if (day >= 1 && day <= 5) {
        if (currentTime >= 7 && currentTime < 22) {
          open = true;
          until = '22:00';
        }
      } else if (day === 6) {
        if (currentTime >= 9 && currentTime < 18) {
          open = true;
          until = '18:00';
        }
      } else if (day === 0) {
      }

      setIsOpen(open);
      setClosingTime(until);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="quick-stats">
      <div className="container">
        <div className="stats-grid">
          <div className="status-indicator">
            <div className={`status-dot ${isOpen ? 'open' : 'closed'}`}></div>
            <div className="status-text">
              <span className="status-label">{isOpen ? 'Abierto Ahora' : 'Cerrado'}</span>
              <span className="status-time">
                {isOpen ? `Cierra a las ${closingTime}` : 'Te esperamos mañana'}
              </span>
            </div>
          </div>
          
          <div className="stat-item">
            <span className="stat-number">+500</span>
            <span className="stat-label">Alumnos Reales</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-number">15</span>
            <span className="stat-label">Clases Diarias</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-number">10</span>
            <span className="stat-label">Profesores</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickStats;
