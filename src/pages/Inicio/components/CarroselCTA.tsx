import React from 'react';

interface CarroselCTAProps {
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  title?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}

const CarroselCTA: React.FC<CarroselCTAProps> = ({
  onPrimaryClick,
  onSecondaryClick,
  title = 'Agende sua consulta rapidamente',
  primaryLabel = 'Agendar Agora',
  secondaryLabel = 'Ver Disponibilidade',
}) => {
  const styles = {
    carouselCta: {
      position: 'absolute' as const,
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: 30,
      textAlign: 'center' as const,
      color: '#fff',
      padding: '1rem 1.25rem',
    },
    ctaText: {
      margin: '0 0 0.75rem 0',
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    ctaButtons: {
      display: 'flex' as const,
      gap: '0.75rem',
      justifyContent: 'center' as const,
    },
    ctaBtnPrimary: {
      padding: '0.6rem 1rem',
      border: 'none',
      cursor: 'pointer' as const,
      borderRadius: '6px',
      fontWeight: 600,
      background: '#f5c5c4',
      color: '#fff',
    },
    ctaBtnSecondary: {
      padding: '0.6rem 1rem',
      border: '1px solid rgba(255,255,255,0.18)',
      cursor: 'pointer' as const,
      borderRadius: '6px',
      fontWeight: 600,
      background: 'rgba(255,255,255,0.12)',
      color: '#fff',
    },
  };

  return (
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
  );
};

export default CarroselCTA;
