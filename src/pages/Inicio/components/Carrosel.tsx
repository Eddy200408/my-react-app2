import React, { useState, useEffect, forwardRef } from "react";
import slide1 from '../../../assets/1.webp';
import slide2 from '../../../assets/2.png';
import slide3 from '../../../assets/3.webp';

const Carrosel = forwardRef<HTMLDivElement>((_, ref) => {
  const slides = [slide1, slide2, slide3];
  const [index, setIndex] = useState<number>(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 3000);
    return () => clearInterval(id);
  }, [slides.length]);

  function prev() {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }

  function next() {
    setIndex((i) => (i + 1) % slides.length);
  }

  const styles = {
    carrosel: {
      position: 'relative' as const,
      width: '100%',
      maxWidth: 'none',
      margin: '0 auto 1.5rem',
      overflow: 'hidden' as const,
      borderRadius: 0,
      background: '#f5f5f5',
      marginTop: 0,
    },
    slides: {
      display: 'flex' as const,
      transition: 'transform 0.5s ease',
      height: '720px',
      transform: `translateX(-${index * 100}%)`,
    },
    slide: {
      minWidth: '100%',
      display: 'flex' as const,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      position: 'relative' as const,
    },
    slideImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover' as const,
      display: 'block' as const,
    },
    slideOverlay: {
      content: '""',
      position: 'absolute' as const,
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.495)',
      pointerEvents: 'none' as const,
    },
    arrow: {
      position: 'absolute' as const,
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'rgba(0,0,0,0.4)',
      color: '#fff',
      border: 'none',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      cursor: 'pointer' as const,
      display: 'flex' as const,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      fontSize: '24px',
    },
    arrowLeft: {
      left: '10px',
    },
    arrowRight: {
      right: '10px',
    },
    dots: {
      position: 'absolute' as const,
      bottom: '10px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex' as const,
      gap: '8px',
    },
    dot: {
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.6)',
      border: 'none',
      cursor: 'pointer' as const,
    },
    dotActive: {
      background: 'rgba(255,255,255,1)',
    },
  };

  return (
    <div style={styles.carrosel} ref={ref}>
 
      <div style={styles.slides}>
        {slides.map((src, i) => (
          <div key={i} style={styles.slide}>
            <img src={src} alt={`slide-${i + 1}`} style={styles.slideImg} />
            <div style={styles.slideOverlay}></div>
          </div>
        ))}
      </div>

   
      <div style={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            style={{
              ...styles.dot,
              ...(i === index ? styles.dotActive : {}),
            }}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
});

Carrosel.displayName = 'Carrosel';

export default Carrosel;
