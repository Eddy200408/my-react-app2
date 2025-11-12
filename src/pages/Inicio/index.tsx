import React, { useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Carrosel from './components/Carrosel';
import Slogan from './components/Slogan';
import InicioSobre from './components/inicioSobre';
import InicioNossosServicos from './components/inicio_NossosServicos';
import Testemunho from './components/testemunho';

const Inicio: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function updateCarouselVars() {
      const carousel = carouselRef.current;
      if (!carousel) return;

      const rect = carousel.getBoundingClientRect();
      const top = Math.round(rect.top);
      const height = Math.round(rect.height);
      const sloganTop = Math.round(top + height - Math.round(height * 0.55));

      document.documentElement.style.setProperty('--carousel-top', `${top}px`);
      document.documentElement.style.setProperty('--carousel-height', `${height}px`);
      document.documentElement.style.setProperty('--slogan-top', `${sloganTop}px`);
    }

    updateCarouselVars();
    window.addEventListener('resize', updateCarouselVars);
    const ro = new ResizeObserver(updateCarouselVars);
    const currentCarousel = carouselRef.current;
    if (currentCarousel) ro.observe(currentCarousel);

    return () => {
      window.removeEventListener('resize', updateCarouselVars);
      if (currentCarousel) ro.disconnect();
    };
  }, []);

  return (
    <div style={{ position: 'relative' }}>
      <Navbar />
      <Slogan
        onPrimaryClick={() => alert('Agendar Agora clicado')}
        onSecondaryClick={() => alert('Ver Disponibilidade clicado')}
      />
      <Carrosel ref={carouselRef} />

      <InicioSobre />
      <InicioNossosServicos />
      <Testemunho />
    </div>
  );
};

export default Inicio;
