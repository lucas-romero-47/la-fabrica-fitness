import React, { useState, useRef, useEffect } from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "Casa lejos de casa. Excelentes máquinas y pesas nuevas, profesores dedicados y un ambiente espectacular. Mejor decisión que tomé fue venir acá.",
      name: "Emiliano Pardo Saguier",
      rating: 5,
      avatar: "E"
    },
    {
      id: 2,
      quote: "Higiene de 10, maquinaria impecable. Los profes están siempre atentos y te corrigen la postura. El ambiente industrial le da un toque único.",
      name: "Carmen Losardo",
      rating: 5,
      avatar: "C"
    },
    {
      id: 3,
      quote: "Hermoso lugar y atención. Empecé funcional y a las semanas noté un cambio enorme. La comunidad que se forma te motiva a no faltar nunca.",
      name: "Debora Britos",
      rating: 5,
      avatar: "D"
    },
    {
      id: 4,
      quote: "Está bien equipado, tiene todo lo que necesitas para entrenar.",
      name: "Lili Machado",
      rating: 5,
      avatar: "L"
    },
    {
      id: 5,
      quote: "Hermoso gimnasio con todo lo suficiente para ejercitar cada músculo. La Deco es muy linda tmb. El ambiente, la música, y tiene un espacio pra funcional y crossfit. Muy bien diez - y excelente la atención de Agustina",
      name: "Mauro Chavez",
      rating: 5,
      avatar: "M"
    },
    {
      id: 6,
      quote: "Me re gusto!!. El ambiente, la gente, las máquinas, la onda , todo me gustó. Muy lindo lugar. Y me sentí muy cómoda",
      name: "Ana Carolina Gonzalez",
      rating: 5,
      avatar: "A"
    },
    {
      id: 7,
      quote: "Super recomiendooo!! Hermoso espacio para entrenar y cumplir tus objetivos 💪🏾 las máquinas son excelentes y las clases buenísimas!! los profes y la gente de recepción son super amables y amorosos 🫶🏾…",
      name: "Tania Molinas",
      rating: 5,
      avatar: "T"
    }
  ];

  const trackRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 640) {
        setVisibleCount(1);
      } else {
        setVisibleCount(2);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalCards = testimonials.length;
  // Always allow navigating to each testimonial as the "start" of the view
  const maxIndex = totalCards - 1;

  // Auto-sliding interval removed per user request to avoid confusion with manual navigation.

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };
  const handleTouchEnd = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (diff > 50) {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    } else if (diff < -50) {
      setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    }
  };

  const safeIndex = Math.min(currentIndex, maxIndex);

  const getTranslateX = () => {
    if (!trackRef.current) return 0;
    const singleCardWidth = trackRef.current.children[0].offsetWidth;
    const gap = 24;
    
    // On mobile, we just translate by index * 100%
    if (window.innerWidth <= 640) {
      return -(safeIndex * (singleCardWidth + gap));
    }
    
    // On desktop showing 2, we don't want to translate beyond the last pair if we use strict bounds,
    // but if we want to "see all 3" as steps, we allow it.
    // However, if we show 2, and we are at index 2, we see card 3 and empty space.
    // Let's cap it so the last view shows cards [N-1, N]
    const effectiveMaxIndex = Math.max(0, totalCards - visibleCount);
    const translationIndex = Math.min(safeIndex, effectiveMaxIndex);
    return -(translationIndex * (singleCardWidth + gap));
  };

  const translateX = getTranslateX();

  return (
    <section className="section section-alt" id="testimonios">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Reseñas</span>
          <h2 className="section-title">Lo Que Dicen Nuestros Socios</h2>
          <p className="section-subtitle">
            Reseñas reales de personas que entrenan en La Fábrica todos los días.
          </p>
        </div>

        <div className="testimonials-carousel reveal">
          <div
            className="testimonials-track"
            ref={trackRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ transform: `translateX(${translateX}px)` }}
          >
            {testimonials.map((t) => (
              <div className="testimonial-card" key={t.id}>
                <div className="stars" style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                  {[...Array(t.rating)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)}
                </div>
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--color-primary)', color: 'white', fontWeight: 'bold',
                    width: '48px', height: '48px', borderRadius: '50%'
                  }}>
                    {t.avatar}
                  </div>
                  <div className="testimonial-info">
                    <span className="testimonial-name">{t.name}</span>
                    <span className="testimonial-result">Reseña de Google</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="carousel-nav">
            <button className="carousel-btn" onClick={() => setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))} aria-label="Anterior">
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <div className="carousel-dots">
              {[...Array(totalCards)].map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot ${i === safeIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Ir al testimonio ${i + 1}`}
                />
              ))}
            </div>
            <button className="carousel-btn" onClick={() => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))} aria-label="Siguiente">
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
