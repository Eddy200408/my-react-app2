import React from "react";

const InicioSobre: React.FC = () => {
  const styles = {
    corpo: {
      padding: '10vh',
      paddingBottom: 0,
    },
    section: {
      display: 'flex' as const,
      flexDirection: 'column' as const,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      padding: '4rem 20rem',
      backgroundColor: '#fff',
      textAlign: 'center' as const,
    },
    h2: {
      color: '#706558',
      fontFamily: "'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif",
      fontSize: '40px',
    },
  };

  return (
    <div style={styles.corpo}>
      <section style={styles.section} id="inicio-sobre">
        <h2 style={styles.h2}>A Arte de Realçar Sua Beleza</h2>
        <p>
          Maddie Tavares Beauty Artist é o seu santuário de beleza e bem-estar. Com uma paixão inabalável
          pela estética e anos de experiência, Maddie oferece uma gama de serviços personalizados, desde
          tratamentos faciais e corporais a micropigmentação e terapias a laser, todos desenvolvidos para
          realçar sua beleza natural e proporcionar uma experiência transformadora e relaxante.
        </p>
      </section>
    </div>
  );
};

export default InicioSobre;
