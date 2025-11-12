import React from "react";
import Servico1 from '../../../assets/1.webp';
import Servico2 from '../../../assets/2.png';
import Servico3 from '../../../assets/3.webp';

const InicioNossosServicos: React.FC = () => {
  const styles = {
    corpo: {
      padding: '10vh',
      paddingBottom: 0,
    },
    h2: {
      paddingTop: 0,
      textAlign: 'center' as const,
      color: '#706558',
      fontFamily: "'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif",
      fontSize: '40px',
    },
    nossosServicos: {
      display: 'grid' as const,
      gridTemplateColumns: 'repeat(3, 28%)',
      gap: '3%',
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      padding: '50px',
      fontFamily: "'Roboto', sans-serif",
      flexDirection: 'column' as const,
    },
    card: {
      width: '100%',
      height: '30rem',
      borderRadius: '10px',
      overflow: 'hidden' as const,
      cursor: 'pointer' as const,
      position: 'relative' as const,
      color: 'white',
      boxShadow: '0 1.5rem 3rem -0.75rem hsla(0, 0%, 0%, 0.888)',
    },
    cardImg: {
      position: 'absolute' as const,
      objectFit: 'cover' as const,
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      opacity: 0.9,
      transition: 'opacity 0.2s ease-out',
    },
    cardH3: {
      position: 'absolute' as const,
      bottom: '30px',
      left: '30px',
      margin: 0,
      transition: 'bottom 0.3s 0.3s ease-out',
      fontFamily: "'Roboto Condensed', sans-serif",
      fontWeight: 'normal' as const,
      textTransform: 'uppercase' as const,
    },
    cardP: {
      position: 'absolute' as const,
      bottom: '80px',
      left: '30px',
      opacity: 0,
      maxWidth: '80%',
      fontSize: '17px',
      marginBottom: '4vh',
      transition: 'opacity 0.3s ease-out',
    },
    cardA: {
      position: 'absolute' as const,
      bottom: '40px',
      left: '30px',
      opacity: 0,
      color: 'inherit',
      textDecoration: 'none' as const,
      transition: 'opacity 0.3s ease-out',
    },
    cardBtn: {
      padding: '0.5rem 1rem',
      color: 'white',
      backgroundColor: '#706558',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer' as const,
    },
  };

  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null);

  const getCardImgStyle = (index: number) => ({
    ...styles.cardImg,
    opacity: hoveredCard === index ? 1 : 0.9,
    filter: hoveredCard === index ? 'brightness(40%)' : 'none',
  });

  const getCardH3Style = (index: number) => ({
    ...styles.cardH3,
    bottom: hoveredCard === index ? '400px' : '30px',
  });

  const getCardPStyle = (index: number) => ({
    ...styles.cardP,
    opacity: hoveredCard === index ? 1 : 0,
  });

  return (
    <section style={styles.corpo}>
      <h2 style={styles.h2}>Nossos Serviços em Destaque</h2>

      <div style={styles.nossosServicos}>
        {[
          { img: Servico1, title: 'Tratamentos Faciais', desc: 'Rejuvenesça sua pele com nossos tratamentos faciais personalizados, projetados para brilho e vitalidade, utilizando as técnicas mais avançadas.' },
          { img: Servico2, title: 'Tratamentos Corporais', desc: 'Descubra uma gama de terapias corporais para relaxamento profundo, tonificação, hidratação e bem-estar geral, adaptadas às suas necessidades.' },
          { img: Servico3, title: 'Micropigmentação', desc: 'Transforme e defina seus traços com a arte da micropigmentação, para um visual impecável e duradouro, realçando sua beleza natural.' },
        ].map((service, index) => (
          <div
            key={index}
            style={styles.card}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <img src={service.img} alt={`Serviço ${index + 1}`} style={getCardImgStyle(index)} />
            <h3 style={getCardH3Style(index)}>{service.title}</h3>
            <p style={getCardPStyle(index)}>{service.desc}</p>
            <button
              onClick={(e) => {
                e.preventDefault();
              }}
              style={styles.cardBtn}
            >
              Saiba Mais
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InicioNossosServicos;
