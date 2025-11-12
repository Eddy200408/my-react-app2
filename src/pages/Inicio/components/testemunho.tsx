import React from "react";

const Testemunho: React.FC = () => {
  const styles = {
    testemunhoSection: {
      marginTop: '10vh',
      backgroundColor: '#fff',
      padding: '50px 20px',
      textAlign: 'center' as const,
    },
    h2: {
      fontFamily: "'Roboto', sans-serif",
      color: '#333',
      marginBottom: '30px',
    },
    testemunhoCards: {
      display: 'flex' as const,
      justifyContent: 'center' as const,
      gap: '20px',
      flexWrap: 'wrap' as const,
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      padding: '20px',
      margin: '10px',
      maxWidth: '400px',
      display: 'inline-block',
      verticalAlign: 'top' as const,
    },
    p: {
      fontStyle: 'italic' as const,
      color: '#666',
    },
    h3: {
      marginTop: '15px',
      color: '#444',
      fontFamily: "'Roboto', sans-serif",
    },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const }}>
      <section style={styles.testemunhoSection}>
        <h2 style={styles.h2}>O que nossos clientes dizem</h2>
        <div style={styles.testemunhoCards}>
          <div style={styles.card}>
            <p style={styles.p}>"Excelente atendimento e resultados incríveis! Recomendo a todos."</p>
            <h3 style={styles.h3}>- Maria S.</h3>
          </div>
          <div style={styles.card}>
            <p style={styles.p}>"Profissionais dedicados e ambiente acolhedor. Adorei minha experiência!"</p>
            <h3 style={styles.h3}>- João P.</h3>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testemunho;
