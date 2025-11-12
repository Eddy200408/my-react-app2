import React from 'react';

interface SloganProps {
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  title?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}

const Slogan: React.FC<SloganProps> = ({
  onPrimaryClick,
  onSecondaryClick,
  title = 'Realçamos a sua beleza com cuidado, qualidade e dedicação. Tratamentos faciais, corporais e de bem-estar feitos para você se sentir ainda mais confiante e radiante! Agende já o seu atendimento e descubra o seu melhor',
  primaryLabel = 'Agendar Agora',
  secondaryLabel = 'Ver Disponibilidade',
}) => {
  const styles = {
    sloganShape: {
      position: 'absolute' as const,
      top: 'var(--carousel-top, 0px)',
      left: 0,
      height: 'var(--carousel-height, 600px)',
      width: 'clamp(420px, 56vw, 720px)',
      zIndex: 20,
      pointerEvents: 'none' as const,
    },
    carouselCta: {
      position: 'absolute' as const,
      top: 'var(--slogan-top, 20%)',
      left: '0.5rem',
      transform: 'none',
      zIndex: 30,
      textAlign: 'left' as const,
      color: '#424242',
      padding: '2rem 1.25rem',
      maxWidth: '420px',
      marginTop: '-6vh',
      marginLeft: '5vh',
    },
    ctaText: {
      margin: '0 0 0.75rem 0',
      fontSize: '1.25rem',
      lineHeight: 1.7,
      marginBottom: '4vh',
      fontStyle: 'italic' as const,
    },
    ctaButtons: {
      display: 'flex',
      gap: '0.75rem',
      justifyContent: 'flex-start' as const,
    },
    ctaBtnPrimary: {
      padding: '0.8rem 2rem',
      border: 'none',
      cursor: 'pointer' as const,
      borderRadius: '6px',
      fontWeight: 700,
      fontSize: '16px',
      marginTop: '10vh',
      background: '#706558',
      color: '#fff',
    },
    ctaBtnSecondary: {
      padding: '0.8rem 2rem',
      border: '1px solid #706558',
      cursor: 'pointer' as const,
      borderRadius: '6px',
      fontWeight: 700,
      fontSize: '16px',
      marginTop: '10vh',
      background: 'rgba(255,255,255,0.12)',
      color: '#706558',
    },
  };

  return (
    <>
      <svg
        style={styles.sloganShape}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sloganGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4f4f4ff" />
            <stop offset="60%" stopColor="#f5eceaff" />
            <stop offset="100%" stopColor="#ffffffff" />
          </linearGradient>
        </defs>
        <path d="M0,0 L100,0 C70,25 70,75 100,100 L0,100 Z" fill="url(#sloganGrad)" />
      </svg>

      <div style={styles.carouselCta} role="region" aria-label="Agendamento">
        <p style={styles.ctaText}>{title}</p>
        <div style={styles.ctaButtons}>
          <button style={styles.ctaBtnPrimary} onClick={onPrimaryClick}>
            {primaryLabel}
          </button>
          <button style={styles.ctaBtnSecondary} onClick={onSecondaryClick}>
            {secondaryLabel}
          </button>
        </div>
      </div>
    </>
  );
};

export default Slogan;
